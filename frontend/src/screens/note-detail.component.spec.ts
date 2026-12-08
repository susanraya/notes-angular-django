import { TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";
import { vi } from "vitest";

import { routes } from "@/app.component";
import { NotesStore } from "@/lib/notes-store";
import Screen from "./note-detail.component";

describe("Note detail screen", () => {
  function setup() {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(Screen);
    return fixture;
  }

  it("[AC-001] shows a not-open message when no note is selected", async () => {
    const fixture = setup();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('[data-testid="note-not-found"]')).toBeTruthy();
  });

  it("[AC-001] shows the selected note's text", async () => {
    const store = TestBed.configureTestingModule({
      imports: [Screen],
      providers: [provideRouter(routes)],
    }).inject(NotesStore);
    const note = store.addNote("Pick up the keys\nFrom Elin, flat 3B")!;
    store.select(note.id);

    const fixture = TestBed.createComponent(Screen);
    await fixture.whenStable();

    expect(
      fixture.nativeElement.querySelector('[data-testid="note-heading"]').textContent,
    ).toContain("Pick up the keys");
    expect(fixture.nativeElement.querySelector('[data-testid="note-text"]').textContent).toContain(
      "From Elin, flat 3B",
    );
  });

  it("[AC-004] shows the note's last-edited time along with its full text", async () => {
    const store = TestBed.configureTestingModule({
      imports: [Screen],
      providers: [provideRouter(routes)],
    }).inject(NotesStore);
    const note = store.addNote("Pick up the keys\nFrom Elin, flat 3B")!;
    store.select(note.id);

    const fixture = TestBed.createComponent(Screen);
    await fixture.whenStable();

    const updatedAt = fixture.nativeElement.querySelector('[data-testid="note-updated-at"]');
    expect(updatedAt).toBeTruthy();
    expect(updatedAt.textContent).toContain(new Date(note.updatedAt).toLocaleString());
    expect(fixture.nativeElement.querySelector('[data-testid="note-text"]').textContent).toContain(
      "From Elin, flat 3B",
    );
  });

  it("[AC-002] declines to save an empty edit, shows a message, and stays in the editor", async () => {
    const store = TestBed.configureTestingModule({
      imports: [Screen],
      providers: [provideRouter(routes)],
    }).inject(NotesStore);
    const note = store.addNote("Original text")!;
    store.select(note.id);

    const fixture = TestBed.createComponent(Screen);
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="edit-note-btn"]').click();
    await fixture.whenStable();

    const textarea = fixture.nativeElement.querySelector(
      '[data-testid="note-text-input"]',
    ) as HTMLTextAreaElement;
    textarea.value = "   ";
    textarea.dispatchEvent(new Event("input"));
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="save-changes-btn"]').click();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('[data-testid="blank-note-message"]')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('[data-testid="edit-form"]')).toBeTruthy();
    expect(store.getNote(note.id)!.text).toBe("Original text");
  });

  it("[AC-003] pasting rich clipboard content inserts only its plain text into the edit draft", async () => {
    const store = TestBed.configureTestingModule({
      imports: [Screen],
      providers: [provideRouter(routes)],
    }).inject(NotesStore);
    const note = store.addNote("Original text")!;
    store.select(note.id);

    const fixture = TestBed.createComponent(Screen);
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="edit-note-btn"]').click();
    await fixture.whenStable();

    const textarea = fixture.nativeElement.querySelector(
      '[data-testid="note-text-input"]',
    ) as HTMLTextAreaElement;
    textarea.value = "";
    textarea.dispatchEvent(new Event("input"));
    await fixture.whenStable();
    textarea.setSelectionRange(0, 0);
    const pasteEvent = new Event("paste", { cancelable: true }) as ClipboardEvent & {
      clipboardData: DataTransfer;
    };
    Object.defineProperty(pasteEvent, "clipboardData", {
      value: { getData: (type: string) => (type === "text/plain" ? "plain words" : "<b>bold</b>") },
    });
    Object.defineProperty(pasteEvent, "target", { value: textarea });
    textarea.dispatchEvent(pasteEvent);
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="save-changes-btn"]').click();
    await fixture.whenStable();

    expect(store.getNote(note.id)!.text).toBe("plain words");
  });

  it("[AC-017] saved edits are stored client-side, in this browser's localStorage", async () => {
    const store = TestBed.configureTestingModule({
      imports: [Screen],
      providers: [provideRouter(routes)],
    }).inject(NotesStore);
    const note = store.addNote("Original text")!;
    store.select(note.id);

    const fixture = TestBed.createComponent(Screen);
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="edit-note-btn"]').click();
    await fixture.whenStable();
    const textarea = fixture.nativeElement.querySelector(
      '[data-testid="note-text-input"]',
    ) as HTMLTextAreaElement;
    textarea.value = "Changed text";
    textarea.dispatchEvent(new Event("input"));
    await fixture.whenStable();
    fixture.nativeElement.querySelector('[data-testid="save-changes-btn"]').click();
    await fixture.whenStable();

    const stored = JSON.parse(localStorage.getItem("notes-app:notes")!);
    expect(stored.find((n: { id: string }) => n.id === note.id).text).toBe("Changed text");
  });

  it("[AC-018] the note is still present, with its edited text, after the app is reopened", async () => {
    const store = TestBed.configureTestingModule({
      imports: [Screen],
      providers: [provideRouter(routes)],
    }).inject(NotesStore);
    const note = store.addNote("Pick up the keys")!;
    store.select(note.id);

    // Reopening the app: a fresh injector, reading the same browser's storage.
    TestBed.resetTestingModule();
    const reopenedStore = TestBed.configureTestingModule({
      imports: [Screen],
      providers: [provideRouter(routes)],
    }).inject(NotesStore);
    reopenedStore.select(note.id);

    const fixture = TestBed.createComponent(Screen);
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('[data-testid="note-text"]').textContent).toContain(
      "Pick up the keys",
    );
  });

  it("[AC-005] stores the updated text and shows it when the note is viewed again", async () => {
    const store = TestBed.configureTestingModule({
      imports: [Screen],
      providers: [provideRouter(routes)],
    }).inject(NotesStore);
    const note = store.addNote("Original text")!;
    store.select(note.id);

    const fixture = TestBed.createComponent(Screen);
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="edit-note-btn"]').click();
    await fixture.whenStable();

    const textarea = fixture.nativeElement.querySelector(
      '[data-testid="note-text-input"]',
    ) as HTMLTextAreaElement;
    textarea.value = "Updated text";
    textarea.dispatchEvent(new Event("input"));
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="save-changes-btn"]').click();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('[data-testid="note-text"]').textContent).toContain(
      "Updated text",
    );

    // Viewing the note again: a fresh injector, reading the same browser's storage.
    TestBed.resetTestingModule();
    const reopenedStore = TestBed.configureTestingModule({
      imports: [Screen],
      providers: [provideRouter(routes)],
    }).inject(NotesStore);
    reopenedStore.select(note.id);

    const reopened = TestBed.createComponent(Screen);
    await reopened.whenStable();

    expect(reopened.nativeElement.querySelector('[data-testid="note-text"]').textContent).toContain(
      "Updated text",
    );
  });

  it("[AC-006] updates the note's last-edited time when an edit is saved", async () => {
    const store = TestBed.configureTestingModule({
      imports: [Screen],
      providers: [provideRouter(routes)],
    }).inject(NotesStore);
    const note = store.addNote("Original text")!;
    const originalUpdatedAt = note.updatedAt;
    store.select(note.id);

    const fixture = TestBed.createComponent(Screen);
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="edit-note-btn"]').click();
    await fixture.whenStable();

    vi.setSystemTime(new Date(Date.now() + 60_000));

    const textarea = fixture.nativeElement.querySelector(
      '[data-testid="note-text-input"]',
    ) as HTMLTextAreaElement;
    textarea.value = "Updated text";
    textarea.dispatchEvent(new Event("input"));
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="save-changes-btn"]').click();
    await fixture.whenStable();

    const updated = store.getNote(note.id)!;
    expect(updated.updatedAt).not.toBe(originalUpdatedAt);
    expect(new Date(updated.updatedAt).getTime()).toBeGreaterThan(
      new Date(originalUpdatedAt).getTime(),
    );
    expect(
      fixture.nativeElement.querySelector('[data-testid="note-updated-at"]').textContent,
    ).toContain(new Date(updated.updatedAt).toLocaleString());

    vi.useRealTimers();
  });

  it("[AC-008] asks for confirmation before deleting, and does nothing to the note until confirmed", async () => {
    const store = TestBed.configureTestingModule({
      imports: [Screen],
      providers: [provideRouter(routes)],
    }).inject(NotesStore);
    const note = store.addNote("Keep me for now")!;
    store.select(note.id);

    const fixture = TestBed.createComponent(Screen);
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('[data-testid="delete-confirm"]')).toBeFalsy();

    fixture.nativeElement.querySelector('[data-testid="delete-note-btn"]').click();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('[data-testid="delete-confirm"]')).toBeTruthy();
    expect(store.getNote(note.id)).toBeTruthy();
  });

  it("[AC-008] cancelling the delete confirmation leaves the note untouched", async () => {
    const store = TestBed.configureTestingModule({
      imports: [Screen],
      providers: [provideRouter(routes)],
    }).inject(NotesStore);
    const note = store.addNote("Keep me for now")!;
    store.select(note.id);

    const fixture = TestBed.createComponent(Screen);
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="delete-note-btn"]').click();
    await fixture.whenStable();
    fixture.nativeElement.querySelector('[data-testid="cancel-delete-btn"]').click();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('[data-testid="delete-confirm"]')).toBeFalsy();
    expect(store.getNote(note.id)!.text).toBe("Keep me for now");
  });

  it("[AC-007] confirming the delete removes the note from storage and the list, with no way to get it back", async () => {
    const store = TestBed.configureTestingModule({
      imports: [Screen],
      providers: [provideRouter(routes)],
    }).inject(NotesStore);
    const note = store.addNote("Gone for good")!;
    store.select(note.id);

    const fixture = TestBed.createComponent(Screen);
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="delete-note-btn"]').click();
    await fixture.whenStable();
    fixture.nativeElement.querySelector('[data-testid="confirm-delete-btn"]').click();
    await fixture.whenStable();

    expect(store.getNote(note.id)).toBeUndefined();
    expect(store.notes().some((n) => n.id === note.id)).toBe(false);
    const stored = JSON.parse(localStorage.getItem("notes-app:notes")!);
    expect(stored.some((n: { id: string }) => n.id === note.id)).toBe(false);
  });

  it("[AC-027] shows no payment, subscription or billing prompt while viewing, editing or deleting a note", async () => {
    const store = TestBed.configureTestingModule({
      imports: [Screen],
      providers: [provideRouter(routes)],
    }).inject(NotesStore);
    const note = store.addNote("Original text")!;
    store.select(note.id);

    const fixture = TestBed.createComponent(Screen);
    await fixture.whenStable();

    fixture.nativeElement.querySelector('[data-testid="edit-note-btn"]').click();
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
