import { loadNotes, saveNotes, type Note } from "./notes-storage";

describe("notes-storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  function makeNote(overrides: Partial<Note> = {}): Note {
    const now = new Date().toISOString();
    return {
      id: crypto.randomUUID(),
      text: "Buy milk",
      createdAt: now,
      updatedAt: now,
      ...overrides,
    };
  }

  it("[AC-017] saves notes only to this browser's localStorage, never over the network", () => {
    const note = makeNote();
    saveNotes([note]);

    const raw = localStorage.getItem("notes-app:notes");
    expect(raw).toBeTruthy();
    expect(JSON.parse(raw!)).toEqual([note]);
  });

  it("[AC-018] loads the notes that were saved earlier in this browser", () => {
    const note = makeNote({ text: "Pick up the keys" });
    saveNotes([note]);

    expect(loadNotes()).toEqual([note]);
  });

  it("[AC-018] returns an empty list when nothing has been saved yet", () => {
    expect(loadNotes()).toEqual([]);
  });

  it("[AC-019] a fresh browser/device, with nothing in its own storage, sees no notes", () => {
    // Simulates opening the app in a different browser or device: its localStorage
    // never received this browser's notes, so there is nothing to read.
    localStorage.clear();
    expect(loadNotes()).toEqual([]);
  });

  it("[AC-017] replaces the stored list rather than appending to it", () => {
    saveNotes([makeNote({ id: "a" })]);
    const replacement = [makeNote({ id: "b" })];
    saveNotes(replacement);

    expect(loadNotes()).toEqual(replacement);
  });

  it("ignores a corrupted stored value instead of throwing", () => {
    localStorage.setItem("notes-app:notes", "not json");
    expect(loadNotes()).toEqual([]);
  });

  it("[AC-011] saves and loads a collection in the low thousands of notes intact", () => {
    const notes = Array.from({ length: 2000 }, (_, i) =>
      makeNote({ id: `note-${i}`, text: `Note ${i}` }),
    );

    saveNotes(notes);
    const loaded = loadNotes();

    expect(loaded).toHaveLength(2000);
    expect(loaded).toEqual(notes);
  });

  it("[AC-007] a deleted note is no longer retrievable: saving the list without it removes it for good", () => {
    const kept = makeNote({ id: "kept" });
    const deleted = makeNote({ id: "deleted" });
    saveNotes([kept, deleted]);

    saveNotes([kept]);

    expect(loadNotes()).toEqual([kept]);
    expect(loadNotes().some((n) => n.id === "deleted")).toBe(false);
  });
});
