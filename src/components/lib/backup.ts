/*
 * All app data lives in localStorage, so a backup is a copy of its entries. Only the record of a
 * running countdown stays out: it describes this moment on this device.
 */

const BACKUP_APP = "boost-focus-timer";
const BACKUP_VERSION = 1;
const TABLE_KEY_PREFIX = "bft:db:";
const DEVICE_ONLY_KEYS: ReadonlySet<string> = new Set(["bft:runningTimer", "bft:heartbeat"]);

type Entries = Readonly<Record<string, string>>;

function backedUpKeys(storage: Storage): string[] {
  return Array.from({ length: storage.length }, (_, index) => storage.key(index) ?? "").filter((key) => key && !DEVICE_ONLY_KEYS.has(key));
}

function readEntries(storage: Storage): Entries {
  return Object.fromEntries(backedUpKeys(storage).map((key) => [key, storage.getItem(key) ?? ""]));
}

function replaceEntries(storage: Storage, entries: Entries): void {
  backedUpKeys(storage).forEach((key) => storage.removeItem(key));
  Object.entries(entries).forEach(([key, value]) => storage.setItem(key, value));
}

export function backupFileName(date: Date): string {
  return `boost-focus-timer-backup-${date.toLocaleDateString("en-CA")}.json`;
}

export function createBackup(storage: Storage, date: Date): string {
  return JSON.stringify({ app: BACKUP_APP, version: BACKUP_VERSION, exportedAt: date.toISOString(), data: readEntries(storage) });
}

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

// A table that is not a list of rows with ids would leave its page loading forever after import.
const isTable = (value: unknown): boolean => Array.isArray(value) && value.every((row) => isRecord(row) && typeof row.id === "string");

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

/** Returns the backed-up entries, or null when the text is not a backup this version can read. */
export function parseBackup(text: string): Entries | null {
  const backup = parseJson(text);
  if (!isRecord(backup) || backup.app !== BACKUP_APP || backup.version !== BACKUP_VERSION || !isRecord(backup.data)) return null;
  const entries = Object.entries(backup.data);
  if (!entries.every(([, value]) => typeof value === "string")) return null;
  const tables = entries.filter(([key]) => key.startsWith(TABLE_KEY_PREFIX)).map(([, value]) => parseJson(value as string));
  return tables.every(isTable) ? (backup.data as Entries) : null;
}

/** Replaces all backed-up entries. On failure, usually full storage, puts the old ones back and rethrows. */
export function restoreBackup(storage: Storage, entries: Entries): void {
  const previous = readEntries(storage);
  try {
    replaceEntries(storage, entries);
  } catch (error) {
    replaceEntries(storage, previous);
    throw error;
  }
}
