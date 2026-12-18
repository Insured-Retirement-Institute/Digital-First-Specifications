/**
 * Inventories OpenAPI components across top-level or src specs.
 * Classifies duplicate names as identical or conflicting (descriptions/examples stripped).
 *
 * Modified by Cursor
 */

import * as fs from 'fs';
import { parse } from 'yaml';
import {
  listSourceSpecFiles,
  listTopLevelAuthoredSpecFiles,
  sourceSpecPath,
  topLevelAuthoredSpecPath
} from './spec-paths.js';

type ComponentKind = 'schemas' | 'parameters' | 'headers' | 'responses';

const KINDS: ComponentKind[] = ['schemas', 'parameters', 'headers', 'responses'];

function stripNoise(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(stripNoise);
  }
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
      if (
        key === 'description' ||
        key === 'example' ||
        key === 'examples' ||
        key === 'title' ||
        key === 'summary' ||
        key === 'externalDocs'
      ) {
        continue;
      }
      out[key] = stripNoise(child);
    }
    return out;
  }
  if (typeof value === 'string') {
    return value.replace(/\s+/g, ' ').trim();
  }
  return value;
}

function fingerprint(value: unknown): string {
  return JSON.stringify(stripNoise(value));
}

function loadSpecComponents(filePath: string): Partial<Record<ComponentKind, Record<string, unknown>>> {
  const doc = parse(fs.readFileSync(filePath, 'utf8')) as {
    components?: Partial<Record<ComponentKind, Record<string, unknown>>>;
  };
  return doc.components ?? {};
}

function main(): void {
  const sourceFiles = listSourceSpecFiles();
  const files =
    sourceFiles.length > 0
      ? sourceFiles.map(f => ({ name: f, path: sourceSpecPath(f) }))
      : listTopLevelAuthoredSpecFiles().map(f => ({
          name: f,
          path: topLevelAuthoredSpecPath(f)
        }));

  if (files.length === 0) {
    console.error('No specs found to inventory.');
    process.exit(1);
  }

  type Entry = { spec: string; fp: string; definition: unknown };
  const byKey = new Map<string, Entry[]>();

  for (const file of files) {
    const components = loadSpecComponents(file.path);
    for (const kind of KINDS) {
      const section = components[kind];
      if (!section) {
        continue;
      }
      for (const [name, definition] of Object.entries(section)) {
        const key = `${kind}:${name}`;
        const list = byKey.get(key) ?? [];
        list.push({ spec: file.name, fp: fingerprint(definition), definition });
        byKey.set(key, list);
      }
    }
  }

  const identical: Array<{ key: string; specs: string[]; count: number }> = [];
  const conflicting: Array<{ key: string; variants: number; specs: string[] }> = [];

  for (const [key, entries] of [...byKey.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    if (entries.length < 2) {
      continue;
    }
    const fps = new Set(entries.map(e => e.fp));
    if (fps.size === 1) {
      identical.push({
        key,
        specs: entries.map(e => e.spec).sort(),
        count: entries.length
      });
    } else {
      conflicting.push({
        key,
        variants: fps.size,
        specs: entries.map(e => e.spec).sort()
      });
    }
  }

  console.log(`Inventory: ${files.length} specs\n`);
  console.log(`Identical (safe extract): ${identical.length}`);
  for (const row of identical.sort((a, b) => b.count - a.count)) {
    console.log(`  ${row.key}  (${row.count} specs)`);
  }
  console.log(`\nConflicting: ${conflicting.length}`);
  for (const row of conflicting.sort((a, b) => b.variants - a.variants || b.specs.length - a.specs.length)) {
    console.log(`  ${row.key}  (${row.variants} variants / ${row.specs.length} specs)`);
  }

  const outPath = 'docs/specs/.inventory-report.json';
  fs.writeFileSync(
    outPath,
    JSON.stringify({ identical, conflicting, scanned: files.map(f => f.name) }, null, 2)
  );
  console.log(`\nWrote ${outPath}`);
}

main();
