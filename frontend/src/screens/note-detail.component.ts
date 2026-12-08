import { Component, computed, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { NotesStore } from "@/lib/notes-store";
import { UI_KIT } from "@/lib/ui";

const template = `
<div
  class="min-h-screen w-full"
  [style.background-color]="brand.backgroundColor"
  [style.color]="brand.primaryColor"
  [style.font-family]="brand.fontBody"
>
  <div class="mx-auto w-full max-w-[640px] px-5 py-8">
    <button uiButton variant="ghost" size="sm" data-testid="back-to-notes-btn" (click)="navigate('notes')">
      <ui-icon name="ArrowLeft" class="h-4 w-4" aria-hidden="true"></ui-icon>
      All notes
    </button>

    @if (!note()) {
      <section class="mt-5 rounded-[12px] border p-5" data-testid="note-not-found">
        <h2 class="text-[18px] font-semibold">This note is not open</h2>
        <p class="mt-2.5 text-[14px]" [style.color]="brand.neutralColor">
          Choose a note from the list to open it here.
        </p>
        <button uiButton class="mt-5" data-testid="note-not-found-back-btn" (click)="navigate('notes')">
          Back to all notes
        </button>
      </section>
    } @else {
      <header class="mt-5">
        <h1 class="text-[20px] font-semibold leading-[1.4]" data-testid="note-heading">{{ heading() }}</h1>
        <p class="mt-1 text-[12px]" data-testid="note-updated-at" [style.color]="brand.neutralColor">
          Last edited {{ lastEditedLabel() }}
        </p>
      </header>

      @if (saved()) {
        <p class="mt-5 text-[14px]" data-testid="saved-message" role="status">Saved</p>
      }

      @if (mode() === 'read') {
        <article class="mt-5 rounded-[12px] border">
          <div class="px-5 py-5">
            @if (note()!.text.trim().length) {
              <h2 class="sr-only">Note text</h2>
              <p class="whitespace-pre-wrap text-[16px] leading-[1.6]" data-testid="note-text">{{ note()!.text }}</p>
            } @else {
              <ui-empty
                data-testid="note-empty"
                title="This note has no text yet"
                description="It was saved empty. Add a line to it."
              >
                <button uiButton data-testid="add-text-btn" (click)="startEdit()">Add text</button>
              </ui-empty>
            }
          </div>
        </article>

        <div class="mt-5 flex flex-wrap items-center gap-2">
          <button uiButton class="gap-2" data-testid="edit-note-btn" (click)="startEdit()">
            <ui-icon name="Edit" class="h-4 w-4" aria-hidden="true"></ui-icon>
            Edit this note
          </button>
          @if (!deleteConfirming()) {
            <button uiButton variant="danger" class="gap-2" data-testid="delete-note-btn" (click)="requestDelete()">
              <ui-icon name="Trash" class="h-4 w-4" aria-hidden="true"></ui-icon>
              Delete this note
            </button>
          }
        </div>

        @if (deleteConfirming()) {
          <section class="mt-5 rounded-[12px] border p-5" data-testid="delete-confirm">
            <p class="text-[14px]">Delete this note? This cannot be undone.</p>
            <div class="mt-2.5 flex items-center gap-2">
              <button uiButton variant="danger" data-testid="confirm-delete-btn" (click)="confirmDelete()">
                Delete
              </button>
              <button uiButton variant="ghost" data-testid="cancel-delete-btn" (click)="cancelDelete()">
                Cancel
              </button>
            </div>
          </section>
        }
      } @else {
        <form class="mt-5" data-testid="edit-form" (ngSubmit)="save()">
          <label uiLabel for="note-text-input">Note text</label>
          <p class="mt-1 text-[12px]" [style.color]="brand.neutralColor">
            Plain text only. Bold, images and attachments are not kept.
          </p>
          <textarea
            uiTextarea
            id="note-text-input"
            data-testid="note-text-input"
            rows="14"
            class="mt-2 w-full"
            [ngModel]="draft()"
            (ngModelChange)="onDraftChange($event)"
            name="noteText"
            (paste)="onPaste($event)"
          ></textarea>

          @if (blankAttempt()) {
            <p class="mt-2 text-[12px]" data-testid="blank-note-message" [style.color]="brand.accentColor">
              Nothing to save yet. Type a line first, or discard your edit.
            </p>
          }

          <div class="mt-5 flex flex-wrap items-center gap-2">
            <button uiButton type="submit" data-testid="save-changes-btn">Save changes</button>
            <button uiButton type="button" variant="ghost" data-testid="discard-edit-btn" (click)="cancelEdit()">
              Discard changes
            </button>
          </div>
        </form>
      }
    }
  </div>
</div>
`;

@Component({
  selector: "app-note-detail-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  private readonly store = inject(NotesStore);

  mode = signal<"read" | "edit">("read");
  draft = signal("");
  saved = signal(false);
  blankAttempt = signal(false);
  deleteConfirming = signal(false);

  note = computed(() => {
    const id = this.store.selectedId();
    return id ? this.store.getNote(id) : undefined;
  });

  heading = computed(() => {
    const current = this.note();
    if (!current) return "";
    const firstLine = current.text.split("\n").find((l) => l.trim().length > 0);
    return firstLine ? firstLine.trim() : "Note with no text";
  });

  // AC-004: the note's last-edited time, shown next to its full text when it is opened.
  lastEditedLabel = computed(() => {
    const current = this.note();
    if (!current) return "";
    return new Date(current.updatedAt).toLocaleString();
  });

  startEdit(): void {
    const current = this.note();
    this.draft.set(current ? current.text : "");
    this.blankAttempt.set(false);
    this.mode.set("edit");
  }

  cancelEdit(): void {
    this.blankAttempt.set(false);
    this.mode.set("read");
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

  // AC-008: delete is a two-step action, so a note is not lost by one accidental click.
  requestDelete(): void {
    this.deleteConfirming.set(true);
  }

  cancelDelete(): void {
    this.deleteConfirming.set(false);
  }

  // AC-007: once confirmed, the note is removed from storage and the list, with no backup.
  confirmDelete(): void {
    const current = this.note();
    if (!current) return;
    this.store.deleteNote(current.id);
    this.deleteConfirming.set(false);
    this.navigate("notes");
  }

  save(): void {
    const current = this.note();
    if (!current) return;
    const ok = this.store.updateNote(current.id, this.draft());
    if (!ok) {
      // AC-002: declines to save an empty note, and keeps the editor open with the draft.
      this.blankAttempt.set(true);
      return;
    }
    this.blankAttempt.set(false);
    this.mode.set("read");
    this.saved.set(true);
    setTimeout(() => this.saved.set(false), 2600);
  }
}
