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
});
