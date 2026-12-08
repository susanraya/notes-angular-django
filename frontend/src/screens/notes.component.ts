// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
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
        <p class="mt-1 text-[14px] tabular-nums" [style.color]="muted">
          {{ notes().length }} notes, most recently edited first.
        </p>
      </div>
      <button
        uiButton
        type="button"
        class="inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-[14px] font-medium transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
        [style.background-color]="brand.primaryColor"
        [style.color]="brand.backgroundColor"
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

    <div
      class="mt-5 flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px]"
      [style.border-color]="line"
      [style.color]="muted"
    >
      <ui-icon name="Check" class="h-3 w-3" aria-hidden="true"></ui-icon>
      <span>Kept in this browser, on this device</span>
    </div>

    @if (composerOpen()) {
      <section
        class="mt-5 rounded-[12px] border p-5"
        [style.border-color]="line"
        (keydown.escape)="closeComposer()"
      >
        <h2 class="text-[16px] font-semibold">Write a note</h2>
        <p class="mt-1 text-[12px]" [style.color]="muted">
          Plain text only. No formatting, images or attachments. Press Escape to close.
        </p>

        <div class="mt-2">
          <label uiLabel for="note-text" class="block text-[12px] font-medium" [style.color]="muted">
            Note text
          </label>
          <textarea
            uiTextarea
            id="note-text"
            rows="5"
            [(ngModel)]="draft"
            placeholder="Call the garage about the gear cable."
            class="mt-1 w-full rounded-[12px] border p-2.5 text-[16px] leading-relaxed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
            [style.border-color]="line"
            [style.background-color]="brand.backgroundColor"
          ></textarea>

          <div class="mt-2 flex items-center gap-2">
            <button
              uiButton
              type="button"
              class="inline-flex h-11 items-center rounded-full px-5 text-[14px] font-medium transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
              [style.background-color]="brand.primaryColor"
              [style.color]="brand.backgroundColor"
              (click)="saveNote()"
            >
              Save note
            </button>
            <button
              uiButton
              variant="secondary"
              type="button"
              class="inline-flex h-11 items-center rounded-full px-5 text-[14px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
              (click)="closeComposer()"
            >
              Close
            </button>
          </div>
        </div>

        @if (blankAttempt()) {
          <p
            class="mt-2 flex items-start gap-1.5 rounded-[12px] border p-2.5 text-[12px]"
            [style.border-color]="line"
            [style.color]="brand.accentColor"
          >
            <ui-icon name="AlertCircle" class="mt-px h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
            <span>Nothing to save yet. Type a line first, or close the note and come back to it.</span>
          </p>
        }
      </section>
    }

    @if (savedId() && !composerOpen()) {
      <p
        class="mt-5 flex items-center gap-1.5 rounded-[12px] border p-2.5 text-[14px]"
        [style.border-color]="line"
      >
        <ui-icon name="CheckCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>
        <span>Note saved. It is at the top of the list.</span>
      </p>
    }

    <div class="mt-5">
      <label uiLabel for="note-search" class="block text-[12px] font-medium" [style.color]="muted">
        Search notes
      </label>
      <div class="relative mt-1">
        <ui-icon
          name="Search"
          class="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2"
          aria-hidden="true"
        ></ui-icon>
        <input
          uiInput
          id="note-search"
          type="search"
          [(ngModel)]="query"
          placeholder="leeks, Vasagatan, Thursday"
          class="h-11 w-full rounded-[12px] border pl-8 pr-11 text-[16px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          [style.border-color]="line"
          [style.background-color]="brand.backgroundColor"
        />
        @if (query()) {
          <button
            type="button"
            aria-label="Clear search"
            (click)="clearSearch()"
            class="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full transition-opacity duration-100 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
            [style.color]="muted"
          >
            <ui-icon name="X" class="h-4 w-4" aria-hidden="true"></ui-icon>
          </button>
        }
      </div>
      <p class="mt-1.5 text-[12px] tabular-nums" [style.color]="muted">{{ searchHint() }}</p>
    </div>

    <h2 class="sr-only">Your notes</h2>

    <div class="mt-5 tabular-nums">
      @if (notes().length === 0) {
        <ui-empty
          title="Nothing written down yet"
          description="Notes you write stay in this browser. Start with the thing you are afraid of forgetting."
        >
          <button
            uiButton
            type="button"
            class="inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-[14px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
            [style.background-color]="brand.primaryColor"
            [style.color]="brand.backgroundColor"
            (click)="openComposer()"
          >
            <ui-icon name="Plus" class="h-4 w-4" aria-hidden="true"></ui-icon>
            <span>Write your first note</span>
          </button>
        </ui-empty>
      } @else if (visible().length === 0) {
        <ui-empty [title]="noResultsTitle()" [description]="noResultsDescription()">
          <button
            uiButton
            type="button"
            class="inline-flex h-11 items-center rounded-full px-5 text-[14px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
            [style.background-color]="brand.primaryColor"
            [style.color]="brand.backgroundColor"
            (click)="clearSearch()"
          >
            Clear search
          </button>
        </ui-empty>
      } @else {
        <ul class="rounded-[12px] border" [style.border-color]="line">
          @for (item of items(); track item.id; let first = $first) {
            <li [class.border-t]="!first" [style.border-color]="line">
              <button
                type="button"
                class="flex w-full items-start gap-2.5 px-5 py-2.5 text-left transition-colors duration-100 ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
                (click)="openNote(item)"
              >
                <span class="min-w-0 flex-1">
                  <span class="flex flex-wrap items-center gap-2">
                    <span class="text-[16px] font-medium">{{ item.title }}</span>
                    @if (item.badge) {
                      <span uiBadge variant="success">{{ item.badge }}</span>
                    }
                  </span>
                  <span class="mt-1 block truncate text-[14px]" [style.color]="muted">{{ item.subtitle }}</span>
                </span>
                <span class="shrink-0 pt-1 text-[12px]" [style.color]="muted">{{ item.meta }}</span>
                <ui-icon name="ChevronRight" class="mt-1 h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
              </button>
            </li>
          }
        </ul>
      }
    </div>

    <hr uiSeparator class="mt-5" [style.border-color]="line" />

    <footer class="mt-5 pb-5 text-[12px] leading-relaxed" [style.color]="muted">
      <p>
        notes angular django writes every note to this browser on this device. Nothing is sent to a server, and
        nothing syncs to your phone or another browser.
      </p>
      <p class="mt-1">
        There is no account to create and no backup, export or import. Clearing your browsing data deletes these
        notes for good. Free to use, now and later.
      </p>
    </footer>
  </div>
</div>
`;

@Component({
  selector: "app-notes-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  NOW = new Date("2026-12-08T11:20:00");

  WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  notes = signal([
    {
      id: "n-4812",
      text:
        "Rent increase letter\nReply to Hallbergs before Friday. Ask what the 4.2% actually covers and whether the bike store counts as a shared cost. The letter is in the hallway drawer.",
      created_at: "2026-12-07T18:02:00",
      updated_at: "2026-12-08T09:14:00",
    },
    {
      id: "n-4809",
      text:
        "Standup, Monday\nThe invoice table migration is still blocked on the read replica. Felix takes the retry queue. I promised Anja a draft of the handover doc by Wednesday.",
      created_at: "2026-12-08T07:02:00",
      updated_at: "2026-12-08T07:02:00",
    },
    {
      id: "n-4801",
      text:
        "Soup that actually worked\n2 leeks, 3 potatoes, a bay leaf, chicken stock, far more black pepper than feels sensible. 25 minutes. Blend half, leave the rest lumpy.",
      created_at: "2026-12-07T20:41:00",
      updated_at: "2026-12-07T20:41:00",
    },
    {
      id: "n-4796",
      text:
        "Books Jonas kept talking about\nThe Peregrine, J. A. Baker\nA Month in the Country\nSomething by Ursula Le Guin, he could not remember which one",
      created_at: "2026-12-06T16:20:00",
      updated_at: "2026-12-06T16:20:00",
    },
    {
      id: "n-4790",
      text:
        "Bike service\nRear brake pads worn through. Gear cable sticks in third. Shop on Vasagatan opens at 10, closed Sundays. Bring the old receipt, the wheel is still under warranty.",
      created_at: "2026-12-04T09:10:00",
      updated_at: "2026-12-05T11:48:00",
    },
    {
      id: "n-4783",
      text:
        "Dentist moved to 14 January, 08:40\nSay that the crown on the lower left still catches when I chew on that side.",
      created_at: "2026-12-02T08:05:00",
      updated_at: "2026-12-02T08:05:00",
    },
    {
      id: "n-4771",
      text:
        "Questions for Thursday\nWhat does a normal week look like for the team?\nWho decides what ships?\nWhat happened to the last person in this role?",
      created_at: "2026-11-28T19:30:00",
      updated_at: "2026-11-28T19:30:00",
    },
    {
      id: "n-4755",
      text:
        "Spare keys\nElin in 3B has the spare set, her number is saved under Elin flat. Do not leave a key under the mat again.",
      created_at: "2026-11-24T13:12:00",
      updated_at: "2026-11-24T13:12:00",
    },
  ]);

  query = signal("");
  draft = signal("");
  composerOpen = signal(false);
  blankAttempt = signal(false);
  savedId = signal(null);

  get line() {
    return this.brand.neutralColor + "33";
  }

  get muted() {
    return this.brand.neutralColor;
  }

  q = computed(() => this.query().trim().toLowerCase());

  sorted = computed(() =>
    [...this.notes()].sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
  );

  visible = computed(() => {
    const q = this.q();
    return q ? this.sorted().filter((n) => n.text.toLowerCase().includes(q)) : this.sorted();
  });

  items = computed(() =>
    this.visible().map((n) => {
      const lines = n.text.split("\n");
      const rest = lines.slice(1).join(" ").trim();
      return {
        id: n.id,
        title: this.trim(lines[0] || "Untitled note", 52),
        subtitle: rest ? this.trim(rest, 92) : "One line only.",
        meta: this.editedLabel(n.updated_at),
        badge: n.id === this.savedId() ? "Just saved" : null,
      };
    })
  );

  searchHint = computed(() => {
    if (!this.q()) return "Search reads the full text of every note.";
    return (
      this.visible().length +
      " of " +
      this.notes().length +
      ' notes contain "' +
      this.query().trim() +
      '"'
    );
  });

  noResultsTitle = computed(() => 'No note contains "' + this.query().trim() + '"');

  noResultsDescription = computed(
    () =>
      "Search matches the exact text inside a note. Try a shorter word, or clear the search to see all " +
      this.notes().length +
      " notes again."
  );

  clockOf(d) {
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }

  editedLabel(iso) {
    const d = new Date(iso);
    const mins = Math.floor((this.NOW - d) / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return mins + " min ago";
    const sameDay = d.toDateString() === this.NOW.toDateString();
    if (sameDay) return "Today " + this.clockOf(d);
    const yesterday = new Date(this.NOW.getTime() - 86400000);
    if (d.toDateString() === yesterday.toDateString()) return "Yesterday " + this.clockOf(d);
    if (mins < 60 * 24 * 7) return this.WEEKDAYS[d.getDay()] + " " + this.clockOf(d);
    return d.getDate() + " " + this.MONTHS[d.getMonth()];
  }

  trim(value, max) {
    return value.length > max ? value.slice(0, max).trimEnd() + "…" : value;
  }

  toggleComposer() {
    if (this.composerOpen()) {
      this.closeComposer();
    } else {
      this.openComposer();
    }
  }

  openComposer() {
    this.composerOpen.set(true);
    this.blankAttempt.set(false);
  }

  closeComposer() {
    this.composerOpen.set(false);
    this.blankAttempt.set(false);
  }

  clearSearch() {
    this.query.set("");
  }

  saveNote() {
    const text = String(this.draft() || "").replace(/\s+$/, "");
    if (!text.trim()) {
      this.blankAttempt.set(true);
      return;
    }
    const stamp = new Date().toISOString();
    const id = "n-" + (4813 + this.notes().length);
    this.notes.set([{ id: id, text: text, created_at: stamp, updated_at: stamp }, ...this.notes()]);
    this.savedId.set(id);
    this.blankAttempt.set(false);
    this.composerOpen.set(false);
    this.draft.set("");
    this.query.set("");
  }

  openNote(item) {
    this.navigate("note-detail");
  }
}
