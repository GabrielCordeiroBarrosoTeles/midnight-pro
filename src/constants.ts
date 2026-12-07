export const THEME_NAME = 'Midnight Pro';

export const COMMANDS = {
  applyLayout: 'midnightPro.applyLayout',
  undoLayout: 'midnightPro.undoLayout',
  restoreColorCustomizations: 'midnightPro.restoreColorCustomizations',
} as const;

export const STATE_KEYS = {
  layoutBackup: 'midnightPro.layoutBackup',
  firstRunAnswered: 'midnightPro.firstRunAnswered',
  colorCustomizationsBackup: 'midnightPro.colorCustomizationsBackup',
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
  firstRunPrompt: 'Aplicar o layout Midnight Pro?',
  firstRunApply: 'Aplicar',
  firstRunDecline: 'Agora não',
  layoutApplied: 'Layout Midnight Pro aplicado. Use "Midnight Pro: Desfazer layout" para voltar.',
  layoutUndone: 'Layout Midnight Pro desfeito. Suas configurações anteriores foram restauradas.',
  nothingToUndo: 'Nada para desfazer: o layout Midnight Pro não está aplicado.',
  colorCustomizationsFound:
    'Você tem "workbench.colorCustomizations" nas configurações de usuário, o que sobrescreve cores do tema Midnight Pro.',
  colorCustomizationsMove: 'Mover para backup e limpar',
  colorCustomizationsKeep: 'Manter',
  colorCustomizationsMoved:
    'Cores movidas para backup. Use "Midnight Pro: Restaurar color customizations" para trazê-las de volta.',
  colorCustomizationsRestored: 'Color customizations restauradas.',
  noColorBackup: 'Não há backup de color customizations para restaurar.',
} as const;
