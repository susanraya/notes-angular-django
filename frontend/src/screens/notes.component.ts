import { Component, computed, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { NotesStore, previewOf } from "@/lib/notes-store";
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

    @if (notes().length > 0) {
      <div class="mt-5">
        <label uiLabel for="notes-search">Search notes</label>
        <input
          uiInput
          id="notes-search"
          type="search"
          data-testid="notes-search-input"
          placeholder="Search notes"
          [ngModel]="searchTerm()"
          (ngModelChange)="onSearchChange($event)"
          class="mt-1 w-full"
        />
      </div>
    }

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
      } @else if (filteredNotes().length === 0) {
        <ui-empty
          data-testid="notes-no-results"
          title="No notes match your search"
          description="Try a different word, or clear the search to see every note."
        >
        </ui-empty>
      } @else {
        <ul class="rounded-[12px] border">
          @for (item of filteredNotes(); track item.id) {
            <li [attr.data-testid]="'note-item-' + item.id" class="flex items-center gap-2 px-5 py-2.5">
              <button type="button" class="flex min-w-0 flex-1 items-start gap-2.5 text-left" (click)="openNote(item.id)">
                <span class="min-w-0 flex-1">
                  <span class="block text-[16px] font-medium">{{ titleOf(item.text) }}</span>
                  <span
                    class="block truncate text-[13px]"
                    [style.color]="brand.neutralColor"
                    [attr.data-testid]="'note-preview-' + item.id"
                  >
                    {{ previewOf(item.text) }}
                  </span>
                  <span
                    class="block text-[11px]"
                    [style.color]="brand.neutralColor"
                    [attr.data-testid]="'note-updated-' + item.id"
                  >
                    Last edited {{ lastEditedLabel(item.updatedAt) }}
                  </span>
                </span>
              </button>

              @if (pendingDeleteId() === item.id) {
                <div class="flex shrink-0 items-center gap-2" [attr.data-testid]="'delete-confirm-' + item.id">
                  <span class="text-[12px]" [style.color]="brand.neutralColor">Delete this note? This cannot be undone.</span>
                  <button
                    uiButton
                    variant="danger"
                    size="sm"
                    type="button"
                    [attr.data-testid]="'confirm-delete-btn-' + item.id"
                    (click)="confirmDelete(item.id)"
                  >
                    Delete
                  </button>
                  <button
                    uiButton
                    variant="ghost"
                    size="sm"
                    type="button"
                    [attr.data-testid]="'cancel-delete-btn-' + item.id"
                    (click)="cancelDelete()"
                  >
                    Cancel
                  </button>
                </div>
              } @else {
                <button
                  uiButton
                  variant="ghost"
                  size="sm"
                  type="button"
                  class="shrink-0 gap-2"
                  [attr.data-testid]="'delete-note-btn-' + item.id"
                  (click)="requestDelete(item.id)"
                >
                  <ui-icon name="Trash" class="h-4 w-4" aria-hidden="true"></ui-icon>
                  Delete
                </button>
              }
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
  searchTerm = computed(() => this.store.searchTerm());
  filteredNotes = computed(() => this.store.filteredNotes());

  draft = signal("");
  composerOpen = signal(false);
  blankAttempt = signal(false);
  savedId = signal<string | null>(null);
  pendingDeleteId = signal<string | null>(null);

  titleOf(text: string): string {
    const firstLine = text.split("\n").find((l) => l.trim().length > 0);
    return firstLine ? firstLine.trim() : "Untitled note";
  }

  // AC-012/AC-013: a truncated preview of the note's text, for the list entry only;
  // the note's stored text is untouched and shown in full when the note is opened.
  previewOf(text: string): string {
    return previewOf(text);
  }

  // AC-012: the note's last-edited time, shown next to its preview in the list.
  lastEditedLabel(updatedAt: string): string {
    return new Date(updatedAt).toLocaleString();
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

  // AC-014/AC-016: filters the list by text match, and restores the full list once cleared.
  onSearchChange(value: string): void {
    this.store.setSearchTerm(value);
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

  // AC-008: delete is a two-step action, so a note is not lost by one accidental click.
  requestDelete(id: string): void {
    this.pendingDeleteId.set(id);
  }

  cancelDelete(): void {
    this.pendingDeleteId.set(null);
  }

  // AC-007: once confirmed, the note is removed from storage and the list, with no backup.
  confirmDelete(id: string): void {
    this.store.deleteNote(id);
    this.pendingDeleteId.set(null);
  }
}
