# Design

## Context

See `proposal.md` for motivation and `specs/extension-presentation/spec.md` for the presentation contract. `README.md` currently contains local preview, release/recovery steps, syntax details, and attribution. The project has no image assets or manifest icon. `.vscodeignore` excludes internal directories but not a prospective `AGENTS.md`; `scripts/check-vsix.cjs` checks for README, theme and third-party notices. The existing publication workflow packages one VSIX with `vsce`; the local `code` binary and ImageMagick are available for capturing and preparing assets.

## Goals / Non-Goals

**Goals:**
- Make the first screen of the GitHub/Marketplace README show the theme itself with readable, authentic images and minimal text.
- Keep operational knowledge findable to repository agents without shipping it as the extension's marketing copy.
- Ensure all Markdown images and the manifest icon resolve in the published package.

**Non-Goals:**
- Changing theme colors, syntax scopes, publication triggers or versioning.
- Generating synthetic editor screenshots or adding dependencies to render the README at runtime.

## Decisions

1. **Separate audience-specific content.** Keep `README.md` in English, consistent with the existing project, with a small brand/header area, one-sentence value proposition, a primary VS Code workbench screenshot plus a second screenshot exposing syntax roles, short installation/selection directions, and compact credits/notices links. Move the current detailed development-host/VSIX instructions, publishing and recovery process, palette table, customization example, attribution details and caveats to root `AGENTS.md` (standard discoverable filename; the user's `agents.md` refers to this document). Preserve accurate commands and security/release warnings. Alternative: link to the old README from a new landing page; rejected because Marketplace reads the root README and the user wants one short surface.
2. **Use genuine, curated captures.** Capture the actual extension theme selected in VS Code with a clean repository/sample file, workbench visible and no personal identifiers, notifications or unrelated extensions. Use two cropped/compressed screenshots stored under `assets/`; choose one wide overview and one syntax-focused view. Give each useful alt text in Markdown. Alternative: render code to an image with CSS; rejected because it cannot prove workbench colors or semantic highlighting.
3. **Use an original, compact icon.** Create a square high-contrast mark inspired by the theme's dark background and Atom One Dark accents, without copying third-party logos. Export a 128x128 PNG at `assets/icon.png`, reference it via the `icon` field in `package.json` and in the README; retain a vector source if it improves reproducibility. Alternative: reuse VS Code/Atom branding; rejected for unclear rights and poorer identity.
4. **Package the visuals, not agent guidance.** Keep `assets/` included in VSIX, exclude `AGENTS.md` through `.vscodeignore`, and extend the existing package inspection to assert icon and screenshot inclusion and the exclusion of agent guidance. Use repository-relative image references in the source README, then verify `vsce`'s packaged Markdown links and GitHub rendering rather than assuming relative URLs survive rewriting; adjust image references to repository raw URLs if VSCE's conversion proves unsuitable. Alternative: link images hosted elsewhere; rejected because external hosting introduces a fragile publishing dependency.

## Risks / Trade-offs

- [Preview diverges from theme after an upstream UI change] -> capture from the shipped theme, include recognizable syntax and interface, and recapture when visual behavior changes.
- [Screenshots are unreadable on narrow Marketplace pages] -> crop to relevant editor/UI elements, use a reasonably high-resolution PNG, preview actual rendered Markdown before publishing.
- [VSCE rewrites relative Markdown image links] -> inspect packaged `readme.md` and render locally/against the listing preview; ensure all target URLs resolve to tracked assets.
- [Operational details disappear during migration] -> compare old README sections against `AGENTS.md` and leave `THIRD_PARTY_NOTICES.md` linked from the short README.

## Migration Plan

Make the new assets and agent guide together with the README and manifest changes; locally package and inspect the VSIX before any version bump or publication. Roll back the presentation-only commit if image rendering fails; the theme and release mechanics do not change.
