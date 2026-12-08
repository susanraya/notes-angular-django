import { TestBed } from "@angular/core/testing";
import { Router, provideRouter } from "@angular/router";

import { AppComponent, routes } from "./app.component";

describe("App", () => {
  it("renders a screen inside the app shell and shows its menu", async () => {
    TestBed.configureTestingModule({ imports: [AppComponent], providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(AppComponent);
    await TestBed.inject(Router).navigateByUrl("/notes");
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain("Notes");
  });

  it("[AC-020] boots straight into the Notes screen on first load, with no login step", async () => {
    TestBed.configureTestingModule({ imports: [AppComponent], providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(AppComponent);
    const router = TestBed.inject(Router);
    await router.navigateByUrl("/");
    await fixture.whenStable();

    expect(router.url).toBe("/notes");
    expect(fixture.nativeElement.textContent).toContain("Notes");
  });

  it("[AC-020] has no route for sign-in, login or account creation", () => {
    const flatten = (list: typeof routes): string[] =>
      list.flatMap((r) => [
        ...(r.path !== undefined ? [r.path] : []),
        ...(r.children ? flatten(r.children) : []),
      ]);
    const paths = flatten(routes).join(" ").toLowerCase();

    expect(paths).not.toMatch(/login|sign-in|signin|register|account|auth/);
  });

  it("[AC-021] reaches the notes screen directly, with nothing in front of it to gate access", async () => {
    TestBed.configureTestingModule({ imports: [AppComponent], providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(AppComponent);
    const router = TestBed.inject(Router);
    await router.navigateByUrl("/notes");
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('[data-testid="new-note-btn"]')).toBeTruthy();
  });
});
