import * as vscode from 'vscode';
import { COMMANDS } from './constants';
import { restoreColorCustomizations } from './colorCustomizations';
import { undoLayout } from './layout';
import { applyLayoutAndCheckColors, promptFirstRun } from './onboarding';

export function activate(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    vscode.commands.registerCommand(COMMANDS.applyLayout, () => applyLayoutAndCheckColors(context)),
    vscode.commands.registerCommand(COMMANDS.undoLayout, () => undoLayout(context)),
    vscode.commands.registerCommand(COMMANDS.restoreColorCustomizations, () =>
      restoreColorCustomizations(context),
    ),
  );
  void promptFirstRun(context);
}

export function deactivate(): void {}
