import { TestBed } from "@angular/core/testing";
import { Router, provideRouter } from "@angular/router";

import { routes } from "@/app.component";
import { NotesStore } from "@/lib/notes-store";
import Screen from "./notes.component";

describe("Notes screen", () => {
  function setup() {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(Screen);
    return fixture;
  }

  it("[AC-001] shows the empty state when there are no notes yet", async () => {
    const fixture = setup();
    await fixture.whenStable();
    const empty = fixture.nativeElement.querySelector('[data-testid="notes-empty"]');
    expect(empty).toBeTruthy();
  });

  it("[AC-001] saves a plain-text note and it appears at the top of the notes list", async () => {
    const fixture = setup();
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="new-note-btn"]').click();
    await fixture.whenStable();

    const textarea = fixture.nativeElement.querySelector('[data-testid="note-draft"]');
    textarea.value = "Buy milk";
    textarea.dispatchEvent(new Event("input"));
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="save-note-btn"]').click();
    await fixture.whenStable();

    const list = fixture.nativeElement.querySelector('[data-testid="notes-list"]');
    expect(list.textContent).toContain("Buy milk");
    expect(fixture.nativeElement.querySelector('[data-testid="saved-message"]')).toBeTruthy();
  });

  it("[AC-002] declines to save an empty note, shows a message, and keeps the composer open", async () => {
    const fixture = setup();
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="new-note-btn"]').click();
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="save-note-btn"]').click();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('[data-testid="blank-note-message"]')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('[data-testid="composer"]')).toBeTruthy();
  });

  it("[AC-003] pasting rich clipboard content inserts only its plain text into the draft", async () => {
    const fixture = setup();
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="new-note-btn"]').click();
    await fixture.whenStable();

    const textarea = fixture.nativeElement.querySelector(
      '[data-testid="note-draft"]',
    ) as HTMLTextAreaElement;
    const pasteEvent = new Event("paste", { cancelable: true }) as ClipboardEvent & {
      clipboardData: DataTransfer;
    };
    Object.defineProperty(pasteEvent, "clipboardData", {
      value: { getData: (type: string) => (type === "text/plain" ? "plain words" : "<b>bold</b>") },
    });
    Object.defineProperty(pasteEvent, "target", { value: textarea });
    textarea.dispatchEvent(pasteEvent);
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="save-note-btn"]').click();
    await fixture.whenStable();

    const list = fixture.nativeElement.querySelector('[data-testid="notes-list"]');
    expect(list.textContent).toContain("plain words");
    expect(list.innerHTML).not.toContain("<b>");
  });

  it("[AC-001] opens a note and selects it in the shared store", async () => {
    const fixture = setup();
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="new-note-btn"]').click();
    await fixture.whenStable();
    const textarea = fixture.nativeElement.querySelector('[data-testid="note-draft"]');
    textarea.value = "Call the dentist";
    textarea.dispatchEvent(new Event("input"));
    await fixture.whenStable();
    fixture.nativeElement.querySelector('[data-testid="save-note-btn"]').click();
    await fixture.whenStable();

    const store = TestBed.inject(NotesStore);
    const [note] = store.notes();
    fixture.nativeElement.querySelector(`[data-testid="note-item-${note.id}"] button`).click();
    await fixture.whenStable();

    expect(store.selectedId()).toBe(note.id);
    expect(TestBed.inject(Router).url).toBe("/note-detail");
  });

  it("[AC-018] a saved note is still present after the app is reopened", async () => {
    const fixture = setup();
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="new-note-btn"]').click();
    await fixture.whenStable();
    const textarea = fixture.nativeElement.querySelector('[data-testid="note-draft"]');
    textarea.value = "Renew the passport";
    textarea.dispatchEvent(new Event("input"));
    await fixture.whenStable();
    fixture.nativeElement.querySelector('[data-testid="save-note-btn"]').click();
    await fixture.whenStable();

    // Reopening the app: a fresh injector, reading the same browser's storage.
    TestBed.resetTestingModule();
    const reopened = setup();
    await reopened.whenStable();

    const list = reopened.nativeElement.querySelector('[data-testid="notes-list"]');
    expect(list.textContent).toContain("Renew the passport");
  });

  it("[AC-019] a different browser/device, with nothing in its own storage, shows no notes", async () => {
    localStorage.setItem(
      "notes-app:notes",
      JSON.stringify([
        {
          id: crypto.randomUUID(),
          text: "Only on the other device",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ]),
    );
    // This device/browser has its own, empty storage: simulate that by clearing it,
    // which is what a different browser or device would see.
    localStorage.clear();

    const fixture = setup();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('[data-testid="notes-empty"]')).toBeTruthy();
  });

  it("[AC-022] offers no backup, export or import controls anywhere on the screen", async () => {
    const fixture = setup();
    await fixture.whenStable();

    const text = (fixture.nativeElement.textContent as string).toLowerCase();
    expect(text).not.toContain("backup");
    expect(text).not.toContain("export");
    expect(text).not.toContain("import");

    const html = (fixture.nativeElement.innerHTML as string).toLowerCase();
    expect(html).not.toContain("backup");
    expect(html).not.toContain("export");
    expect(html).not.toContain("import");
  });

  it("[AC-023] clearing the browser's storage loses a previously saved note with no way to recover it", async () => {
    const fixture = setup();
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="new-note-btn"]').click();
    await fixture.whenStable();
    const textarea = fixture.nativeElement.querySelector('[data-testid="note-draft"]');
    textarea.value = "Gone when cleared";
    textarea.dispatchEvent(new Event("input"));
    await fixture.whenStable();
    fixture.nativeElement.querySelector('[data-testid="save-note-btn"]').click();
    await fixture.whenStable();

    let list = fixture.nativeElement.querySelector('[data-testid="notes-list"]');
    expect(list.textContent).toContain("Gone when cleared");

    // Simulate clearing the browser's data: nothing recovers the note afterwards.
    localStorage.clear();

    TestBed.resetTestingModule();
    const reopened = setup();
    await reopened.whenStable();

    expect(reopened.nativeElement.querySelector('[data-testid="notes-empty"]')).toBeTruthy();
    list = reopened.nativeElement.querySelector('[data-testid="notes-list"]');
    expect(list.textContent).not.toContain("Gone when cleared");
  });

  it("[AC-008] asks for confirmation before deleting a note from the list", async () => {
    const fixture = setup();
    await fixture.whenStable();
    const store = TestBed.inject(NotesStore);
    const note = store.addNote("Delete me")!;
    await fixture.whenStable();

    expect(
      fixture.nativeElement.querySelector(`[data-testid="delete-confirm-${note.id}"]`),
    ).toBeFalsy();

    fixture.nativeElement.querySelector(`[data-testid="delete-note-btn-${note.id}"]`).click();
    await fixture.whenStable();

    expect(
      fixture.nativeElement.querySelector(`[data-testid="delete-confirm-${note.id}"]`),
    ).toBeTruthy();
    expect(store.getNote(note.id)).toBeTruthy();
  });

  it("[AC-008] cancelling the delete confirmation keeps the note in the list", async () => {
    const fixture = setup();
    await fixture.whenStable();
    const store = TestBed.inject(NotesStore);
    const note = store.addNote("Keep me")!;
    await fixture.whenStable();

    fixture.nativeElement.querySelector(`[data-testid="delete-note-btn-${note.id}"]`).click();
    await fixture.whenStable();
    fixture.nativeElement.querySelector(`[data-testid="cancel-delete-btn-${note.id}"]`).click();
    await fixture.whenStable();

    expect(
      fixture.nativeElement.querySelector(`[data-testid="delete-confirm-${note.id}"]`),
    ).toBeFalsy();
    const list = fixture.nativeElement.querySelector('[data-testid="notes-list"]');
    expect(list.textContent).toContain("Keep me");
  });

  it("[AC-007] confirming the delete removes the note from the list and storage, with no way to get it back", async () => {
    const fixture = setup();
    await fixture.whenStable();
    const store = TestBed.inject(NotesStore);
    const note = store.addNote("Gone for good")!;
    await fixture.whenStable();

    fixture.nativeElement.querySelector(`[data-testid="delete-note-btn-${note.id}"]`).click();
    await fixture.whenStable();
    fixture.nativeElement.querySelector(`[data-testid="confirm-delete-btn-${note.id}"]`).click();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector(`[data-testid="note-item-${note.id}"]`)).toBeFalsy();
    expect(store.getNote(note.id)).toBeUndefined();
    const stored = JSON.parse(localStorage.getItem("notes-app:notes")!);
    expect(stored.some((n: { id: string }) => n.id === note.id)).toBe(false);
  });

  it("[AC-009] shows notes ordered most-recently-edited first", async () => {
    const fixture = setup();
    await fixture.whenStable();
    const store = TestBed.inject(NotesStore);

    const wait = () => new Promise((resolve) => setTimeout(resolve, 5));

    const oldest = store.addNote("Oldest note")!;
    await wait();
    store.updateNote(oldest.id, "Oldest note, still oldest");
    await wait();
    const middle = store.addNote("Middle note")!;
    await wait();
    const newest = store.addNote("Newest note")!;
    await fixture.whenStable();

    const items = Array.from(
      fixture.nativeElement.querySelectorAll('[data-testid="notes-list"] li'),
    ) as HTMLElement[];
    const ids = items.map((li) => li.getAttribute("data-testid"));

    expect(ids).toEqual([
      `note-item-${newest.id}`,
      `note-item-${middle.id}`,
      `note-item-${oldest.id}`,
    ]);
  });

  it("[AC-010] shows an empty state inviting me to create my first note when there are no saved notes", async () => {
    const fixture = setup();
    await fixture.whenStable();

    const empty = fixture.nativeElement.querySelector('[data-testid="notes-empty"]');
    expect(empty).toBeTruthy();

    const invite = fixture.nativeElement.querySelector('[data-testid="write-first-note-btn"]');
    expect(invite).toBeTruthy();
    expect(empty.textContent).toContain("Nothing written down yet");

    invite.click();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('[data-testid="composer"]')).toBeTruthy();
  });

  it("[AC-011] loads and renders a collection in the low thousands of notes, most-recently-edited first", async () => {
    const store = (() => {
      TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter(routes)] });
      return TestBed.inject(NotesStore);
    })();

    const count = 1500;
    for (let i = 0; i < count; i++) {
      store.addNote(`Note number ${i}`);
    }

    const fixture = TestBed.createComponent(Screen);
    await fixture.whenStable();

    expect(store.notes()).toHaveLength(count);
    const list = fixture.nativeElement.querySelector('[data-testid="notes-list"]');
    expect(list.querySelectorAll("li").length).toBe(count);
    // Most recently added note (highest index) sorts first.
    expect(store.notes()[0].text).toBe(`Note number ${count - 1}`);
    expect(list.querySelector("li").textContent).toContain(`Note number ${count - 1}`);
  });

  it("[AC-012] shows a text preview and the last-edited time for a note entry", async () => {
    const fixture = setup();
    await fixture.whenStable();
    const store = TestBed.inject(NotesStore);
    const note = store.addNote("Pick up the dry cleaning")!;
    await fixture.whenStable();

    const preview = fixture.nativeElement.querySelector(`[data-testid="note-preview-${note.id}"]`);
    const updated = fixture.nativeElement.querySelector(`[data-testid="note-updated-${note.id}"]`);

    expect(preview.textContent).toContain("Pick up the dry cleaning");
    expect(updated.textContent).toContain("Last edited");
    expect(updated.textContent).toContain(new Date(note.updatedAt).toLocaleString());
  });

  it("[AC-013] truncates a preview longer than the preview area, while keeping the full text available by opening the note", async () => {
    const fixture = setup();
    await fixture.whenStable();
    const store = TestBed.inject(NotesStore);
    const longText = "A".repeat(200);
    const note = store.addNote(longText)!;
    await fixture.whenStable();

    const preview = fixture.nativeElement.querySelector(`[data-testid="note-preview-${note.id}"]`);
    expect((preview.textContent as string).trim().length).toBeLessThan(longText.length);
    expect(preview.textContent).toContain("…");

    // The note's stored text, which the note is opened to read, is untouched.
    expect(store.getNote(note.id)!.text).toBe(longText);
  });

  it("[AC-013] does not truncate a preview that fits within the preview area", async () => {
    const fixture = setup();
    await fixture.whenStable();
    const store = TestBed.inject(NotesStore);
    const note = store.addNote("Short note")!;
    await fixture.whenStable();

    const preview = fixture.nativeElement.querySelector(`[data-testid="note-preview-${note.id}"]`);
    expect(preview.textContent.trim()).toBe("Short note");
    expect(preview.textContent).not.toContain("…");
  });

  it("[AC-014] filters the notes list by text match, keeping most-recently-edited-first order", async () => {
    const fixture = setup();
    await fixture.whenStable();
    const store = TestBed.inject(NotesStore);

    const wait = () => new Promise((resolve) => setTimeout(resolve, 5));
    const bread = store.addNote("Buy bread")!;
    await wait();
    const milk = store.addNote("Buy milk")!;
    await wait();
    store.addNote("Call the dentist")!;
    await fixture.whenStable();

    const search = fixture.nativeElement.querySelector('[data-testid="notes-search-input"]');
    search.value = "buy";
    search.dispatchEvent(new Event("input"));
    await fixture.whenStable();

    const items = Array.from(
      fixture.nativeElement.querySelectorAll('[data-testid="notes-list"] li'),
    ) as HTMLElement[];
    const ids = items.map((li) => li.getAttribute("data-testid"));

    expect(ids).toEqual([`note-item-${milk.id}`, `note-item-${bread.id}`]);
  });

  it("[AC-015] shows a clear no-results state when no note text matches the search term", async () => {
    const fixture = setup();
    await fixture.whenStable();
    const store = TestBed.inject(NotesStore);
    store.addNote("Buy bread")!;
    await fixture.whenStable();

    const search = fixture.nativeElement.querySelector('[data-testid="notes-search-input"]');
    search.value = "nothing matches this";
    search.dispatchEvent(new Event("input"));
    await fixture.whenStable();

    const noResults = fixture.nativeElement.querySelector('[data-testid="notes-no-results"]');
    expect(noResults).toBeTruthy();
    expect(noResults.textContent).toContain("No notes match your search");
    expect(fixture.nativeElement.querySelector('[data-testid="notes-list"] li')).toBeFalsy();
  });

  it("[AC-016] clearing the search term shows the full notes list again", async () => {
    const fixture = setup();
    await fixture.whenStable();
    const store = TestBed.inject(NotesStore);
    store.addNote("Buy bread")!;
    store.addNote("Call the dentist")!;
    await fixture.whenStable();

    const search = fixture.nativeElement.querySelector('[data-testid="notes-search-input"]');
    search.value = "bread";
    search.dispatchEvent(new Event("input"));
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelectorAll('[data-testid="notes-list"] li').length).toBe(1);

    search.value = "";
    search.dispatchEvent(new Event("input"));
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelectorAll('[data-testid="notes-list"] li').length).toBe(2);
    expect(fixture.nativeElement.querySelector('[data-testid="notes-no-results"]')).toBeFalsy();
  });

  it("[AC-027] shows no payment, subscription or billing prompt while creating, viewing or searching notes", async () => {
    const fixture = setup();
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="new-note-btn"]').click();
    await fixture.whenStable();
    const textarea = fixture.nativeElement.querySelector('[data-testid="note-draft"]');
    textarea.value = "A free note";
    textarea.dispatchEvent(new Event("input"));
    await fixture.whenStable();
    fixture.nativeElement.querySelector('[data-testid="save-note-btn"]').click();
    await fixture.whenStable();

    const html = (fixture.nativeElement.innerHTML as string).toLowerCase();
    for (const term of [
      "payment",
      "subscription",
      "billing",
      "upgrade",
      "pay now",
      "credit card",
      "pricing",
    ]) {
      expect(html).not.toContain(term);
    }
  });
});
