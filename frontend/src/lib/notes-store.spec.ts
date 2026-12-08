import { TestBed } from "@angular/core/testing";
import { vi } from "vitest";

import { NOTE_PREVIEW_LIMIT, NotesStore, previewOf } from "./notes-store";

describe("NotesStore", () => {
  function setup(): NotesStore {
    TestBed.configureTestingModule({});
    return TestBed.inject(NotesStore);
  }

  it("[AC-005] stores the updated text so it is returned by getNote afterwards", () => {
    const store = setup();
    const note = store.addNote("Original text")!;

    const ok = store.updateNote(note.id, "Updated text");

    expect(ok).toBe(true);
    expect(store.getNote(note.id)!.text).toBe("Updated text");
  });

  it("[AC-006] bumps the note's last-edited time and moves it to the top of the most-recently-edited list", () => {
    const store = setup();
    const first = store.addNote("First note")!;
    vi.useFakeTimers();
    vi.setSystemTime(new Date(Date.now() + 60_000));
    const second = store.addNote("Second note")!;
    vi.setSystemTime(new Date(Date.now() + 60_000));

    // Freshly added, "Second note" is already the most recent.
    expect(store.notes()[0].id).toBe(second.id);

    // Editing the older, first note bumps it back to the top.
    const beforeUpdate = store.getNote(first.id)!.updatedAt;
    store.updateNote(first.id, "First note, edited");
    const afterUpdate = store.getNote(first.id)!.updatedAt;

    expect(afterUpdate).not.toBe(beforeUpdate);
    expect(new Date(afterUpdate).getTime()).toBeGreaterThan(new Date(beforeUpdate).getTime());
    expect(store.notes()[0].id).toBe(first.id);
    expect(store.notes()[0].text).toBe("First note, edited");

    vi.useRealTimers();
  });

  it("[AC-013] previewOf leaves short text untouched", () => {
    expect(previewOf("Short note")).toBe("Short note");
  });

  it("[AC-013] previewOf truncates text longer than the preview area and marks it with an ellipsis", () => {
    const longText = "B".repeat(NOTE_PREVIEW_LIMIT + 50);

    const preview = previewOf(longText);

    expect(preview.length).toBeLessThanOrEqual(NOTE_PREVIEW_LIMIT + 1);
    expect(preview.endsWith("…")).toBe(true);
  });

  it("declines to update, and leaves the note untouched, when the new text is blank", () => {
    const store = setup();
    const note = store.addNote("Original text")!;

    const ok = store.updateNote(note.id, "   ");

    expect(ok).toBe(false);
    expect(store.getNote(note.id)!.text).toBe("Original text");
  });
});
