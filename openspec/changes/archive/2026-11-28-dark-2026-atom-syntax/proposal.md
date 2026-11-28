# Proposal

## Why

Dark 2026 provides the desired VS Code interface, but its syntax highlighting does not use the familiar Atom One Dark palette. A separate selectable theme should combine the Dark 2026 workbench and editor backgrounds with Atom's syntax colors and roles without requiring the One Dark Pro extension.

## What Changes

- Add a VS Code color-theme extension offering a distinct dark theme based on the installed VS Code 1.148.0 Dark 2026 appearance.
- Preserve Dark 2026 workbench colors and editor backgrounds, changing only neutral editor text and the three bracket-pair highlight colors; use Atom One Dark syntax roles with One Dark Pro as a reference for precise scopes and italics.
- Cover TextMate and semantic tokens, including TS/TSX operators, object properties, template and JSX punctuation, so semantic highlighting does not restore Dark 2026 or Dark+ syntax colors.
- Document how to install, select, and visually inspect the theme. No changes to the built-in Dark 2026 theme or dependency on One Dark Pro.

## Capabilities

### New Capabilities
- `editor-color-theme`: A selectable **One Dark 2026** VS Code theme that retains the Dark 2026 interface while rendering syntax with Atom One Dark roles, colors, and applicable One Dark Pro font styles.

### Modified Capabilities
- None; the project has no existing capability specs.

## Impact

Extension manifest, standalone theme asset, and user-facing installation/source-attribution documentation. No runtime service or application code. The theme is a snapshot of the VS Code 1.148.0 Dark 2026 UI with documented editor-foreground and bracket-color exceptions; future upstream theme changes do not automatically propagate.
