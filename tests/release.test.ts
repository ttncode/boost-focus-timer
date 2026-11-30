import assert from "node:assert/strict";
import { test } from "node:test";
import { bugReportUrl, releaseNotesUrl } from "../src/components/lib/release.ts";

test("release notes link to the version's tag", () => {
  assert.equal(releaseNotesUrl("0.2.0"), "https://github.com/ttncode/boost-focus-timer/releases/tag/v0.2.0");
});

test("bug report fills in the version and OS", () => {
  const url = new URL(bugReportUrl("0.2.0", "Win32"));
  assert.equal(url.pathname, "/ttncode/boost-focus-timer/issues/new");
  assert.equal(url.searchParams.get("template"), "bug_report.yml");
  assert.equal(url.searchParams.get("version"), "0.2.0");
  assert.equal(url.searchParams.get("os"), "Win32");
});
