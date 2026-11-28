# editor-color-theme Specification

## Purpose

Provides a selectable VS Code theme that keeps the Dark 2026 editor and interface appearance while coloring source code according to Atom One Dark syntax roles.

## Requirements

### Requirement: Selectable independent theme
The extension SHALL expose a distinct dark color theme labeled **One Dark 2026** in VS Code without requiring One Dark Pro or modifying the built-in Dark 2026 theme.

#### Scenario: Select the theme
- **WHEN** the extension is installed and the user chooses its theme in VS Code
- **THEN** the theme is listed separately from Dark 2026 and applies to the editor and workbench

#### Scenario: Use without One Dark Pro
- **WHEN** One Dark Pro is not installed
- **THEN** the theme still displays its intended colors

### Requirement: Preserve Dark 2026 interface
The theme SHALL preserve the VS Code 1.148.0 Dark 2026 workbench colors, editor backgrounds, and non-syntax decorations except for neutral code text (`editor.foreground: #abb2bf`) and the first three bracket-pair highlight colors (`#d19a66`, `#c678dd`, `#56b6c2`).

#### Scenario: Compare interface with baseline
- **WHEN** the user switches from built-in Dark 2026 to this theme without personal color overrides
- **THEN** the sidebar, activity bar, tabs, status bar, editor background, selection, line numbers, and cursor retain their Dark 2026 colors

#### Scenario: Colorized bracket pairs
- **WHEN** VS Code applies its bracket-pair colorization to code
- **THEN** the theme supplies the One Dark Pro colors for the first three nesting levels, even where VS Code's decoration takes precedence over a TextMate punctuation color

### Requirement: Atom One Dark syntax roles
The theme SHALL use Atom One Dark role colors: neutral text `#abb2bf`, comments `#5c6370`, strings `#98c379`, keywords `#c678dd`, variables, parameters, object keys, property references and tags `#e06c75`, numeric constants and attributes `#d19a66`, constant bindings and types `#e5c07b`, functions and methods `#61afef`, and escapes and regular expressions `#56b6c2`.

#### Scenario: View TextMate-highlighted source
- **WHEN** a supported language supplies TextMate scopes for these roles
- **THEN** each scoped role uses the corresponding Atom One Dark color instead of Dark 2026 syntax colors

#### Scenario: View unclassified code
- **WHEN** code has no more specific syntax-color rule
- **THEN** its foreground is the Atom One Dark neutral text color while its editor background remains Dark 2026

#### Scenario: Compare binding and property colors
- **WHEN** TypeScript or TSX contains a constant binding, a type annotation, an object key, and a parameter
- **THEN** the binding and type are yellow, while the key and parameter are red

### Requirement: Distinguish JavaScript and JSX punctuation
The theme SHALL color type separators and JSX tag punctuation neutral gray, JavaScript/TypeScript assignments cyan, and optional/ternary operators and template/JSX expression delimiters purple in TextMate highlighting.

#### Scenario: Compare TypeScript and TSX operators
- **WHEN** TypeScript or TSX contains a union type, an annotated optional field, an assignment, a template interpolation, and a JSX tag with an embedded expression
- **THEN** `|`, type `:`, and the JSX tag brackets are gray; `=` is cyan; `?` and the lexical expression delimiters are purple

### Requirement: Match One Dark Pro font styles
The theme SHALL italicize comments, JavaScript/TypeScript parameters and attribute names, `super`, and Markdown emphasis in applicable TextMate scopes. Semantic comment and parameter styles SHALL retain italics where those classifications are provided.

#### Scenario: View TypeScript and TSX source
- **WHEN** the user views a comment, a function parameter, or a JSX attribute
- **THEN** the matching token is italic while retaining its assigned syntax foreground

#### Scenario: View Markdown emphasis
- **WHEN** Markdown text is scoped as italic emphasis
- **THEN** the emphasis is italic

### Requirement: Consistent semantic highlighting
The theme SHALL keep the matching Atom One Dark role colors and comment/parameter italics for semantic tokens when VS Code semantic highlighting is enabled; turning semantic highlighting on SHALL NOT restore Dark 2026 or Dark+ syntax colors.

#### Scenario: Compare semantic modes
- **WHEN** semantic highlighting is enabled for a language that reports functions, types, variables, readonly bindings, parameters, properties, strings, comments, or keywords
- **THEN** those tokens retain the intended role colors, including yellow readonly bindings and red parameters/properties, and comments and parameters remain italic

#### Scenario: TextMate fallback
- **WHEN** a language does not provide semantic tokens
- **THEN** its available TextMate scopes still use the Atom One Dark syntax colors
