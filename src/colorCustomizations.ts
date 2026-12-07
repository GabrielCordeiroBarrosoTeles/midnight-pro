import * as vscode from 'vscode';
import { COLOR_CUSTOMIZATIONS_KEY, MESSAGES, STATE_KEYS } from './constants';
import { readUserSetting, writeUserSetting } from './settings';

type ColorMap = Record<string, unknown>;

function isNonEmptyObject(value: unknown): value is ColorMap {
  return typeof value === 'object' && value !== null && Object.keys(value).length > 0;
}

function getUserColorCustomizations(): ColorMap | undefined {
  const stored = readUserSetting(COLOR_CUSTOMIZATIONS_KEY);
  if (!stored.defined || !isNonEmptyObject(stored.value)) {
    return undefined;
  }
  return stored.value;
}

async function moveToBackup(context: vscode.ExtensionContext, colors: ColorMap): Promise<void> {
  await context.globalState.update(STATE_KEYS.colorCustomizationsBackup, colors);
  await writeUserSetting(COLOR_CUSTOMIZATIONS_KEY, undefined);
  void vscode.window.showInformationMessage(MESSAGES.colorCustomizationsMoved);
}

/** Warns when user-level colorCustomizations override the theme and offers to back them up. */
export async function checkColorCustomizations(context: vscode.ExtensionContext): Promise<void> {
  const colors = getUserColorCustomizations();
  if (!colors) {
    return;
  }
  const choice = await vscode.window.showWarningMessage(
    MESSAGES.colorCustomizationsFound,
    MESSAGES.colorCustomizationsMove,
    MESSAGES.colorCustomizationsKeep,
  );
  if (choice !== MESSAGES.colorCustomizationsMove) {
    return;
  }
  await moveToBackup(context, colors);
}

export async function restoreColorCustomizations(context: vscode.ExtensionContext): Promise<void> {
  const backup = context.globalState.get<ColorMap>(STATE_KEYS.colorCustomizationsBackup);
  if (!backup) {
    void vscode.window.showInformationMessage(MESSAGES.noColorBackup);
    return;
  }
  await writeUserSetting(COLOR_CUSTOMIZATIONS_KEY, backup);
  await context.globalState.update(STATE_KEYS.colorCustomizationsBackup, undefined);
  void vscode.window.showInformationMessage(MESSAGES.colorCustomizationsRestored);
}
