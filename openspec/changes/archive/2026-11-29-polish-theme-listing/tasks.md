# Tasks

## 1. Preserve repository guidance

- [x] 1.1 Create root `AGENTS.md` with the existing README's local development/VSIX commands, trusted-publishing setup, version bump and failure-recovery steps, syntax palette, customization example, and upstream attribution; verify each substantive old README section is preserved or deliberately summarized for users.
- [x] 1.2 Add `AGENTS.md` to `.vscodeignore` and verify it remains available at repository root but is absent from a locally packaged VSIX.

## 2. Produce authentic visual assets

- [x] 2.1 Create an original square theme icon, export `assets/icon.png` at 128x128 and inspect the image at small and full sizes for legibility and independent branding.
- [x] 2.2 Select the shipped One Dark 2026 theme in a real VS Code window, capture workbench and syntax-focused screenshots as `assets/preview-workbench.png` and `assets/preview-syntax.png`, and inspect both for actual theme colors, readable code, clean framing and absence of personal data.

## 3. Present and package the theme

- [x] 3.1 Rewrite `README.md` as a concise English landing page with logo, short theme description, both screenshot previews with descriptive alt text, brief selection instructions and compact attribution/notices links; preview the rendered Markdown and confirm release procedures/palette detail are not duplicated there.
- [x] 3.2 Set `package.json`'s icon to the packaged PNG and update `scripts/check-vsix.cjs` to assert the icon and referenced screenshots are included and agent guidance excluded; run the VSIX packaging/check command and inspect packaged README image links to confirm GitHub and Marketplace image targets resolve.

## 4. Integration review

- [x] 4.1 Open the README visually in a GitHub-compatible renderer and preview the packaged listing or equivalent Marketplace rendering, confirming layout, images, theme identity, notices link and short copy on both narrow and wide widths; report any rendering limitation if live Marketplace preview is unavailable.
