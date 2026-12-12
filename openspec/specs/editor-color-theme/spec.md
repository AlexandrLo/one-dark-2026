# editor-color-theme Specification

## Purpose

Provides a selectable VS Code theme with the Dark 2026 editor, workbench and terminal backgrounds, standard One Dark Pro syntax highlighting, and One Dark Pro terminal ANSI colors.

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
The theme SHALL preserve the VS Code 1.148.0 Dark 2026 workbench colors, editor and terminal backgrounds, and non-syntax decorations except for neutral code text (`editor.foreground: #abb2bf`), the first three bracket-pair highlight colors (`#d19a66`, `#c678dd`, `#56b6c2`), and terminal-specific accents.

#### Scenario: Compare interface with baseline
- **WHEN** the user switches from built-in Dark 2026 to this theme without personal color overrides
- **THEN** the sidebar, activity bar, tabs, status bar, editor background, selection, line numbers, and cursor retain their Dark 2026 colors

#### Scenario: Colorized bracket pairs
- **WHEN** VS Code applies its bracket-pair colorization to code
- **THEN** the theme supplies the One Dark Pro colors for the first three nesting levels, even where VS Code's decoration takes precedence over a TextMate punctuation color

### Requirement: Match One Dark Pro terminal ANSI colors on Dark 2026 background
The theme SHALL use the standard One Dark Pro terminal ANSI palette, foreground, border, selection and sticky-scroll accents, but retain the Dark 2026 terminal and sticky-scroll backgrounds (`#191A1B`) to match the panel. Dark 2026-only terminal accent overrides SHALL NOT remain.

#### Scenario: Compare terminals
- **WHEN** a terminal displays normal text and ANSI-colored output in One Dark Pro and One Dark 2026
- **THEN** the ANSI and text colors match One Dark Pro, while the terminal background matches the Dark 2026 panel rather than the darker `#121314` editor

### Requirement: Preserve standard One Dark Pro syntax
The theme SHALL use the full TextMate token rules, semantic-highlighting setting, and semantic token rules of a pinned standard One Dark Pro theme without layering the previous project's role-based syntax overrides on top. It SHALL retain neutral `editor.foreground: #abb2bf` on the Dark 2026 editor background.

#### Scenario: Compare syntax across languages
- **WHEN** a user opens JavaScript, Python, Rust, C/C++, Java, JSON, CSS, or Markdown with the same language support in One Dark Pro and One Dark 2026
- **THEN** the syntax rule sets applied by the two themes are identical, including language-specific rules and font styles

#### Scenario: Compare semantic highlighting
- **WHEN** semantic highlighting is enabled for a language in both themes
- **THEN** One Dark 2026 uses the same semantic-highlighting setting and semantic token rules as standard One Dark Pro

#### Scenario: View unclassified code
- **WHEN** code has no more specific syntax-color rule
- **THEN** its foreground is the One Dark Pro neutral text color while its editor background remains Dark 2026
