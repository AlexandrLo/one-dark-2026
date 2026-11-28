# One Dark 2026

A standalone VS Code color theme: the workbench, editor background, selection and cursor are from **Dark 2026**; source-code colors follow **Atom One Dark**. One Dark Pro does not need to be installed.

## Preview and use

Requires VS Code 1.148.0 or newer. In a terminal at the root of this repository, launch an Extension Development Host:

```sh
code --new-window --extensionDevelopmentPath="$(pwd)" "$(pwd)"
```

In the development host, open **Preferences: Color Theme** (Ctrl+K Ctrl+T) and select **One Dark 2026**. To return to the original look, choose **Dark 2026**. This does not modify the built-in theme.

To install a local VSIX rather than run the development host, package the directory with `npx @vscode/vsce package`, then run `code --install-extension <generated-file>.vsix` and select the same theme. Packaging requires the VSCE tool; displaying the theme does not need npm packages.

## Syntax palette

| Code role | Atom One Dark color |
| --- | --- |
| Neutral text and type separators | `#abb2bf` |
| Comments | `#5c6370` |
| Strings | `#98c379` |
| Keywords | `#c678dd` |
| JavaScript/TypeScript assignments | `#56b6c2` |
| Variables, parameters, object keys, properties and tags | `#e06c75` |
| Numeric constants and attributes | `#d19a66` |
| Constant bindings, classes and types | `#e5c07b` |
| Functions and methods | `#61afef` |
| Regular expressions and escapes | `#56b6c2` |

Comments, JavaScript/TypeScript parameters, JSX attribute names and `super` are italic, as is Markdown emphasis. Optional operators and JSX expression delimiters use purple; JSX tag punctuation stays neutral gray. VS Code's bracket-pair colorization can override the TextMate color of `{` and `}` in either theme.

The original comment gray is subdued against the darker Dark 2026 editor background. If you prefer brighter comments, add both overrides below to your VS Code `settings.json` (change the example color as desired):

```json
{
  "editor.tokenColorCustomizations": {
    "[One Dark 2026]": {
      "textMateRules": [
        { "scope": "comment", "settings": { "foreground": "#7c8492" } }
      ]
    }
  },
  "editor.semanticTokenColorCustomizations": {
    "[One Dark 2026]": {
      "rules": { "comment": { "foreground": "#7c8492", "italic": true } }
    }
  }
}
```

## Sources and attribution

- UI colors are a self-contained snapshot of the effective [VS Code 1.148.0 Dark 2026](https://github.com/microsoft/vscode/blob/main/extensions/theme-defaults/themes/2026-dark.json) palette, including its `dark_modern.json`, `dark_plus.json` and `dark_vs.json` parent color rules. All effective UI colors are retained except `editor.foreground` (neutral code text) and the three bracket-pair highlight colors, which follow One Dark Pro.
- Syntax colors and role meanings are from [Atom One Dark syntax](https://github.com/atom/one-dark-syntax/blob/master/styles/syntax-variables.less). [One Dark Pro](https://github.com/Binaryify/OneDark-Pro/blob/master/themes/OneDark-Pro.json) informs selected syntax scopes, italic styles, and bracket-pair colors; it is not a runtime dependency.
- See `THIRD_PARTY_NOTICES.md` for the upstream MIT notices. Future VS Code changes to Dark 2026 are not automatically incorporated.
