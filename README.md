<p align="center">
  <img src="images/banner.png" alt="Caret Midnight">
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=GabrielCordeiro.caret-midnight"><img src="https://img.shields.io/visual-studio-marketplace/v/GabrielCordeiro.caret-midnight?style=flat-square&label=marketplace&color=7aa2f7&labelColor=0e0e0e" alt="Marketplace"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=GabrielCordeiro.caret-midnight"><img src="https://img.shields.io/visual-studio-marketplace/i/GabrielCordeiro.caret-midnight?style=flat-square&label=installs&color=7aa2f7&labelColor=0e0e0e" alt="Installs"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/GabrielCordeiroBarrosoTeles/midnight-pro?style=flat-square&color=7aa2f7&labelColor=0e0e0e" alt="MIT"></a>
</p>

Tema escuro pro VS Code. Fundo quase preto, um azul só pra destaque e mais nada.

Fiz porque cansei de tema "dark" que na verdade é cinza-azulado, e de status bar ficando laranja toda vez que abro o debug.

![Caret Midnight](images/preview.png)

## Instalar

Procure **Caret Midnight** na aba de extensões, ou:

```bash
code --install-extension GabrielCordeiro.caret-midnight
```

Na primeira vez ele pergunta se você quer aplicar o layout. Se disser que não, fica só o tema e ele não pergunta de novo.

Recomendo a fonte [JetBrains Mono](https://www.jetbrains.com/lp/mono/). Sem ela cai pra Menlo.

## Layout

Além do tema, tem um comando que ajusta o editor do jeito que eu uso: activity bar em cima, command center, sem minimap, fonte 13 com line-height 1.6, cursor suave e smooth scroll.

Ele não mexe em nada sozinho. Você roda **Caret Midnight: Aplicar layout** quando quiser, e **Caret Midnight: Desfazer layout** volta suas configurações exatamente como estavam (inclusive remove as que você não tinha).

<details>
<summary>Lista completa do que o layout altera</summary>

```jsonc
{
  "workbench.colorTheme": "Caret Midnight",
  "workbench.activityBar.location": "top",
  "window.commandCenter": true,
  "window.titleBarStyle": "custom",
  "editor.minimap.enabled": false,
  "editor.fontSize": 13,
  "editor.lineHeight": 1.6,
  "editor.fontFamily": "'JetBrains Mono', Menlo, monospace",
  "editor.renderLineHighlight": "line",
  "editor.guides.indentation": true,
  "workbench.tree.indent": 14,
  "workbench.tree.renderIndentGuides": "onHover",
  "editor.cursorBlinking": "smooth",
  "editor.cursorSmoothCaretAnimation": "on",
  "editor.smoothScrolling": true,
  "workbench.list.smoothScrolling": true,
  "terminal.integrated.smoothScrolling": true
}
```

</details>

Se você tiver `workbench.colorCustomizations` no settings, essas cores passam por cima do tema. A extensão avisa e oferece guardar elas num backup. Pra trazer de volta: **Caret Midnight: Restaurar color customizations**.

## Cores

![Paleta](images/palette.png)

O tema cobre sintaxe, semantic tokens, diff, git, terminal (16 cores ANSI), peek view, notificações e menus. Se alguma linguagem ficar estranha, [abre uma issue](https://github.com/GabrielCordeiroBarrosoTeles/midnight-pro/issues) com print que eu ajusto.

## Rodando local

```bash
npm install
npm run watch      # F5 abre o Extension Development Host
npm run test:e2e   # aplica, desfaz e confere se o settings.json voltou igual
npm run package    # gera o .vsix
```

## Apoiar

Se curtiu e quiser pagar um café: [GitHub Sponsors](https://github.com/sponsors/GabrielCordeiroBarrosoTeles) ou PIX pelo QR code.

<img src="images/pix-card.png" width="200" alt="QR code PIX">

## Licença

MIT
