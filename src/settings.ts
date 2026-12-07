import * as vscode from 'vscode';

/** Snapshot of a user-level setting. `defined: false` means the key was absent from settings.json. */
export type StoredSetting =
  | { readonly defined: true; readonly value: unknown }
  | { readonly defined: false };

export function readUserSetting(key: string): StoredSetting {
  const globalValue = vscode.workspace.getConfiguration().inspect(key)?.globalValue;
  if (globalValue === undefined) {
    return { defined: false };
  }
  return { defined: true, value: globalValue };
}

export async function writeUserSetting(key: string, value: unknown): Promise<void> {
  await vscode.workspace
    .getConfiguration()
    .update(key, value, vscode.ConfigurationTarget.Global);
}

export async function restoreUserSetting(key: string, stored: StoredSetting): Promise<void> {
  const value = stored.defined ? stored.value : undefined;
  await writeUserSetting(key, value);
}
