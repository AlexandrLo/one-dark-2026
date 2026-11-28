# Design

## Context

See proposal.md for motivation and specs/editor-color-theme/spec.md for behavior. The repository has no extension code or durable specs yet. In VS Code 1.148.0, the built-in `2026-dark.json` includes `dark_modern.json`, which includes `dark_plus.json`, which includes `dark_vs.json`; its `colors` therefore comprise more than the top-level file. Theme `include` paths are relative files, not references to an installed theme by label. Dark 2026 enables semantic highlighting, which can override TextMate colors.

Reference sources: [VS Code Dark 2026](https://github.com/microsoft/vscode/blob/main/extensions/theme-defaults/themes/2026-dark.json), [Atom One Dark syntax variables](https://github.com/atom/one-dark-syntax/blob/master/styles/syntax-variables.less), [One Dark Pro scopes](https://github.com/Binaryify/OneDark-Pro/blob/master/themes/OneDark-Pro.json), [VS Code semantic highlighting](https://code.visualstudio.com/api/language-extensions/semantic-highlight-guide).

## Goals / Non-Goals

**Goals:**
- Deliver a standalone VS Code color-theme extension with an independently selectable theme.
- Make the preserved UI palette deterministic against the installed 1.148.0 Dark 2026 baseline, while mapping code syntax to Atom's roles.
- Keep semantic and TextMate coloring coherent across common language grammars.

**Non-Goals:**
- Recreate Atom's editor background, cursor, selection, or the entire One Dark Pro ruleset; reference only the applicable syntax scopes, italics, and bracket-pair colors.
- Automatically follow future VS Code Dark 2026 revisions or require One Dark Pro at runtime.

## Decisions

### Ship a self-contained theme snapshot

Use `package.json` with a `contributes.themes` entry (`uiTheme: vs-dark`, label `One Dark 2026`) and a theme JSON asset. Resolve/flatten the 1.148.0 built-in Dark 2026 `colors` inheritance chain in parent-to-child order. Preserve workbench colors and `editor.background: #121314`; change `editor.foreground` to Atom neutral `#abb2bf` and set `editorBracketHighlight.foreground1/2/3` to One Dark Pro's `#d19a66`, `#c678dd`, and `#56b6c2`. All other effective UI colors stay at the Dark 2026 baseline. Do not `include` the built-in theme or require another extension: inherited TextMate/semantic rules could leak default syntax colors. Record the baseline, sources, and required notices in README.

### Translate semantic roles, not the entire One Dark Pro file

Use Atom syntax variables for the core role palette and One Dark Pro's installed theme for applicable scopes and font styles, without copying its whole ruleset or UI. In TS/TSX, distinguish cyan assignment from gray type separators, purple optional/ternary operators from ordinary operators, red object keys/properties/parameters from gray punctuation, and yellow constant bindings from orange numeric literals. Match JSX tag punctuation to gray and embedded/template delimiters to purple. Apply One Dark Pro italics to comments, parameters, JS/TS/JSX/TSX attributes, `super`, and Markdown emphasis. Avoid broad rules such as `entity` that would swallow class/function scopes; retain fallback rules for JSON, HTML, CSS and other languages without changing workbench error decorations.

### Explicit semantic mapping with TextMate fallback

Set `semanticHighlighting: true` and provide `semanticTokenColors`: function/method blue, class/interface/enum/type and readonly variables yellow, mutable variables and properties red, parameters red and italic, comments subdued gray and italic, string green, keyword purple, and number/enum member orange. For unmapped semantic classifications rely on the TextMate scopes, which also carry the applicable italics. TextMate-only rules are insufficient because a language server can paint over them; avoid blanket semantic selectors that recolor unrelated extension tokens.

## Risks / Trade-offs

- [Upstream UI drift] A pinned 1.148.0 snapshot will differ from later releases -> document the baseline and compare the full effective color-key map when intentionally updating it.
- [Dim Atom comments on a darker background] `#5c6370` has approximately 3.08:1 contrast against `#121314` -> keep requested original color, preview real code, and document optional user customization rather than silently altering the palette.
- [Grammar/semantic variation] Different extensions classify equivalent code differently -> inspect representative JS/TS, Python, JSON, HTML/CSS and a semantic-enabled language in VS Code; adjust conflicting scope precedence or semantic selectors for the same Atom roles.
- [Bracket decoration precedence] VS Code's bracket-pair colorization may override a purple TextMate `{`/`}` delimiter in JSX -> supply the three One Dark Pro bracket-pair colors and document that displayed bracket color depends on whether VS Code applies that decoration.
- [Source licensing] Upstream color assets may require notices when derived/copied -> review both source licenses and include attribution and any required license text with the extension.

## Migration Plan

The extension identifier remains stable when upgrading the theme label to `One Dark 2026`; existing installations can update in place. Select the new label in VS Code, or reselect built-in Dark 2026 to roll back. The extension does not alter VS Code settings or the built-in theme on its own.
