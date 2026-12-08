// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<div class="min-h-screen w-full" [style.background-color]="brand.backgroundColor" [style.color]="brand.primaryColor" [style.font-family]="brand.fontBody">
  <style>
    @keyframes nimRise { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
    .nim-rise { animation: nimRise 200ms cubic-bezier(0.4, 0, 0.2, 1); }
    .nim-fast { animation: nimRise 150ms cubic-bezier(0.4, 0, 0.2, 1); }
    .nim-tap { transition: opacity 100ms cubic-bezier(0.4, 0, 0.2, 1), background-color 150ms cubic-bezier(0.4, 0, 0.2, 1); }
    @media (prefers-reduced-motion: reduce) { .nim-rise, .nim-fast { animation: none; } .nim-tap { transition: none; } }
  </style>

  <div class="mx-auto w-full max-w-[640px] px-5 py-8">

    <button uiButton variant="ghost" size="sm" class="-ml-2 gap-2 nim-tap" (click)="navigate('notes')">
      <ui-icon name="ArrowLeft" class="h-4 w-4" aria-hidden="true"></ui-icon>
      All notes
    </button>

    <header class="mt-5">
      <h1 class="text-[20px] font-semibold leading-[1.4]">{{ heading() }}</h1>
      <p class="mt-1 text-[14px]" [style.color]="brand.neutralColor" style="font-variant-numeric: tabular-nums;">
        Last edited {{ lastEdited() }}
      </p>
      <p class="mt-1 text-[12px]" [style.color]="brand.neutralColor" style="font-variant-numeric: tabular-nums;">
        Created {{ createdLabel }}
      </p>
      <p class="mt-2 inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-[12px]"
         [style.border-color]="hairline" [style.color]="brand.neutralColor">
        <ui-icon name="Check" class="h-4 w-4" aria-hidden="true"></ui-icon>
        Kept in this browser only
      </p>
    </header>

    @switch (status()) {
      @case ('loading') {
        <div class="mt-5 rounded-[12px] border p-5" [style.border-color]="hairline" aria-live="polite">
          <p class="sr-only">Opening the note from this browser.</p>
          <div class="h-4 w-2/3 animate-pulse rounded-full" [style.background-color]="hairline"></div>
          <div class="mt-4 h-4 w-full animate-pulse rounded-full" [style.background-color]="hairline"></div>
          <div class="mt-2.5 h-4 w-11/12 animate-pulse rounded-full" [style.background-color]="hairline"></div>
          <div class="mt-2.5 h-4 w-4/5 animate-pulse rounded-full" [style.background-color]="hairline"></div>
          <div class="mt-5 h-4 w-1/3 animate-pulse rounded-full" [style.background-color]="hairline"></div>
        </div>
      }

      @case ('error') {
        <section class="mt-5 rounded-[12px] border p-5 nim-rise" [style.border-color]="brand.accentColor" aria-live="assertive">
          <h2 class="flex items-center gap-2 text-[18px] font-semibold">
            <ui-icon name="AlertCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>
            This browser blocked the note
          </h2>
          <p class="mt-2.5 text-[14px] leading-[1.6]" [style.color]="brand.neutralColor">
            Local storage is switched off for this site, which usually means a private window. The text is still on this
            device, it just can't be read until storage is allowed again.
          </p>
          <div class="mt-5 flex flex-wrap gap-2">
            <button uiButton class="nim-tap" [style.background-color]="brand.primaryColor" [style.color]="brand.backgroundColor" (click)="reload()">
              Try opening it again
            </button>
            <button uiButton variant="ghost" class="nim-tap" (click)="navigate('notes')">Back to all notes</button>
          </div>
        </section>
      }

      @default {
        @if (deleted()) {
          <section class="mt-5 rounded-[12px] border p-5 nim-rise" [style.border-color]="hairline" aria-live="polite">
            <h2 class="flex items-center gap-2 text-[18px] font-semibold">
              <ui-icon name="CheckCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>
              Note deleted
            </h2>
            <p class="mt-2.5 text-[14px] leading-[1.6]" [style.color]="brand.neutralColor">
              "{{ heading() }}" is gone from this browser. There is no backup on this device, so it can't be brought back.
            </p>
            <button uiButton class="mt-5 nim-tap" [style.background-color]="brand.primaryColor" [style.color]="brand.backgroundColor" (click)="navigate('notes')">
              Back to all notes
            </button>
          </section>
        } @else {

          @if (saved()) {
            <p class="mt-5 flex items-center gap-2 rounded-[12px] border px-5 py-2.5 text-[14px] nim-fast"
               [style.border-color]="brand.accentColor" role="status">
              <ui-icon name="CheckCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>
              Saved to this browser
            </p>
          }

          @if (mode() === 'read') {
            <article class="mt-5 rounded-[12px] border nim-fast" [style.border-color]="hairline" [style.border-left-color]="brand.accentColor">
              <div class="px-5 py-5">
                @if (text().trim().length) {
                  <h2 class="sr-only">Note text</h2>
                  <p class="whitespace-pre-wrap text-[16px] leading-[1.6]">{{ text() }}</p>
                } @else {
                  <ui-empty title="This note has no text yet"
                            description="It was saved empty. Add a line and it stays in this browser on this device.">
                    <button uiButton class="nim-tap" [style.background-color]="brand.primaryColor" [style.color]="brand.backgroundColor" (click)="startEdit()">
                      Add text
                    </button>
                  </ui-empty>
                }
              </div>
              <hr uiSeparator [style.border-color]="hairline" />
              <p class="px-5 py-2.5 text-[12px]" [style.color]="brand.neutralColor" style="font-variant-numeric: tabular-nums;">
                {{ text().length }} characters, plain text
              </p>
            </article>

            <div class="mt-5 flex flex-wrap items-center gap-2">
              <button uiButton class="gap-2 nim-tap" [style.background-color]="brand.primaryColor" [style.color]="brand.backgroundColor" (click)="startEdit()">
                <ui-icon name="Edit" class="h-4 w-4" aria-hidden="true"></ui-icon>
                Edit this note
              </button>
              <button uiButton variant="ghost" class="gap-2 nim-tap" (click)="reload()">
                <ui-icon name="Clock" class="h-4 w-4" aria-hidden="true"></ui-icon>
                Reload from this browser
              </button>
              @if (!confirming()) {
                <button uiButton variant="ghost" class="gap-2 nim-tap" (click)="askDelete()">
                  <ui-icon name="Trash" class="h-4 w-4" aria-hidden="true"></ui-icon>
                  Delete
                </button>
              }
            </div>

            @if (confirming()) {
              <section class="mt-5 rounded-[12px] border p-5 nim-rise" [style.border-color]="brand.accentColor"
                       (keydown.escape)="cancelDelete()">
                <h2 class="text-[18px] font-semibold">Delete this note?</h2>
                <p class="mt-2.5 text-[14px] leading-[1.6]" [style.color]="brand.neutralColor">
                  It is only stored in this browser, and the app keeps no backup, export or copy. Deleting it ends it here.
                </p>
                <div class="mt-5 flex flex-wrap gap-2">
                  <button uiButton variant="destructive" class="gap-2 nim-tap" (click)="confirmDelete()">
                    <ui-icon name="Trash" class="h-4 w-4" aria-hidden="true"></ui-icon>
                    Yes, delete the note
                  </button>
                  <button uiButton variant="secondary" class="nim-tap" (click)="cancelDelete()">Keep it</button>
                </div>
              </section>
            }
          } @else {
            <form class="mt-5 nim-fast" (ngSubmit)="save()">
              <label uiLabel for="note-text" class="text-[14px] font-medium">Note text</label>
              <p class="mt-1 text-[12px]" [style.color]="brand.neutralColor">
                Plain text only. Bold, images and attachments are not kept.
              </p>
              <textarea uiTextarea id="note-text" name="noteText" rows="14"
                        class="mt-2 w-full text-[16px] leading-[1.6]"
                        [style.border-color]="hairline"
                        [(ngModel)]="draft"
                        (keydown.control.enter)="save()"></textarea>
              <p class="mt-2 text-[12px]" [style.color]="brand.neutralColor" style="font-variant-numeric: tabular-nums;">
                @if (draft().trim().length === 0) {
                  Saving now keeps this note, with no text in it.
                } @else {
                  {{ draft().length }} characters. Ctrl and Enter saves.
                }
              </p>

              <div class="mt-5 flex flex-wrap items-center gap-2">
                <button uiButton type="submit" class="gap-2 nim-tap" [disabled]="saving()"
                        [style.background-color]="brand.primaryColor" [style.color]="brand.backgroundColor"
                        [style.opacity]="saving() ? '0.6' : '1'">
                  @if (saving()) {
                    <span class="h-2 w-2 animate-pulse rounded-full" [style.background-color]="brand.backgroundColor" aria-hidden="true"></span>
                    Saving
                  } @else {
                    <ui-icon name="Check" class="h-4 w-4" aria-hidden="true"></ui-icon>
                    Save changes
                  }
                </button>
                <button uiButton type="button" variant="ghost" class="nim-tap" [disabled]="saving()" (click)="cancelEdit()">
                  Discard changes
                </button>
                @if (dirty() && !saving()) {
                  <span class="text-[12px]" [style.color]="brand.neutralColor">Unsaved edits</span>
                }
              </div>
            </form>
          }
        }
      }
    }

    <footer class="mt-8 border-t pt-5" [style.border-color]="hairline">
      <p class="text-[12px] leading-[1.6]" [style.color]="brand.neutralColor">
        notes angular django keeps every note in this browser, on this device. No account, no sync, no backup. Clearing
        your browser data clears the notes with it.
      </p>
    </footer>
  </div>
</div>
`;

@Component({
  selector: "app-note-detail-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  hairline = 'rgba(0,0,0,0.12)';
  createdLabel = '2 December 2026 at 18:07';
  months = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  status = signal('loading');
  attempt = signal(0);
  mode = signal('read');
  saving = signal(false);
  saved = signal(false);
  confirming = signal(false);
  deleted = signal(false);
  lastEdited = signal('8 December 2026 at 09:42');

  text = signal(
    'Flat viewing, 24 Elder Road\n\n' +
    'Second viewing Thursday at 6pm with Priya from Hale and Moss.\n\n' +
    'Good: south-facing living room, boiler replaced March 2025, proper storage cupboard off the hall.\n' +
    'Less good: the back bedroom window does not shut, and there is a damp patch under the kitchen sink.\n\n' +
    'Ask about:\n' +
    '- Service charge for 2027 and what it actually covers\n' +
    '- Years left on the lease, and who holds the freehold\n' +
    '- Bike storage in the courtyard\n\n' +
    'Offer ceiling 312,000. Walk away above that.'
  );
  draft = signal('');

  heading = computed(() => {
    const first = this.text().split('\n').map((l) => l.trim()).find((l) => l.length > 0);
    if (!first) return 'Note with no text';
    return first.length > 56 ? first.slice(0, 56) + '...' : first;
  });

  dirty = computed(() => this.draft() !== this.text());

  boot = this.load();

  load() {
    this.status.set('loading');
    const next = this.attempt() + 1;
    this.attempt.set(next);
    setTimeout(() => this.status.set(next % 2 === 0 ? 'error' : 'ready'), 420);
  }

  reload() {
    this.confirming.set(false);
    this.saved.set(false);
    this.load();
  }

  startEdit() {
    this.draft.set(this.text());
    this.confirming.set(false);
    this.saved.set(false);
    this.mode.set('edit');
  }

  cancelEdit() {
    this.draft.set(this.text());
    this.mode.set('read');
  }

  stamp() {
    const d = new Date();
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return d.getDate() + ' ' + this.months[d.getMonth()] + ' ' + d.getFullYear() + ' at ' + hh + ':' + mm;
  }

  save() {
    if (this.saving()) return;
    this.saving.set(true);
    setTimeout(() => {
      this.text.set(this.draft());
      this.lastEdited.set(this.stamp());
      this.saving.set(false);
      this.mode.set('read');
      this.saved.set(true);
      setTimeout(() => this.saved.set(false), 2600);
    }, 500);
  }

  askDelete() { this.saved.set(false); this.confirming.set(true); }
  cancelDelete() { this.confirming.set(false); }
  confirmDelete() { this.confirming.set(false); this.deleted.set(true); }
}
