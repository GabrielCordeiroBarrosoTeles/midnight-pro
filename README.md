# Midnight Pro

Tema **preto, minimalista e moderno** para o VS Code, acompanhado de um layout limpo que você aplica e desfaz por comando, sem mudar nada nas suas configurações à força.

![Midnight Pro: editor, sidebar, terminal e notificação de onboarding](images/preview.png)

> A imagem acima é um mockup renderizado com a paleta exata do tema.

## Paleta

| Uso | Cor |
|---|---|
| Barras (activity, side, title, status, panel, terminal, abas inativas) | `#0e0e0e` |
| Editor, aba ativa, breadcrumb | `#141414` |
| Bordas | `#1f1f1f` |
| Inputs, dropdowns, widgets, hover | `#1a1a1a` |
| Linha atual / seleção | `#1c1c1c` / `#264f7855` |
| Texto principal / secundário / desabilitado | `#d4d4d4` / `#8a8a8a` / `#5a5a5a` |
| Destaque | `#7aa2f7` |

Sintaxe: comentário `#6a6a6a` itálico · string `#9ece6a` · keyword `#bb9af7` · função `#7aa2f7` · tipo `#2ac3de` · número `#ff9e64` · variável `#d4d4d4`.

## Comandos

| Comando | O que faz |
|---|---|
| `Midnight Pro: Aplicar layout` | Salva os valores atuais e grava o layout nas configurações de usuário |
| `Midnight Pro: Desfazer layout` | Restaura exatamente os valores salvos (chaves que não existiam são removidas) |
| `Midnight Pro: Restaurar color customizations` | Devolve as `workbench.colorCustomizations` que foram movidas para backup |

Na primeira ativação, a extensão pergunta uma única vez se você quer aplicar o layout.

### O que o layout altera

`workbench.colorTheme`, `workbench.activityBar.location: top`, `window.commandCenter`, `window.titleBarStyle: custom`, minimap desligado, `editor.fontSize: 13`, `editor.lineHeight: 1.6`, `editor.fontFamily: 'JetBrains Mono', Menlo, monospace`, `renderLineHighlight: line`, guias de indentação, `workbench.tree.indent: 14`, guias da árvore só no hover, cursor suave e smooth scrolling em editor, listas e terminal.

> Instale a fonte [JetBrains Mono](https://www.jetbrains.com/lp/mono/) para o visual completo. Sem ela, o VS Code usa Menlo.

### `workbench.colorCustomizations`

Se você tiver cores personalizadas nas configurações de usuário, elas sobrescrevem o tema. Ao aplicar o layout, a extensão avisa e oferece mover essas cores para um backup interno (globalState) e limpar a configuração. O comando de restauração traz as cores de volta.

## Desenvolvimento

```bash
npm install
npm run compile      # ou: npm run watch
npm run test:e2e     # Extension Development Host isolado: aplica, reaplica, desfaz e compara o settings.json
npm run package      # gera midnight-pro-0.0.1.vsix
code --install-extension midnight-pro-0.0.1.vsix
```
