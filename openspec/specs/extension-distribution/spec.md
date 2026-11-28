# extension-distribution Specification

## Purpose

Delivers each manually versioned theme release consistently to VS Code Marketplace and GitHub Releases while leaving ordinary main-branch commits unpublished.

## Requirements

### Requirement: Publish only new main-branch versions
The release process SHALL publish a new version only from `main` when a push manually increases the extension version beyond both the preceding `main` version and the latest released version. A push without a version increase SHALL NOT create a new release or publish to Marketplace.

#### Scenario: New version on main
- **WHEN** a push to `main` increases the extension version beyond the preceding `main` version and the latest released version
- **THEN** a release of that exact version is attempted

#### Scenario: Unchanged version on main
- **WHEN** a push to `main` retains the preceding `main` version
- **THEN** no Marketplace publication and no GitHub release occur

#### Scenario: First release
- **WHEN** no previous release exists and a push to `main` increases the extension version beyond the preceding `main` version
- **THEN** that version is eligible for the first release

#### Scenario: Older version or invalid version
- **WHEN** a push to `main` contains an invalid version, a version older than the preceding `main` version, or an attempted increase to a version no newer than an existing release
- **THEN** no publication or GitHub release occurs and the release check reports the problem

#### Scenario: Non-main update
- **WHEN** a version change is pushed to a branch other than `main`
- **THEN** no publication or GitHub release occurs

### Requirement: Deliver one matching installable artifact
For each successful release, the process SHALL publish the versioned theme to VS Code Marketplace and attach the same installable VSIX to a GitHub release whose tag identifies that version.

#### Scenario: Successful publication
- **WHEN** a version is successfully published to Marketplace
- **THEN** the GitHub release for that version contains the same VSIX used for publication

#### Scenario: Marketplace publication fails
- **WHEN** Marketplace rejects a version or cannot publish it
- **THEN** the process reports failure and does not publish a GitHub release for that attempt

### Requirement: Publish without stored long-lived Marketplace credentials
The release process SHALL authenticate its Marketplace publication using short-lived workflow identity rather than a stored personal access token.

#### Scenario: Publisher is configured
- **WHEN** the repository and Marketplace publisher have the required trusted-publishing configuration
- **THEN** the workflow can authenticate and publish without a stored Marketplace PAT

#### Scenario: Publisher is not configured
- **WHEN** trusted publishing or the matching Marketplace publisher is not configured
- **THEN** publication fails visibly instead of creating a GitHub release that implies successful distribution
