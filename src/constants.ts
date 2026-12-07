export const THEME_NAME = 'Caret Midnight';

export const COMMANDS = {
  applyLayout: 'caretMidnight.applyLayout',
  undoLayout: 'caretMidnight.undoLayout',
  restoreColorCustomizations: 'caretMidnight.restoreColorCustomizations',
} as const;

export const STATE_KEYS = {
  layoutBackup: 'caretMidnight.layoutBackup',
  firstRunAnswered: 'caretMidnight.firstRunAnswered',
  colorCustomizationsBackup: 'caretMidnight.colorCustomizationsBackup',
} as const;

export const COLOR_CUSTOMIZATIONS_KEY = 'workbench.colorCustomizations';

export type SettingValue = string | number | boolean;

export interface LayoutSetting {
  readonly key: string;
  readonly value: SettingValue;
}

export const LAYOUT_SETTINGS: readonly LayoutSetting[] = [
  { key: 'workbench.colorTheme', value: THEME_NAME },
  { key: 'workbench.activityBar.location', value: 'top' },
  { key: 'window.commandCenter', value: true },
  { key: 'window.titleBarStyle', value: 'custom' },
  { key: 'editor.minimap.enabled', value: false },
  { key: 'editor.fontSize', value: 13 },
  { key: 'editor.lineHeight', value: 1.6 },
  { key: 'editor.fontFamily', value: "'JetBrains Mono', Menlo, monospace" },
  { key: 'editor.renderLineHighlight', value: 'line' },
  { key: 'editor.guides.indentation', value: true },
  { key: 'workbench.tree.indent', value: 14 },
  { key: 'workbench.tree.renderIndentGuides', value: 'onHover' },
  { key: 'editor.cursorBlinking', value: 'smooth' },
  { key: 'editor.cursorSmoothCaretAnimation', value: 'on' },
  { key: 'editor.smoothScrolling', value: true },
  { key: 'workbench.list.smoothScrolling', value: true },
  { key: 'terminal.integrated.smoothScrolling', value: true },
];

export const MESSAGES = {
  firstRunPrompt: 'Aplicar o layout Caret Midnight?',
  firstRunApply: 'Aplicar',
  firstRunDecline: 'Agora não',
  layoutApplied: 'Layout Caret Midnight aplicado. Use "Caret Midnight: Desfazer layout" para voltar.',
  layoutUndone: 'Layout Caret Midnight desfeito. Suas configurações anteriores foram restauradas.',
  nothingToUndo: 'Nada para desfazer: o layout Caret Midnight não está aplicado.',
  colorCustomizationsFound:
    'Você tem "workbench.colorCustomizations" nas configurações de usuário, o que sobrescreve cores do tema Caret Midnight.',
  colorCustomizationsMove: 'Mover para backup e limpar',
  colorCustomizationsKeep: 'Manter',
  colorCustomizationsMoved:
    'Cores movidas para backup. Use "Caret Midnight: Restaurar color customizations" para trazê-las de volta.',
  colorCustomizationsRestored: 'Color customizations restauradas.',
  noColorBackup: 'Não há backup de color customizations para restaurar.',
} as const;
