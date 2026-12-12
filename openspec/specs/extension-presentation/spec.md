# extension-presentation Specification

## Purpose

Presents the theme clearly to visitors on GitHub and VS Code Marketplace while keeping detailed operational guidance available to repository agents and maintainers.

## Requirements

### Requirement: Concise visitor-facing description
The extension SHALL present a brief README on GitHub and VS Code Marketplace that identifies the theme, describes its Dark 2026 interface and terminal background with standard One Dark Pro syntax and terminal ANSI colors, and tells readers how to select it without requiring a detailed tour of syntax rules or release procedures.

#### Scenario: First-time visitor evaluates the theme
- **WHEN** a visitor opens the repository or extension listing
- **THEN** they can identify the theme's appearance and find the basic steps to use it without reading maintainer instructions

### Requirement: Genuine visual theme preview
The README SHALL show screenshots of the actual theme in VS Code, including its workbench and syntax highlighting, with descriptive alternative text; the referenced images SHALL render in both GitHub and Marketplace views.

#### Scenario: Preview in both listings
- **WHEN** a visitor opens the README on GitHub or on Marketplace
- **THEN** the screenshots are visible, their alternative text conveys their purpose, and the previews show the theme applied to the editor and interface

### Requirement: Identifiable theme icon
The extension SHALL have an original icon representing the theme that appears in its Marketplace listing and is also available as part of the repository's visual identity.

#### Scenario: Browse the extension listing
- **WHEN** a visitor finds the extension in Marketplace
- **THEN** a theme-specific icon is displayed instead of a generic placeholder

### Requirement: Preserve operational knowledge outside the short README
The repository SHALL retain current development, release and recovery instructions, the pinned syntax source, customization guidance, and upstream attribution in agent-accessible documentation while the README remains concise and continues to point users to required third-party notices.

#### Scenario: Agent prepares a release
- **WHEN** an agent or maintainer reads the repository guidance
- **THEN** the existing version bump, trusted publishing, packaging and failed-release recovery procedures remain available

#### Scenario: Reader checks attribution
- **WHEN** a reader opens the short README
- **THEN** they can reach the third-party notices and identify the theme's source projects without navigating release instructions

### Requirement: Packaged presentation assets
The packaged extension SHALL include the icon and each locally referenced README preview needed to present the extension correctly on Marketplace.

#### Scenario: Publish a package
- **WHEN** the VSIX is built for publication
- **THEN** its listing metadata and README references resolve to included image assets
