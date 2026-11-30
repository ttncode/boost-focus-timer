# Changelog

All notable changes to Boost Focus Timer are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.2.0] - 2026-11-30

### Added

- The menu shows the version you run at its bottom, with **What's new** and **Report a bug** links. Report a bug opens the bug form with the version filled in.
- Desktop: the tray menu has a **Help** submenu with **What's new in X.Y.Z** and **Report a bug**.
- Desktop: the app checks for updates at start and once a day, downloads a new version in the background and shows **Restart to update to X.Y.Z** in the tray menu. Nothing installs until you pick it.
- Desktop: the update dialog has a **Release notes** button.
- Extension: after an update that adds features, the release notes open once in a new tab.
- Each release lists `SHA256SUMS.txt`, and the Windows installer carries build provenance you can check with `gh attestation verify`.

### Changed

- Desktop: the tray menu follows a fixed order, with separators around the update and settings items; **Quit** is now **Quit Boost Focus Timer**, and the tray tooltip shows the version.
- Desktop: while an update check runs, the tray item reads **Checking for updates…** and cannot be clicked again.
- The code is now under the MIT license. The coffee-cup animation frames stay third-party artwork and are not covered by it.

## [0.1.0] - 2026-11-30

### Added

- First release under the new version numbering: focus timer with breaks and pixel-art animations, to-dos, habits, goals, focus summary, Boost feed, keyboard shortcuts and sound themes, as a Windows desktop app and a browser extension. All data stays on your device.

[Unreleased]: https://github.com/ttncode/boost-focus-timer/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/ttncode/boost-focus-timer/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/ttncode/boost-focus-timer/releases/tag/v0.1.0
