import { Injectable, computed, signal } from "@angular/core";

export interface Note {
  id: string;
  text: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Holds every note for the lifetime of the app (US-001 has no backend endpoints: notes
 * live only in memory, for this session). Shared between the Notes list and the Note
 * editor so a note saved on one screen shows up on the other.
 */
@Injectable({ providedIn: "root" })
export class NotesStore {
  private readonly notesSignal = signal<Note[]>([]);
  readonly selectedId = signal<string | null>(null);

  readonly notes = computed(() =>
    [...this.notesSignal()].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
  );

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
    this.notesSignal.set([note, ...this.notesSignal()]);
    return note;
  }

  /** Returns false, and leaves the note untouched, when the new text is blank. */
  updateNote(id: string, text: string): boolean {
    if (!text.trim()) return false;
    const now = new Date().toISOString();
    this.notesSignal.set(
      this.notesSignal().map((n) => (n.id === id ? { ...n, text, updatedAt: now } : n)),
    );
    return true;
  }

  deleteNote(id: string): void {
    this.notesSignal.set(this.notesSignal().filter((n) => n.id !== id));
  }

  select(id: string): void {
    this.selectedId.set(id);
  }
}
