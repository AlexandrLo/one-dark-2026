# Proposal

## Why

The current README mixes visitor-facing introduction with detailed release instructions and syntax notes, making the theme hard to assess at a glance on GitHub and VS Code Marketplace. The extension also has no screenshots or icon to show its appearance before installation.

## What Changes

- Replace the long README with a concise, visually led introduction for GitHub and Marketplace: what the theme looks like, how to select it, and a link to third-party notices.
- Add real VS Code screenshots showing the workbench and syntax colors, plus an original theme logo/icon shown in the README and extension listing.
- Move current agent/maintainer-useful instructions, release procedures, detailed palette, customization guidance and provenance into a root `AGENTS.md` without losing actionable information.
- Keep images and the icon resolvable in the packaged VSIX and Marketplace rendering; update package checks as needed.

## Capabilities

### New Capabilities

- `extension-presentation`: A concise, visual extension listing with accessible theme previews, an identifiable icon, and a separate home for operational details.

### Modified Capabilities

None. The existing `extension-distribution` requirements cover release mechanics, not the listing's presentation; theme behavior remains unchanged.

## Impact

`README.md`, new `AGENTS.md`, image assets, `package.json` icon metadata, `.vscodeignore`/`scripts/check-vsix.cjs` if packaging checks need adjustment. No theme JSON, release behavior, runtime API, or new dependency is required.
