# Design

## Context

The repository contains a manifest for a static theme (`one-dark-2026.dark-2026-atom-syntax`, currently `1.0.3`), its theme JSON, README, third-party notices, and `.vscodeignore`, but no GitHub Actions workflow or published GitHub release. Packaging is documented locally. See `proposal.md` for motivation and `specs/extension-distribution/spec.md` for release behavior.

## Goals / Non-Goals

**Goals:**
- One auditable, version-gated workflow on `main` producing a single installable artifact for both destinations.
- No stored long-lived Marketplace credentials; failures must be visible and must not claim both destinations succeeded.

**Non-Goals:**
- Automatic SemVer bumping, commit creation from CI, or release of ordinary documentation-only commits.
- Altering the theme's palette or adding a second distribution channel.

## Decisions

1. **Use a `push`-to-`main` GitHub Actions workflow gated by a manual version increase, not path filters.** Read `package.json` at the triggering commit and at the push event's previous `main` commit. An unchanged version is a clean no-op, even on the workflow's first run; an invalid or decreased version fails. For an increased version, compare it with the highest version of this extension's published GitHub releases (`v<version>` tags): a version no newer than an existing release fails, otherwise it is eligible for publication. Compare SemVer numerically, not lexicographically. A branch filter excludes non-main pushes; concurrency for the release workflow is serialized without cancellation to avoid overlapping publication. A rerun of the original failed workflow retains the original push boundary. Alternative: checking only the latest release would publish the current `1.0.3` on the workflow's first push with no manual version change.

2. **Pin the release tooling and install reproducibly.** Declare pinned `@vscode/vsce` and `semver` as dev dependencies with a committed `package-lock.json`, use a supported Node.js version with `npm ci`, and document a manual version-bump command that updates manifest and lockfile together. Use `semver` to validate/compare versions and exclude nonrelease tag names. Alternative: floating `npx` or shell version sorting, which could change behavior unexpectedly or mishandle SemVer. `vsce` remains build-time only; the theme needs no runtime dependencies.

3. **Package once, then publish that exact VSIX.** Validate the packaged content (manifest, theme JSON, README, third-party notices; no OpenSpec or agent files), create a deterministically named VSIX, call `vsce publish --packagePath <file> --oidc`, and only after success create `v<version>` GitHub release from the triggering commit with the same file attached. Do not use `vsce publish patch` or any command that mutates the version in CI. Alternative: independent `vsce package` and `vsce publish` calls, which could produce nonidentical artifacts.

4. **Scope authentication to the release job.** Use GitHub's OIDC token (`id-token: write`) for the Marketplace Trusted Publishing policy bound to owner `AlexandrLo`, repository `one-dark-2026`, and the exact workflow filename; use `contents: write` to create the GitHub tag/release. No PAT or repository secret. Set the policy's Environment field only if the job actually declares that environment. Failure to configure the publisher or matching policy must fail publication before the GitHub release step. Alternative: a saved PAT, which introduces rotation risk and conflicts with the announced global-PAT retirement.

## Risks / Trade-offs

- [Two external destinations cannot be committed atomically: Marketplace may succeed while GitHub release creation fails] -> fail visibly, never create the GitHub release before Marketplace succeeds; document manual reconciliation of that version before rerunning. Do not silently bump a version to hide a partial release.
- [A release already exists in Marketplace without a matching GitHub release] -> reconcile the existing release before enabling automation; the GitHub release is the version gate, not proof of Marketplace state.
- [Overlapping pushes or reruns can duplicate publication] -> serialize release attempts; compare versions before packaging and again against existing release tags at release creation; fail rather than overwrite a published VSIX or tag.
- [A new `package.json` version without matching lockfile makes `npm ci` fail] -> document `npm version <version> --no-git-tag-version` (or updating the lockfile together) and verify the change on CI.
- [Unreviewed changes on `main` are eligible for publication after a version bump] -> document branch protection/review as an operational recommendation, not a prerequisite for running the workflow.

## Migration Plan

1. Register or select Marketplace publisher `one-dark-2026`, and create a Trusted Publishing policy matching the workflow filename and repository. This is a one-time manual Marketplace action; no secret is stored in GitHub.
2. Check for an existing Marketplace version or GitHub release before the first automated run. The repository currently has no GitHub releases; a publisher with a preexisting `1.0.3` publication needs manual reconciliation rather than a duplicate publish.
3. Merge the workflow and tooling lockfile to `main`; an unchanged `1.0.3` must not publish. When ready, manually increment the extension version and update the lockfile in a push to `main`. Verify the resulting Marketplace version, GitHub tag, and downloadable VSIX.
4. If a run fails, correct the cause and reconcile any partial Marketplace publication before retrying; never delete an existing version or force-move a release tag as an automatic rollback.
