/**
 * US-008: client-side-only storage for notes.
 *
 * Every note lives in this browser's localStorage, on this device, and nowhere else.
 * There is no network call in this file (AC-017, NFR-001): notes saved here never
 * reach a server, and a different browser or device reads a different localStorage,
 * so they never see these notes (AC-019).
 */

export interface Note {
  id: string;
  text: string;
  createdAt: string;
  updatedAt: string;
}

const STORAGE_KEY = "notes-app:notes";

function isNote(value: unknown): value is Note {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate["id"] === "string" &&
    typeof candidate["text"] === "string" &&
    typeof candidate["createdAt"] === "string" &&
    typeof candidate["updatedAt"] === "string"
  );
}

/** Reads every note previously saved in this browser on this device (AC-018). */
export function loadNotes(): Note[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isNote);
  } catch {
    // Storage unreadable (corrupt value, private browsing, disabled storage): start empty
    // rather than fail the app.
    return [];
  }
}

/** Replaces every note stored in this browser on this device (AC-017). */
export function saveNotes(notes: Note[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch {
    // Storage unavailable or full: the caller's in-memory state still works for the
    // rest of the session, it just will not persist across a reload.
  }
}
