"use client";

import { openLinkOnDesktop } from "../lib/extension";
import { APP_VERSION, bugReportUrl, releaseNotesUrl } from "../lib/release";

const LINK = "hover:text-gray-300 hover:underline underline-offset-2";

function ExternalLink({ href, children }: { readonly href: string; readonly children: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" onClick={(event) => openLinkOnDesktop(event, href)} className={LINK}>
      {children}
    </a>
  );
}

export function ReleaseInfo() {
  if (!APP_VERSION) return null;

  return (
    <p className="mt-2 border-t border-gray-800 px-4 pt-2 text-xs text-gray-500">
      Boost Focus Timer {APP_VERSION} · <ExternalLink href={releaseNotesUrl(APP_VERSION)}>What&apos;s new</ExternalLink> ·{" "}
      <ExternalLink href={bugReportUrl(APP_VERSION, navigator.userAgent)}>Report a bug</ExternalLink>
    </p>
  );
}
