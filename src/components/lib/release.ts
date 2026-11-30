const REPOSITORY = "https://github.com/ttncode/boost-focus-timer";

export const APP_VERSION = process.env.NEXT_PUBLIC_APP_VERSION ?? "";

export function releaseNotesUrl(version: string): string {
  return `${REPOSITORY}/releases/tag/v${version}`;
}

/** Query keys match the field ids in `.github/ISSUE_TEMPLATE/bug_report.yml`. */
export function bugReportUrl(version: string, os: string): string {
  const query = new URLSearchParams({ template: "bug_report.yml", version, os });
  return `${REPOSITORY}/issues/new?${query}`;
}
