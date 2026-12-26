# Changelog

All notable changes to Boost Focus Timer are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-12-26

### Fixed

- Focus time is no longer over-counted: a session that finishes while the computer sleeps ends at its planned time, the wait before **Extend** is not counted, and a reload records the gap as a pause.
- Reloading during an extended session no longer loses the session, a reset session no longer comes back after a reload, and an interrupted break is no longer restored as a focus session.
- Starting a to-do while a session is paused asks before replacing it.
- When a change cannot be saved because storage is full, the screen now puts it back instead of showing it as saved.
- A to-do moved between the main list and the backlog stays there, and lands on the row you dropped it on.
- Import refuses backup files whose tables are damaged instead of leaving a page loading forever.
- Changes made in one window (popup and full page, or two tabs) now show in the other.
- Focus summary: past weeks in **You vs. You** no longer include later weeks and no longer depend on how far the list is scrolled; day totals leave out breaks; editing or deleting a session updates the charts; a session with several tags counts once in the tag totals; **Focus Time by Tag** no longer loads forever without tags. The **7 Days** cards are now labelled **This week**, which is what they count.
- Dialogs: Enter on **Cancel** cancels, Tab stays inside the dialog, and shortcuts no longer act behind it. A held shortcut fires once.
- Edit, archive and delete buttons on goals and habits show on touch screens.
- Deleting a session, goal or Boost post also deletes its pauses, comments or likes. Deleting a post asks first.
- Extension: the popup opens at its default place when its saved position is off-screen.
- Desktop: the app opens its window again after it installs an update. Before, an app that had started with Windows came back hidden in the tray.

### Changed

- A release is built only from a tag on `main` whose CI run passed, and the version script refuses a version lower than the latest tag.
- Updated dependencies with known vulnerabilities.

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

[Unreleased]: https://github.com/ttncode/boost-focus-timer/compare/v0.2.1...HEAD
[0.2.1]: https://github.com/ttncode/boost-focus-timer/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/ttncode/boost-focus-timer/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/ttncode/boost-focus-timer/releases/tag/v0.1.0
