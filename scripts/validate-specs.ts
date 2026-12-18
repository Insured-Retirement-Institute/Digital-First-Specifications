/**
 * OpenAPI Spec Validator
 *
 * Validates modular sources in docs/specs/src/ (preprocessed) and bundled specs
 * in docs/specs/generated/. Falls back to top-level authored specs when src/generated
 * are empty (pre-migration). Exits non-zero if any fail.
 *
 * Modified by Cursor
 */

import SwaggerParser from '@apidevtools/swagger-parser';
import { preprocessSourceSpecToFile } from './preprocess-source-spec.js';
import { describeSharedSpecsBase } from './shared-ref-base.js';
import {
  generatedSpecPath,
  listGeneratedSpecFiles,
  listSourceSpecFiles,
  listTopLevelAuthoredSpecFiles,
  SPECS_GENERATED_DIR,
  SPECS_SRC_DIR,
  topLevelAuthoredSpecPath
} from './spec-paths.js';

async function validateFile(label: string, filePath: string): Promise<boolean> {
  try {
    await SwaggerParser.validate(filePath);
    console.log(`PASS  ${label}`);
    return true;
  } catch (error) {
    console.log(`FAIL  ${label}`);
    const message = error instanceof Error ? error.message : String(error);
    for (const line of message.split('\n')) {
      console.log(`        ${line}`);
    }
    return false;
  }
}

async function validateSpecs(): Promise<void> {
  const sourceFiles = listSourceSpecFiles();
  const generatedFiles = listGeneratedSpecFiles();
  const failures: string[] = [];

  if (sourceFiles.length === 0 && generatedFiles.length === 0) {
    const authored = listTopLevelAuthoredSpecFiles();
    if (authored.length === 0) {
      console.error('No YAML spec files found under docs/specs');
      process.exit(1);
    }

    console.log('Validating top-level authored specs (pre-migration):\n');
    for (const specFile of authored) {
      const ok = await validateFile(specFile, topLevelAuthoredSpecPath(specFile));
      if (!ok) {
        failures.push(specFile);
      }
    }

    console.log(`\n${authored.length - failures.length}/${authored.length} specs valid`);
    if (failures.length > 0) {
      console.error(`\nValidation failed for ${failures.length} spec(s): ${failures.join(', ')}`);
      process.exit(1);
    }
    return;
  }

  if (sourceFiles.length > 0) {
    console.log(`Validating source specs in ${SPECS_SRC_DIR}:`);
    console.log(`Using SHARED_SPECS_BASE: ${describeSharedSpecsBase()}\n`);
    for (const specFile of sourceFiles) {
      try {
        const ok = await validateFile(`src/${specFile}`, preprocessSourceSpecToFile(specFile));
        if (!ok) {
          failures.push(`src/${specFile}`);
        }
      } catch (error) {
        failures.push(`src/${specFile}`);
        console.log(`FAIL  src/${specFile}`);
        const message = error instanceof Error ? error.message : String(error);
        for (const line of message.split('\n')) {
          console.log(`        ${line}`);
        }
      }
    }
  }

  if (generatedFiles.length > 0) {
    console.log(`\nValidating generated specs in ${SPECS_GENERATED_DIR}:`);
    for (const specFile of generatedFiles) {
      const ok = await validateFile(`generated/${specFile}`, generatedSpecPath(specFile));
      if (!ok) {
        failures.push(`generated/${specFile}`);
      }
    }
  }

  const total = sourceFiles.length + generatedFiles.length;
  console.log(`\n${total - failures.length}/${total} specs valid`);

  if (failures.length > 0) {
    console.error(`\nValidation failed for ${failures.length} spec(s): ${failures.join(', ')}`);
    process.exit(1);
  }
}

validateSpecs().catch(error => {
  console.error('Error validating specs:', error);
  process.exit(1);
});
