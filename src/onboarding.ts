import * as vscode from 'vscode';
import { MESSAGES, STATE_KEYS } from './constants';
import { checkColorCustomizations } from './colorCustomizations';
import { applyLayout } from './layout';

/** Asks once whether to apply the layout. Dismissing without answering asks again next startup. */
export async function promptFirstRun(context: vscode.ExtensionContext): Promise<void> {
  if (context.globalState.get<boolean>(STATE_KEYS.firstRunAnswered)) {
    return;
  }
  const choice = await vscode.window.showInformationMessage(
    MESSAGES.firstRunPrompt,
    MESSAGES.firstRunApply,
    MESSAGES.firstRunDecline,
  );
  if (choice === undefined) {
    return;
  }
  await context.globalState.update(STATE_KEYS.firstRunAnswered, true);
  if (choice !== MESSAGES.firstRunApply) {
    return;
  }
  await applyLayoutAndCheckColors(context);
}

export async function applyLayoutAndCheckColors(context: vscode.ExtensionContext): Promise<void> {
  await applyLayout(context);
  await checkColorCustomizations(context);
}
