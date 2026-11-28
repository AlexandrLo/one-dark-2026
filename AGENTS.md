# Agent and maintainer guide

This repository packages a standalone VS Code theme. The workbench, editor background, selection and cursor come from **Dark 2026**; syntax colors follow **Atom One Dark**. One Dark Pro is not required. Keep the public `README.md` short; maintain detailed development, release and palette notes here.

## Preview and use

Requires VS Code 1.148.0 or newer. In a terminal at the repository root, launch an Extension Development Host:

```sh
code --new-window --extensionDevelopmentPath="$(pwd)" "$(pwd)"
```

In the development host, open **Preferences: Color Theme** (Ctrl+K Ctrl+T) and select **One Dark 2026**. To return to the original look, choose **Dark 2026**. This does not modify the built-in theme.

To install a local VSIX instead, run `npm ci`, `npx vsce package --skip-license`, then `code --install-extension <generated-file>.vsix` using the filename printed by the packaging command. Select the same theme. Packaging needs Node.js 22+; displaying the theme does not need npm packages.

## Publishing

The workflow in `.github/workflows/publish.yml` runs on pushes to `main`. It publishes **only if the version in `package.json` increased in that push**, and is newer than previous GitHub releases. Merging the workflow alone does not publish `1.0.3`. A normal push with no version change is a no-op; invalid, decreased, or already released versions fail.

Before the first release:

1. In [Marketplace publisher management](https://marketplace.visualstudio.com/manage), create or gain access to publisher ID `AlexandrLo` (the `publisher` in `package.json`). Check for existing Marketplace publications before choosing the next version.
2. Under that publisher, create a **Trusted Publishing** policy for GitHub owner `AlexandrLo`, repository `one-dark-2026`, workflow filename `publish.yml`. Leave the policy's Environment field empty: the workflow does not use a GitHub environment. See the [VS Code trusted-publishing guide](https://code.visualstudio.com/api/working-with-extensions/publishing-extension#publish-with-github-actions-and-trusted-publishing).
3. Allow GitHub Actions to run on the repository. The release job requests `id-token: write` for short-lived Marketplace OIDC authentication and `contents: write` for its GitHub release. No Marketplace PAT or repository secret is needed. Review/branch protection for `main` is recommended because a version bump there triggers public publication.

To release, intentionally bump the version and update the lockfile together, for example:

```sh
npm version patch --no-git-tag-version
npm ci
npx vsce package --skip-license
node scripts/check-vsix.cjs "dark-2026-atom-syntax-$(node -p "require('./package.json').version").vsix" "$(node -p "require('./package.json').version")"
```

Commit both `package.json` and `package-lock.json`, then push to `main`. The workflow packages a single VSIX, publishes **that file** to Marketplace with OIDC, then creates GitHub release `v<version>` with the same VSIX attached. Check the workflow result, the version on Marketplace, and the downloadable asset under [GitHub Releases](https://github.com/AlexandrLo/one-dark-2026/releases). Do not manually create the release tag ahead of the workflow.

If Marketplace publication fails, fix its cause and rerun the failed workflow; no GitHub release is created. If Marketplace succeeded but GitHub release creation failed, **do not rerun publication**: download the saved `theme-<version>` artifact from that Actions run and reconcile the GitHub release for the original commit with that exact VSIX. For example, `gh run download <run-id> -n theme-<version>`, then `gh release create v<version> dark-2026-atom-syntax-<version>.vsix --target <commit-sha> --title v<version> --generate-notes`. Resolve any existing tag or draft release first; never overwrite a released version.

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
