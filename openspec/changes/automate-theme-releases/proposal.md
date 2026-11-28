# Proposal

## Why

The theme can currently be packaged locally, but there is no repeatable way to publish a version to VS Code Marketplace and attach its installable VSIX to a GitHub release. A version-controlled release workflow keeps the two destinations aligned without publishing on every ordinary commit to `main`.

## What Changes

- Add a GitHub Actions release workflow triggered by pushes to `main`; it publishes only when the manually maintained `package.json` version represents a new release.
- Package the theme once per version, publish it to VS Code Marketplace through Trusted Publishing (OIDC), and create a matching GitHub release with that same VSIX attached.
- Prevent duplicate releases or accidental publication of unchanged/older versions; leave ordinary pushes without a new version unpublished.
- Document the version-bump release process and the one-time Marketplace publisher and Trusted Publishing setup.

## Capabilities

### New Capabilities
- `extension-distribution`: Version-gated delivery of the theme to Marketplace and GitHub Releases.

### Modified Capabilities
- None. The existing `editor-color-theme` requirements describe the theme's appearance and remain unchanged.

## Impact

A new GitHub Actions workflow, release guidance in `README.md`, and optionally packaging-tool configuration; the theme JSON and its runtime behavior remain unchanged. The workflow needs an existing Marketplace publisher matching `package.json` (`one-dark-2026`), a Trusted Publishing policy for this repository/workflow, and GitHub Actions permissions to mint an OIDC token and create releases. No long-lived publishing PAT is required.
