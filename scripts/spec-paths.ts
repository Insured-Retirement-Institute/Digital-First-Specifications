/**
 * Shared path helpers for OpenAPI spec source, shared fragments, and bundled output.
 *
 * Modified by Cursor
 */

import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const SPECS_ROOT = path.join(__dirname, '..', 'docs', 'specs');
export const SPECS_SRC_DIR = path.join(SPECS_ROOT, 'src');
export const SPECS_SHARED_DIR = path.join(SPECS_ROOT, 'shared');
export const SPECS_GENERATED_DIR = path.join(SPECS_ROOT, 'generated');

const YAML_PATTERN = /\.ya?ml$/i;

/** Subdirectories under docs/specs/ that are not authored top-level specs. */
const SPECS_SUBDIRS = new Set(['src', 'shared', 'generated']);

export function isYamlFile(name: string): boolean {
  return YAML_PATTERN.test(name);
}

export function listSourceSpecFiles(): string[] {
  if (!fs.existsSync(SPECS_SRC_DIR)) {
    return [];
  }

  return fs.readdirSync(SPECS_SRC_DIR)
    .filter(isYamlFile)
    .sort();
}

/** Bundled/published specs under docs/specs/generated/. */
export function listGeneratedSpecFiles(): string[] {
  if (!fs.existsSync(SPECS_GENERATED_DIR)) {
    return [];
  }

  return fs.readdirSync(SPECS_GENERATED_DIR)
    .filter(isYamlFile)
    .sort();
}

/**
 * Top-level authored YAML still under docs/specs/ (not src/shared/generated).
 * Used during migration / inventory before files move to src/.
 */
export function listTopLevelAuthoredSpecFiles(): string[] {
  if (!fs.existsSync(SPECS_ROOT)) {
    return [];
  }

  return fs.readdirSync(SPECS_ROOT, { withFileTypes: true })
    .filter(entry => entry.isFile() && isYamlFile(entry.name))
    .map(entry => entry.name)
    .sort();
}

/** @deprecated Prefer listGeneratedSpecFiles after migration. */
export function listPublishedSpecFiles(): string[] {
  const generated = listGeneratedSpecFiles();
  if (generated.length > 0) {
    return generated;
  }
  return listTopLevelAuthoredSpecFiles();
}

export function sourceSpecPath(fileName: string): string {
  return path.join(SPECS_SRC_DIR, fileName);
}

export function generatedSpecPath(fileName: string): string {
  return path.join(SPECS_GENERATED_DIR, fileName);
}

/** @deprecated Prefer generatedSpecPath for bundle output. */
export function publishedSpecPath(fileName: string): string {
  return generatedSpecPath(fileName);
}

export function topLevelAuthoredSpecPath(fileName: string): string {
  return path.join(SPECS_ROOT, fileName);
}

export function isSpecsSubdir(name: string): boolean {
  return SPECS_SUBDIRS.has(name);
}
