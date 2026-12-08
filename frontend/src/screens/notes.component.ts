import { Component, computed, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { NotesStore } from "@/lib/notes-store";
import { UI_KIT } from "@/lib/ui";

const template = `
<div
  class="min-h-full w-full"
  [style.background-color]="brand.backgroundColor"
  [style.color]="brand.primaryColor"
  [style.font-family]="brand.fontBody"
>
  <div class="mx-auto w-full max-w-[640px] px-5 py-5">
    <header class="flex flex-wrap items-end justify-between gap-2">
      <div>
        <h1 class="text-[20px] font-semibold leading-tight" [style.font-family]="brand.fontHeading">
          Notes
        </h1>
      </div>
      <button
        uiButton
        type="button"
        data-testid="new-note-btn"
        [attr.aria-expanded]="composerOpen()"
        (click)="toggleComposer()"
      >
        @if (composerOpen()) {
          <ui-icon name="X" class="h-4 w-4" aria-hidden="true"></ui-icon>
          <span>Close</span>
        } @else {
          <ui-icon name="Plus" class="h-4 w-4" aria-hidden="true"></ui-icon>
          <span>New note</span>
        }
      </button>
    </header>

    @if (composerOpen()) {
      <section class="mt-5 rounded-[12px] border p-5" data-testid="composer" (keydown.escape)="closeComposer()">
        <h2 class="text-[16px] font-semibold">Write a note</h2>
        <p class="mt-1 text-[12px]" [style.color]="brand.neutralColor">
          Plain text only. No formatting, images or attachments.
        </p>

        <div class="mt-2">
          <label uiLabel for="note-text">Note text</label>
          <textarea
            uiTextarea
            id="note-text"
            data-testid="note-draft"
            rows="5"
            [ngModel]="draft()"
            (ngModelChange)="onDraftChange($event)"
            (paste)="onPaste($event)"
            class="mt-1 w-full"
          ></textarea>

          <div class="mt-2 flex items-center gap-2">
            <button uiButton type="button" data-testid="save-note-btn" (click)="saveNote()">Save note</button>
            <button uiButton variant="secondary" type="button" data-testid="close-composer-btn" (click)="closeComposer()">
              Close
            </button>
          </div>
        </div>

        @if (blankAttempt()) {
          <p class="mt-2 text-[12px]" data-testid="blank-note-message" [style.color]="brand.accentColor">
            Nothing to save yet. Type a line first, or close the note and come back to it.
          </p>
        }
      </section>
    }

    @if (savedId() && !composerOpen()) {
      <p class="mt-5 text-[14px]" data-testid="saved-message">Note saved. It is at the top of the list.</p>
    }

    <h2 class="sr-only">Your notes</h2>

    <div class="mt-5" data-testid="notes-list">
      @if (notes().length === 0) {
        <ui-empty
          data-testid="notes-empty"
          title="Nothing written down yet"
          description="Notes you write stay here while the app is open."
        >
          <button uiButton type="button" data-testid="write-first-note-btn" (click)="openComposer()">
            <ui-icon name="Plus" class="h-4 w-4" aria-hidden="true"></ui-icon>
            <span>Write your first note</span>
          </button>
        </ui-empty>
      } @else {
        <ul class="rounded-[12px] border">
          @for (item of notes(); track item.id) {
            <li [attr.data-testid]="'note-item-' + item.id">
              <button type="button" class="flex w-full items-start gap-2.5 px-5 py-2.5 text-left" (click)="openNote(item.id)">
                <span class="min-w-0 flex-1">
                  <span class="block text-[16px] font-medium">{{ titleOf(item.text) }}</span>
                </span>
              </button>
            </li>
          }
        </ul>
      }
    </div>
  </div>
</div>
`;

@Component({
  selector: "app-notes-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  private readonly store = inject(NotesStore);

  notes = computed(() => this.store.notes());

  draft = signal("");
  composerOpen = signal(false);
  blankAttempt = signal(false);
  savedId = signal<string | null>(null);

  titleOf(text: string): string {
    const firstLine = text.split("\n").find((l) => l.trim().length > 0);
    return firstLine ? firstLine.trim() : "Untitled note";
  }

  toggleComposer(): void {
    if (this.composerOpen()) {
      this.closeComposer();
    } else {
      this.openComposer();
    }
  }

  openComposer(): void {
    this.composerOpen.set(true);
    this.blankAttempt.set(false);
  }

  closeComposer(): void {
    this.composerOpen.set(false);
    this.blankAttempt.set(false);
  }

  onDraftChange(value: string): void {
    this.draft.set(value);
  }

  // AC-003: only plain text is retained, even if the clipboard carries HTML or an image.
  onPaste(event: ClipboardEvent): void {
    const text = event.clipboardData?.getData("text/plain");
    if (text === undefined) return;
    event.preventDefault();
    const target = event.target as HTMLTextAreaElement;
    const start = target.selectionStart ?? this.draft().length;
    const end = target.selectionEnd ?? this.draft().length;
    const current = this.draft();
    const next = current.slice(0, start) + text + current.slice(end);
    this.draft.set(next);
  }

  saveNote(): void {
    const note = this.store.addNote(this.draft());
    if (!note) {
      // AC-002: declines to save an empty note, and keeps the draft in place.
      this.blankAttempt.set(true);
      return;
    }
    this.savedId.set(note.id);
    this.blankAttempt.set(false);
    this.composerOpen.set(false);
    this.draft.set("");
  }

  openNote(id: string): void {
    this.store.select(id);
    this.navigate("note-detail");
  }
}
