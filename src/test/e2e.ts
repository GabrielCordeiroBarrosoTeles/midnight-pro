import * as assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
import * as vscode from 'vscode';
import { COMMANDS, LAYOUT_SETTINGS } from '../constants';
import { readUserSetting, StoredSetting } from '../settings';

type Snapshot = Record<string, StoredSetting>;

function snapshot(): Snapshot {
  const result: Snapshot = {};
  for (const { key } of LAYOUT_SETTINGS) {
    result[key] = readUserSetting(key);
  }
  return result;
}

function assertLayoutApplied(): void {
  for (const { key, value } of LAYOUT_SETTINGS) {
    assert.deepEqual(readUserSetting(key), { defined: true, value }, `apply: ${key}`);
  }
}

async function runScenario(): Promise<void> {
  const before = snapshot();

  await vscode.commands.executeCommand(COMMANDS.applyLayout);
  assertLayoutApplied();

  // Re-applying must keep the original backup instead of saving Midnight Pro's own values.
  await vscode.commands.executeCommand(COMMANDS.applyLayout);
  assertLayoutApplied();

  await vscode.commands.executeCommand(COMMANDS.undoLayout);
  assert.deepEqual(snapshot(), before, 'undo must restore the exact previous state');
}

/** Entry point called by VS Code when launched with --extensionTestsPath. */
export async function run(): Promise<void> {
  const outFile = process.env.MIDNIGHT_E2E_OUT;
  try {
    await runScenario();
    if (outFile) writeFileSync(outFile, 'PASS');
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (outFile) writeFileSync(outFile, `FAIL: ${message}`);
    throw error;
  }
}
