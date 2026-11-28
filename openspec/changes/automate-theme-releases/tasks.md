# Tasks

## 1. Reproducible release tooling

- [x] 1.1 Pin `@vscode/vsce` and `semver` as dev dependencies, commit `package-lock.json`, and verify `npm ci` and `npx vsce --version` work with supported Node.js.

## 2. Version-gated release workflow

- [x] 2.1 Add a `main`-push workflow and a SemVer gate comparing the push's current and previous `package.json` versions plus existing published release tags; verify with isolated scenarios for unchanged first push, first manual bump, ordinary push, newer release, older/invalid version, and already-released version.
- [x] 2.2 Package the theme once, verify the VSIX contains its manifest/theme/README/notices but not internal files, publish that file using OIDC, then create a `v<version>` GitHub release with the identical VSIX only after Marketplace succeeds; verify local packaging/install and exercise the non-publishing gate and failure branches without remote credentials.

## 3. Release instructions

- [x] 3.1 Document matching Marketplace publisher ID and Trusted Publishing policy (owner/repo/workflow), permissions, manual manifest+lockfile version bump, first-release behavior, partial-failure reconciliation, and verification of Marketplace version/GitHub asset in `README.md`; verify documented local commands run as written.
