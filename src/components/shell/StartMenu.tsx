"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { notificationStatus, requestNotificationPermission, type NotificationStatus } from "../focus/notifications";
import { Bell, ChevronDown, CircleUser, Expand, Keyboard, Menu, Settings, Tag, Volume2 } from "../icons";
import { hotkeyHint } from "../focus/GoalForm";
import { useHotkey, useHotkeyLabel, useHotkeys } from "../hotkeys/HotkeysProvider";
import type { Tab } from "../types";
import { desktopNotificationsOn, isDesktopApp, isPopupView, openFullPage, setDesktopNotificationsOn } from "../lib/extension";
import { BackupItems } from "./BackupItems";
import { ReleaseInfo } from "./ReleaseInfo";
import { SoundsPanel } from "./SoundsPanel";
import { MOBILE_NAV_OFFSET, MOBILE_QUERY, useMediaQuery } from "./use-media-query";
import { useDialog } from "../dialogs/DialogProvider";
import { STORAGE_WRITE_FAILED_EVENT } from "../lib/local-db";

const SUB_ITEM =
  "w-full px-4 py-2 text-left text-xs text-gray-400 hover:bg-gray-800 hover:text-gray-200 transition-colors flex items-center gap-2";
const TOP_ITEM = "w-full px-4 py-3 text-left text-sm text-gray-300 hover:bg-gray-800 transition-colors flex items-center gap-3";

const SETTINGS: readonly { label: string; Icon: ComponentType<{ className?: string }>; target: Tab }[] = [
  { label: "About Me", Icon: CircleUser, target: "aboutme" },
  { label: "Tags", Icon: Tag, target: "tags" },
];

const NOTIFICATION_LABELS: Readonly<Record<Exclude<NotificationStatus, "unsupported">, string>> = {
  granted: "Notifications: On",
  default: "Turn on notifications",
  denied: "Notifications: Blocked",
  off: "Notifications: Off",
};

const DESKTOP_NOTIFICATIONS_ON_HELP =
  "Notifications are on: you'll get one when a focus session or break ends. Windows can still silence them under Settings > System > Notifications, and the app can't detect that.";
const DESKTOP_NOTIFICATIONS_OFF_HELP = "Notifications are off. Sessions and breaks will end without one.";

const NOTIFICATION_HELP: Readonly<Record<"granted" | "denied", string>> = {
  granted:
    "Notifications are on: you'll get one when a focus session or break ends. To turn them off, block notifications for this site in your browser's site settings (the icon left of the address bar).",
  denied:
    "Notifications are blocked for this site. Allow them in your browser's site settings (the icon left of the address bar), then reload.",
};

async function toggleDesktopNotifications(dialog: ReturnType<typeof useDialog>): Promise<NotificationStatus> {
  const turnOn = !desktopNotificationsOn();
  setDesktopNotificationsOn(turnOn);
  await dialog.alert(turnOn ? DESKTOP_NOTIFICATIONS_ON_HELP : DESKTOP_NOTIFICATIONS_OFF_HELP, { title: "Notifications" });
  return notificationStatus();
}

/** Toggles on desktop. Elsewhere asks for permission while undecided, otherwise explains how to change it. Resolves to the resulting status. */
async function actOnNotifications(dialog: ReturnType<typeof useDialog>): Promise<NotificationStatus> {
  const status = notificationStatus();
  if (status === "unsupported") return status;
  if (status === "off" || isDesktopApp()) return toggleDesktopNotifications(dialog);
  if (status === "default") return requestNotificationPermission();
  await dialog.alert(NOTIFICATION_HELP[status], { title: "Notifications" });
  return status;
}

/** Shows the browser's notification permission; asks again when the first-open prompt was dismissed. */
function NotificationsItem() {
  const dialog = useDialog();
  const [status, setStatus] = useState<NotificationStatus>(notificationStatus);
  const combo = useHotkeyLabel("app.notifications");
  if (status === "unsupported") return null;

  const act = async () => setStatus(await actOnNotifications(dialog));

  return (
    <button onClick={() => void act()} title={hotkeyHint("Notifications", combo)} className={SUB_ITEM}>
      <Bell className="w-4 h-4" />
      <span>{NOTIFICATION_LABELS[status]}</span>
    </button>
  );
}

export function StartMenu({ onNavigate }: { onNavigate(tab: Tab): void }) {
  const dialog = useDialog();
  const [isOpen, setIsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(true);
  const [isSoundsOpen, setIsSoundsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const isMobile = useMediaQuery(MOBILE_QUERY);
  // In the 400x600 popup a floating bottom-left button would cover the timer controls,
  // so the menu moves into the top bar and opens downward.
  const [isPopup] = useState(isPopupView);
  useHotkey("nav.menu", () => setIsOpen((open) => !open));
  const menuCombo = useHotkeyLabel("nav.menu");
  const fullPageCombo = useHotkeyLabel("app.fullPage");
  // The desktop app has one compact window and no full page to open.
  const canOpenFullPage = isPopup && !isDesktopApp();
  useHotkey("app.fullPage", () => void openFullPage(), canOpenFullPage);
  useHotkey("app.sounds", () => {
    setIsSoundsOpen(true);
    setIsOpen(false);
  });
  const soundsCombo = useHotkeyLabel("app.sounds");
  const { openPanel: openShortcuts } = useHotkeys();
  const shortcutsCombo = useHotkeyLabel("app.shortcuts");
  const [notificationsSupported] = useState(() => notificationStatus() !== "unsupported");
  // Closing the menu keeps its Notifications item from showing a status the hotkey just changed.
  useHotkey("app.notifications", () => {
    setIsOpen(false);
    void actOnNotifications(dialog);
  }, notificationsSupported);

  useEffect(() => {
    if (isOpen) panelRef.current?.querySelector("button")?.focus();
  }, [isOpen]);

  useEffect(() => {
    let isWarningOpen = false;
    const warn = async () => {
      if (isWarningOpen) return;
      isWarningOpen = true;
      await dialog.alert("Your last change couldn't be saved because storage is full. Export your data from the menu, then free up space by deleting posts or old items.", { title: "Storage full" });
      isWarningOpen = false;
    };
    window.addEventListener(STORAGE_WRITE_FAILED_EVENT, warn);
    return () => window.removeEventListener(STORAGE_WRITE_FAILED_EVENT, warn);
  }, [dialog]);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, [isOpen]);

  const go = (target: Tab) => {
    onNavigate(target);
    setIsOpen(false);
  };

  const offset = isMobile ? ` + ${MOBILE_NAV_OFFSET}` : "";
  const position = isPopup
    ? { top: "max(env(safe-area-inset-top), 1rem)", right: "1rem" }
    : { bottom: `calc(1rem${offset} + env(safe-area-inset-bottom, 0px))`, left: "1rem" };

  return (
    <div className="fixed z-40" style={position} ref={menuRef}>
      {isOpen ? (
        <div
          className={`absolute w-64 bg-gray-900 border border-gray-700 rounded-lg shadow-2xl max-h-[70vh] overflow-hidden ${
            isPopup ? "top-full right-0 mt-2" : "bottom-full left-0 mb-2"
          }`}
        >
          <div
            ref={panelRef}
            className="py-2 max-h-[70vh] overflow-y-auto force-scrollbar"
            onKeyDown={(event) => {
              if (event.key !== "Escape") return;
              setIsOpen(false);
              toggleRef.current?.focus();
            }}
          >
            {canOpenFullPage ? (
              <button onClick={() => void openFullPage()} className={TOP_ITEM}>
                <Expand className="w-5 h-5" />
                <span className="flex-1">Open full page</span>
                {fullPageCombo ? <span className="text-xs text-gray-500 font-mono">{fullPageCombo}</span> : null}
              </button>
            ) : null}
            <button onClick={() => setIsSettingsOpen(!isSettingsOpen)} className={`${TOP_ITEM} justify-between`}>
              <div className="flex items-center gap-3">
                <Settings className="w-5 h-5" />
                <span>Settings</span>
              </div>
              <ChevronDown className={`w-4 h-4 transition-transform ${isSettingsOpen ? "rotate-180" : ""}`} />
            </button>
            {isSettingsOpen ? (
              <div className="bg-gray-900 ml-4 border-l-2 border-gray-700">
                {SETTINGS.map(({ label, Icon, target }) => (
                  <button key={label} onClick={() => go(target)} className={SUB_ITEM}>
                    <Icon className="w-4 h-4" />
                    <span>{label}</span>
                  </button>
                ))}
                <button
                  onClick={() => {
                    setIsSoundsOpen(true);
                    setIsOpen(false);
                  }}
                  title={hotkeyHint("Sounds", soundsCombo)}
                  className={SUB_ITEM}
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Sounds</span>
                </button>
                <button
                  onClick={() => {
                    openShortcuts();
                    setIsOpen(false);
                  }}
                  title={hotkeyHint("Keyboard Shortcuts", shortcutsCombo)}
                  className={SUB_ITEM}
                >
                  <Keyboard className="w-4 h-4" />
                  <span>Keyboard Shortcuts</span>
                </button>
                <NotificationsItem />
                <BackupItems className={SUB_ITEM} />
              </div>
            ) : null}
            <ReleaseInfo />
          </div>
        </div>
      ) : null}
      <button
        ref={toggleRef}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Menu"
        title={menuCombo ? `Menu (${menuCombo})` : "Menu"}
        aria-expanded={isOpen}
        className={
          isPopup
            ? "flex items-center text-gray-400 hover:text-white transition-colors"
            : "bg-gray-800 hover:bg-gray-700 text-white p-3 rounded-lg border border-gray-700 shadow-lg transition-all flex items-center gap-2"
        }
      >
        <Menu className={isPopup ? "w-4 h-4" : "w-5 h-5"} />
      </button>
      {isSoundsOpen ? <SoundsPanel onClose={() => setIsSoundsOpen(false)} /> : null}
    </div>
  );
}
