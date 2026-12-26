<div align="center">

<img src="public/icons/icon-128.png" alt="Boost Focus Timer icon: a pixel-art coffee cup" width="96" height="96">

# Boost Focus Timer

A calm, keyboard-friendly focus timer with to-dos, habits, goals and session history.
Runs as a Windows desktop app, a web app or a browser extension, and keeps every bit of data on your own device.

![Release](https://img.shields.io/github/v/release/ttncode/boost-focus-timer)
[![CI](https://github.com/ttncode/boost-focus-timer/actions/workflows/ci.yml/badge.svg)](https://github.com/ttncode/boost-focus-timer/actions/workflows/ci.yml)
![Node 24+](https://img.shields.io/badge/node-%E2%89%A524-339933?logo=node.js&logoColor=white)
![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=next.js)
![Data stays local](https://img.shields.io/badge/data-local%20only-374151)

<img src="docs/screenshots/focus-running.png" alt="A focus session in progress: a pixel-art coffee cup half full as the countdown runs, with Pause, Done and Reset buttons" width="820">

</div>

## What you get

- **Focus timer** with pause, resume, breaks, extend-on-complete and goal history (press <kbd>↑</kbd>/<kbd>↓</kbd> in the goal field).
- **Notifications** when a focus session or break runs out. The app asks for permission with Chrome's own prompt the first time you open it; **Menu → Settings → Notifications** shows the current state and asks again if you dismissed the prompt. If nothing appears, allow notifications for your browser in your system settings and turn off Do Not Disturb / Focus.
- **Sound themes**: Classic (default), Glass, Wood, Singing bowl, Soft, Aurora or Silent, each covering start, finish, break, back to work, pause, resume, the coffee refill and button taps. Preview and pick them in **Menu → Settings → Sounds**. All sounds are synthesized in the browser.
- **Pixel-art progress animations** — a coffee cup that fills, a battery that charges, a rocket that lifts off — plus an auto-shuffle option.
- **To-dos** with time estimates, notes, drag-and-drop ordering, a backlog and archive; start a focus session straight from a to-do.
- **Habits** with 7- and 30-day grids and notes per day.
- **Goals** with target dates, comments and archive.
- **Focus summary**: daily focus chart, metrics, week-over-week comparison, time by tag and an editable session log.
- **Boost**: a private feed of notes, links, images and videos to keep yourself motivated.
- **Configurable keyboard shortcuts** for every main action, with an in-app editor (<kbd>Ctrl</kbd>+<kbd>/</kbd>).
- **No account, no server, no tracking.** Everything is stored in `localStorage` on the device you use.

| Choose an animation | Plan the day | See your progress |
| --- | --- | --- |
| <img src="docs/screenshots/animations.png" alt="Animation picker with Coffee Cup, Battery and Rocket cards" width="270"> | <img src="docs/screenshots/todos.png" alt="To-do list with time estimates, totals and a backlog drop zone" width="270"> | <img src="docs/screenshots/focus-summary.png" alt="Focus summary with a daily focus bar chart and metric cards" width="270"> |

## Install

### Windows desktop app (recommended)

1. Download `Boost.Focus.Timer_<version>_x64-setup.exe` from [the latest release](https://github.com/ttncode/boost-focus-timer/releases/latest).
2. Run it. Windows may show *Windows protected your PC*, because the installer is not code-signed: click **More info → Run anyway**. It installs for your account only, so no admin rights are needed.
3. The app opens, adds an icon to the system tray and starts with Windows from then on.

Click the tray icon to bring it back. Closing the window (X) only hides it, so a running session and its notification carry on; to quit, right-click the tray icon → **Quit Boost Focus Timer**. Turn off **Start with Windows** in the same menu if you don't want it at sign-in.

The desktop app starts with empty data; it cannot read what the browser extension or web app stored. To move or back up your data, use **Menu → Settings → Export data** and **Import data**.

### Browser extension

The extension is the same app packaged for Chromium-based browsers (Chrome, Edge, Brave, Opera). It is not in any web store yet.

1. Download `boost-focus-timer-extension-<version>.zip` from [the latest release](https://github.com/ttncode/boost-focus-timer/releases/latest) and unzip it to a folder you keep. To build it yourself instead, run `npm run build:extension`, which writes `dist/extension/`.
2. Open `chrome://extensions` (or `edge://extensions`) and turn on **Developer mode**.
3. Click **Load unpacked** and select the unzipped folder.
4. Click the toolbar icon to open the timer in its own **popup window** (a compact layout of the same app) with a taskbar icon; it remembers its size and position. Use the ⤢ button in its top bar, or <kbd>Alt</kbd>+<kbd>Enter</kbd>, to open the **full page** in a tab; an existing tab is focused instead of opening a second one.
5. Optional: assign a global shortcut for **Open Boost Focus Timer** at `chrome://extensions/shortcuts`.

A session keeps running when the popup closes: reopening it continues the countdown, and the extension shows the "Focus session complete" / "Break is over" notification even while the popup is closed (the end chime only plays if the app is open). Popup and full page share the same data, which lives in the extension's own storage, separate from the web app's. Firefox is not supported yet.

Permissions: **notifications** and **alarms** announce a session's end while the popup is closed; **storage** keeps that notification's text until the alarm fires.

Every release lists `SHA256SUMS.txt`; check a download with `sha256sum -c SHA256SUMS.txt --ignore-missing`. The installer also carries build provenance: `gh attestation verify <file> -R ttncode/boost-focus-timer`.

## Update

- **Desktop app**: it checks for a new version at start and once a day. When one is ready, the tray menu shows **Restart to update to X.Y.Z**. To check now, right-click the tray icon → **Check for updates**; the app asks before installing and never installs while a session is running. If the check fails, the dialog names the reason; download the installer from [the latest release](https://github.com/ttncode/boost-focus-timer/releases/latest) and run it over the installed app, which keeps your data.
- **Extension**: download the new zip, unzip it over the same folder, then click **Reload** on the extension at `chrome://extensions`. Loading it from a different folder creates a new, empty extension, so export your data first if you do.

The version you run is shown at the bottom of the menu, with links to **What's new** and **Report a bug**; on desktop it is also the first item of the tray menu.

## Uninstall

- **Desktop app**: Windows **Settings → Apps → Installed apps → Boost Focus Timer → Uninstall**. Your data stays in `%LOCALAPPDATA%\com.ttncode.boostfocustimer` unless you tick **Delete the application data**; delete that folder to remove it by hand.
- **Extension**: **Remove** at `chrome://extensions`. This deletes its data, so export it first.
- **Web app**: clear the site data for the app's address in your browser.

## Support

- Bugs: [open a bug report](https://github.com/ttncode/boost-focus-timer/issues/new?template=bug_report.yml), or use **Report a bug** in the app, which fills in the version.
- Ideas: [request a feature](https://github.com/ttncode/boost-focus-timer/issues/new?template=feature_request.yml).
- Security issues: report them privately as described in [SECURITY.md](SECURITY.md).

## Quick start

Requirements: **Node.js 24 or newer** (see `.nvmrc`) and npm.

```bash
git clone https://github.com/ttncode/boost-focus-timer.git
cd boost-focus-timer
npm ci
npm run dev
```

Open <http://localhost:3000>. To serve an optimized build instead, run `npm run build && npm start`.

## Keyboard shortcuts

Press <kbd>Ctrl</kbd>+<kbd>/</kbd> to open the shortcut list. Click a key to change it, press the new combination, <kbd>Esc</kbd> to cancel or <kbd>Backspace</kbd> to remove it. **Reset All to Default** restores everything. Assigning a combination that is already in use moves it to the new action.

| Group | Action | Default |
| --- | --- | --- |
| Navigate | Focus · To-Dos · Habits · Goals · Boost | <kbd>Alt</kbd>+<kbd>1</kbd> … <kbd>Alt</kbd>+<kbd>5</kbd> |
| | Focus summary | <kbd>Alt</kbd>+<kbd>H</kbd> |
| | About Me · Tags | <kbd>Alt</kbd>+<kbd>P</kbd> · <kbd>Alt</kbd>+<kbd>T</kbd> |
| | Open / close menu | <kbd>Alt</kbd>+<kbd>M</kbd> |
| | Back (Tags page) | <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd> |
| Focus timer | Start / pause / resume | <kbd>Alt</kbd>+<kbd>S</kbd> |
| | Switch focus / break | <kbd>Alt</kbd>+<kbd>B</kbd> |
| | End or complete session | <kbd>Alt</kbd>+<kbd>X</kbd> |
| | Edit focus goal · Choose animation | <kbd>Alt</kbd>+<kbd>G</kbd> · <kbd>Alt</kbd>+<kbd>A</kbd> |
| | Add tag | <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd> |
| | Reset session · Extend finished session | <kbd>Alt</kbd>+<kbd>R</kbd> · <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> |
| | Edit minutes | <kbd>Alt</kbd>+<kbd>I</kbd> |
| | Auto-shuffle animations on/off · Next animation | <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd> · <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd> |
| Lists | New item on the current page | <kbd>Alt</kbd>+<kbd>N</kbd> |
| | Post to Boost · Attach media | <kbd>Ctrl</kbd>+<kbd>Enter</kbd> · <kbd>Alt</kbd>+<kbd>U</kbd> |
| | Public / private post | <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> |
| | Show / hide archived · Show / hide backlog | <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>H</kbd> · <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>K</kbd> |
| | Switch 7 / 30 days (Habits) | <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd> |
| | Previous · next period | <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>←</kbd> · <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>→</kbd> |
| | Next chart range (Focus summary) | <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> |
| App | Edit display name | <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd> |
| | Save page (About Me) | <kbd>Ctrl</kbd>+<kbd>S</kbd> |
| | Sounds · Notifications | <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> · <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>O</kbd> |
| | Show or hide the shortcut list | <kbd>Ctrl</kbd>+<kbd>/</kbd> |

Shortcuts without <kbd>Ctrl</kbd>, <kbd>Alt</kbd> or <kbd>Meta</kbd> are ignored while you type in a field. Hover a button to see its current shortcut. On Linux, Chrome reserves <kbd>Alt</kbd>+<kbd>1</kbd>…<kbd>8</kbd> for switching tabs; rebind those if they clash.

<div align="center">
<img src="docs/screenshots/shortcuts.png" alt="Keyboard Shortcuts panel listing grouped actions with editable key chips" width="620">
</div>

## Your data

All records — sessions, tags, to-dos, habits, goals, posts and settings — are kept in this browser's `localStorage`. Most keys start with `bft:`; a few settings, such as `lastFocusDuration` and `selectedAnimation`, have no prefix.

- Nothing is uploaded, and there is no sync between browsers or devices.
- Clearing site data for the app (or removing the extension) deletes everything.
- Images or videos attached to Boost posts are shown for the current session only; after a reload the post keeps its text.

## Development

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server on port 3000 |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no emit |
| `npm test` | Unit tests with Node's built-in test runner (`tests/`) |
| `npm run build` | Production build (standalone server output) |
| `npm run build:extension` | Static export packaged as a Manifest V3 extension |
| `npm run build:desktop` | Extension build, then the Windows installer with Tauri (needs Rust) |
| `npm run test:e2e` | End-to-end tests against the built desktop app (Windows only) |
| `npm run icons` | Regenerate the app and extension icons from the pixel grid in `scripts/generate-icons.mjs` |
| `npm run check` | Lint, typecheck, test and build — the first of CI's gates; CI also builds the extension and the desktop app and runs the end-to-end tests |

Project layout:

```text
src/app/               Next.js routes, root layout, icons and web manifest
src/components/        The app: shell, focus timer, pages, Boost feed, hotkeys
src/components/lib/    localStorage data layer (local-db) and session helpers
extension/             Extension service worker
desktop/               Tauri desktop app (Rust): tray, updater, end-of-session notification
scripts/               Icon generator, extension build and version scripts
tests/                 Unit tests
tests-e2e/             End-to-end tests for the desktop app
```

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, dnd-kit, Recharts and Tauri 2.

## Status

Personal project, used daily by its author. The coffee-cup animation frames in `public/animations/coffee-cup/` are third-party artwork kept for private, personal use only; do not redistribute them. Not affiliated with any company or product of a similar name. The code is under the [MIT license](LICENSE); that license does not cover the coffee-cup frames.
