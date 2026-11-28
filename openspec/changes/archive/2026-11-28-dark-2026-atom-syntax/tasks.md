# Tasks

## 1. Standalone theme and Dark 2026 UI

- [x] 1.1 Add `package.json` with a distinct VS Code `vs-dark` theme contribution and a standalone theme JSON; verify VS Code can list and select the new theme without One Dark Pro installed.
- [x] 1.2 Resolve the VS Code 1.148.0 Dark 2026 UI inheritance chain into the theme, with `editor.foreground: #abb2bf` and One Dark Pro's first three bracket-pair highlight colors as the only UI exceptions; compare the remaining effective `colors` keys with the baseline.
- [x] 1.3 Add README installation/selection instructions, exact baseline/source attribution, and any required third-party notices after checking source licenses; verify instructions match the manifest and notice obligations are met.

## 2. Atom syntax across tokenization modes

- [x] 2.1 Implement Atom role colors with One Dark Pro scope references, including red properties/parameters, yellow constant bindings, gray type separators and JSX tag punctuation, purple optional operators and embedded delimiters; inspect representative TS/TSX, JSON, Python, HTML and CSS tokens in VS Code.
- [x] 2.2 Enable semantic highlighting and map corresponding roles, including yellow readonly variables, red properties/parameters, and italic comments/parameters; check semantic-enabled and TextMate fallback tokens against the intended role colors.
- [x] 2.3 Document the role palette, comment-color override, applicable italics, and bracket-pair colorization precedence in README.

## 3. Integrated editor review

- [x] 3.1 Select the extension theme in VS Code and compare workbench/editor UI against built-in Dark 2026; verify the extension does not rewrite the built-in theme or user settings on its own.
- [x] 3.2 Compare valid TS, TSX, and JSON scratch files in isolated VS Code windows using One Dark 2026 and One Dark Pro; inspect operator, property, comment/parameter italics, JSX tag punctuation, and colorized bracket behavior.
