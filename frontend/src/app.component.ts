import { Component } from "@angular/core";
import { RouterLink, RouterLinkActive, RouterOutlet, type Routes } from "@angular/router";

import NotesScreen from "@/screens/notes.component";
import NoteDetailScreen from "@/screens/note-detail.component";

/** The app's menu, drawn around every screen except the ones routed outside it. */
@Component({
  selector: "app-shell",
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <div class="flex min-h-screen">
      <aside
        class="w-56 shrink-0 border-r p-4"
        style="background-color: var(--brand-surface); border-color: var(--brand-border)"
      >
        <p class="mb-4 px-3 text-sm font-semibold" style="font-family: var(--brand-font-heading)">
          notes angular django
        </p>
        <nav aria-label="App menu" class="flex flex-col gap-1">
          <a
            routerLink="/notes"
            routerLinkActive
            #link0="routerLinkActive"
            [class]="linkClass(link0.isActive)"
          >
            Notes
          </a>
          <a
            routerLink="/note-detail"
            routerLinkActive
            #link1="routerLinkActive"
            [class]="linkClass(link1.isActive)"
          >
            Note
          </a>
        </nav>
      </aside>
      <main class="flex-1 overflow-auto">
        <router-outlet />
      </main>
    </div>
  `,
})
export class AppShellComponent {
  protected linkClass(active: boolean): string {
    return [
      "flex items-center gap-2 rounded-[var(--brand-radius)] px-3 py-2 text-sm font-medium transition-colors",
      active ? "bg-[var(--brand-hover)] text-[var(--brand-fg)]" : "text-[var(--brand-fg-muted)]",
    ].join(" ");
  }
}

// US-009: the app has no login, account creation or authentication step of any kind, so
// it boots straight into the Notes screen. Every path, including the very first load,
// lands in the app shell with no gate in front of it.
export const routes: Routes = [
  {
    path: "",
    component: AppShellComponent,
    children: [
      { path: "", pathMatch: "full", redirectTo: "notes" },
      { path: "notes", component: NotesScreen },
      { path: "note-detail", component: NoteDetailScreen },
    ],
  },
  { path: "**", redirectTo: "/notes" },
];

@Component({
  selector: "app-root",
  imports: [RouterOutlet],
  template: `<router-outlet />`,
})
export class AppComponent {}
