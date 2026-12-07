import * as vscode from 'vscode';
import { LAYOUT_SETTINGS, MESSAGES, STATE_KEYS } from './constants';
import { readUserSetting, restoreUserSetting, StoredSetting, writeUserSetting } from './settings';

type LayoutBackup = Record<string, StoredSetting>;

function getBackup(context: vscode.ExtensionContext): LayoutBackup | undefined {
  return context.globalState.get<LayoutBackup>(STATE_KEYS.layoutBackup);
}

function snapshotCurrentSettings(): LayoutBackup {
  const backup: LayoutBackup = {};
  for (const { key } of LAYOUT_SETTINGS) {
    backup[key] = readUserSetting(key);
  }
  return backup;
}

/**
 * Saves the user's current values once. If the layout is already applied, the original
 * backup is kept so re-applying never overwrites it with Caret Midnight's own values.
 */
async function ensureBackup(context: vscode.ExtensionContext): Promise<void> {
  if (getBackup(context)) {
    return;
  }
  await context.globalState.update(STATE_KEYS.layoutBackup, snapshotCurrentSettings());
}

export function isLayoutApplied(context: vscode.ExtensionContext): boolean {
  return getBackup(context) !== undefined;
}

export async function applyLayout(context: vscode.ExtensionContext): Promise<void> {
  await ensureBackup(context);
  for (const { key, value } of LAYOUT_SETTINGS) {
    await writeUserSetting(key, value);
  }
  void vscode.window.showInformationMessage(MESSAGES.layoutApplied);
}

export async function undoLayout(context: vscode.ExtensionContext): Promise<void> {
  const backup = getBackup(context);
  if (!backup) {
    void vscode.window.showInformationMessage(MESSAGES.nothingToUndo);
    return;
  }
  for (const [key, stored] of Object.entries(backup)) {
    await restoreUserSetting(key, stored);
  }
  await context.globalState.update(STATE_KEYS.layoutBackup, undefined);
  void vscode.window.showInformationMessage(MESSAGES.layoutUndone);
}
