import { Injectable, computed, signal } from "@angular/core";

import { loadNotes, saveNotes, type Note } from "@/lib/notes-storage";

export type { Note };

/** AC-013: the preview area's character budget before a note's text is truncated. */
export const NOTE_PREVIEW_LIMIT = 140;

/**
 * AC-012/AC-013: a single-line, whitespace-collapsed preview of a note's text, cut
 * short with an ellipsis once it is longer than the preview area. The full text is
 * never altered in storage: it is still available in full by opening the note.
 */
export function previewOf(text: string, limit: number = NOTE_PREVIEW_LIMIT): string {
  const normalized = text.trim().replace(/\s+/g, " ");
  if (!normalized) return "";
  if (normalized.length <= limit) return normalized;
  return `${normalized.slice(0, limit).trimEnd()}…`;
}

/**
 * AC-014: whether a note's text matches a search term, case-insensitively. A blank
 * term matches every note, so callers can use it unconditionally.
 */
export function matchesSearch(text: string, term: string): boolean {
  const normalized = term.trim().toLowerCase();
  if (!normalized) return true;
  return text.toLowerCase().includes(normalized);
}

/**
 * Holds every note for the lifetime of the app, and persists them through
 * notes-storage.ts: this browser's localStorage on this device, with no server
 * involved (US-008, AC-017, AC-018, AC-019). Shared between the Notes list and the
 * Note editor so a note saved on one screen shows up on the other.
 */
@Injectable({ providedIn: "root" })
export class NotesStore {
  private readonly notesSignal = signal<Note[]>(loadNotes());
  readonly selectedId = signal<string | null>(null);

  readonly notes = computed(() =>
    [...this.notesSignal()].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
  );

  /** AC-014/AC-015/AC-016: the current text typed into the search box, if any. */
  readonly searchTerm = signal("");

  /**
   * AC-014: the notes list filtered by the search term, keeping the
   * most-recently-edited-first order; AC-016: the full list when the term is cleared.
   */
  readonly filteredNotes = computed(() =>
    this.notes().filter((n) => matchesSearch(n.text, this.searchTerm())),
  );

  setSearchTerm(term: string): void {
    this.searchTerm.set(term);
  }

  private persist(notes: Note[]): void {
    this.notesSignal.set(notes);
    saveNotes(notes);
  }

  getNote(id: string): Note | undefined {
    return this.notesSignal().find((n) => n.id === id);
  }

  /**
   * AC-001/AC-002: adds a note only when it has text; returns the created note, or
   * null when the text is blank so the caller can keep the draft and not lose it.
   */
  addNote(text: string): Note | null {
    const trimmed = text.trim();
    if (!trimmed) return null;
    const now = new Date().toISOString();
    const note: Note = { id: crypto.randomUUID(), text, createdAt: now, updatedAt: now };
    this.persist([note, ...this.notesSignal()]);
    return note;
  }

  /** Returns false, and leaves the note untouched, when the new text is blank. */
  updateNote(id: string, text: string): boolean {
    if (!text.trim()) return false;
    const now = new Date().toISOString();
    this.persist(this.notesSignal().map((n) => (n.id === id ? { ...n, text, updatedAt: now } : n)));
    return true;
  }

  deleteNote(id: string): void {
    this.persist(this.notesSignal().filter((n) => n.id !== id));
  }

  select(id: string): void {
    this.selectedId.set(id);
  }
}
