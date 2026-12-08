# Developer Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start status -->
_Up to date._
<!-- sdlc:auto:end status -->

<!-- sdlc:auto:start source -->
Generated from commit `1b38ab9` · model `claude-sonnet-5`
<!-- sdlc:auto:end source -->

<!-- sdlc:auto:start overview -->
This repo is a generated scaffold for a simple, no-login, single-device personal notes app, split into two independently runnable projects. `frontend/` is an approved Angular 22 app (built with Vite via the Analog plugin) whose screens currently run against seeded sample data rather than a live API. `backend/` is a Django 5.1 + Django REST Framework service that, at this stage, only exposes a health check (`/health`) because no backend architecture had been approved yet; models, serializers and app URLs are present as empty stubs ready to be filled in. The two sides are meant to be wired together later via the generated OpenAPI client in `frontend/src/api/`.
<!-- sdlc:auto:end overview -->

<!-- sdlc:auto:start prerequisites -->
- Node.js (for Angular 22 / Vite 6 / npm)
- Python 3.12
- pip
- Docker and Docker Compose (for the PostgreSQL 16 database container)
<!-- sdlc:auto:end prerequisites -->

<!-- sdlc:auto:start setup -->
1. Clone the repository.
2. Copy the environment template: `cp .env.example .env` and fill in any required values.
3. Backend: `cd backend && pip install -r requirements.txt`
4. Start the database: from the repo root, `docker-compose up -d db` (Postgres 16 on port 5432, user/db `app`).
5. Backend: create the tables from the models (none yet beyond the scaffold): `python manage.py migrate --run-syncdb`
6. Backend: run the dev server: `python manage.py runserver`
7. Frontend: `cd frontend && npm install`
8. Frontend: run the dev server: `npm run dev`
<!-- sdlc:auto:end setup -->

<!-- sdlc:auto:start run -->
| Name | Command | Description |
|---|---|---|
| frontend dev | `npm run dev` | Starts the Vite/Analog dev server for the Angular app. |
| frontend build | `npm run build` | Ahead-of-time compiles the Angular components (Analog Vite plugin) and bundles the app, minified with terser. |
| frontend preview | `npm run preview` | Serves the production build locally. |
| frontend typecheck | `npm run typecheck` | Runs the Angular compiler (ngc) over the app, including templates. |
| gen:api | `npm run gen:api` | Exports the backend's OpenAPI schema and regenerates frontend/src/api/schema.ts via openapi-typescript. |
| backend migrate | `python manage.py migrate --run-syncdb` | Creates database tables from the current models (no migration files are checked in yet). |
| backend runserver | `python manage.py runserver` | Runs the Django development server. |
| db up | `docker-compose up -d db` | Starts the PostgreSQL 16 container defined in docker-compose.yml. |
| backend container | `docker build -t notes-backend backend && docker run -p 8000:8000 notes-backend` | Builds and runs the backend's Dockerfile, which runs migrate then gunicorn on port 8000. |
<!-- sdlc:auto:end run -->

<!-- sdlc:auto:start structure -->
| Path | Purpose |
|---|---|
| `.devcontainer` | Dev container configuration for a consistent local development environment. |
| `.quorq` | Platform metadata (handoff.json) used by the Quorq AI SDLC platform. |
| `backend` | Django REST Framework service: settings, URLs, models/serializers, stubs, tests, and the Dockerfile. |
| `backend/app` | The generated Django application: models, serializers, urls, api/ views package, and stubs.py. |
| `backend/config` | Django project settings, root URL conf (health check + app.urls include), and WSGI entry point. |
| `backend/scripts` | Utility scripts, including export_openapi.py used by the frontend's gen:api command. |
| `backend/tests` | pytest unit and integration tests (e.g. test_health.py), run via pytest + pytest-django. |
| `frontend` | Angular 22/Analog/Vite app: approved UI screens running on seeded sample data. |
| `frontend/src` | App source: main.ts bootstrap, app.component route table, screens, API client/schema, and shared lib (ui, icons, navigation, screen-base). |
| `frontend/e2e` | Playwright end-to-end specs and support helpers (e.g. admin.ts). |
| `docker-compose.yml` | Defines the local PostgreSQL 16 database service. |
| `sonar-project.properties` | SonarQube/SonarCloud analysis configuration. |
<!-- sdlc:auto:end structure -->

<!-- sdlc:auto:start conventions -->
- Frontend screens live one-per-file in src/screens/ with specs colocated as x.component.spec.ts beside x.component.ts.
- Backend views are organized under app/api/ as one module per architecture component that owns endpoints; models and serializers each live in a single file, one class per model.
- All test runners (Vitest, Playwright, pytest) write JUnit XML to fixed reports/junit/ paths for the platform's test dashboard; coverage is also captured (v8 json-summary for frontend, pytest-cov for backend).
- Frontend API calls go exclusively through the generated client in src/api/client.ts (from npm run gen:api), never raw fetch.
- Ruff enforces backend lint/format (ruff.toml); ESLint + Prettier enforce frontend style (eslint.config.js, .prettierrc).
- The backend currently ships no migration files; tables are created via `migrate --run-syncdb` directly from models.py.
<!-- sdlc:auto:end conventions -->

<!-- sdlc:auto:start testing -->
| Name | Command | Description |
|---|---|---|
| frontend unit tests | `npm run test` | Runs Vitest component tests with Angular TestBed in jsdom, reporting to reports/junit/vitest.xml. |
| frontend lint | `npm run lint` | Runs ESLint over the whole frontend app (CI gate). |
| frontend e2e | `npm run test:e2e:install && npm run test:e2e` | Installs Chromium then runs Playwright acceptance specs from e2e/, booting backend+frontend locally unless E2E_BASE_URL is set. |
| backend tests | `pytest` | Runs Django unit/integration tests (pytest-django), writing JUnit XML to reports/junit/pytest.xml. |
| backend lint | `ruff check .` | Lints the backend Python code. |
| backend format | `ruff format .` | Formats the backend Python code. |
<!-- sdlc:auto:end testing -->

<!-- sdlc:auto:start troubleshooting -->
| Problem | Solution |
|---|---|
| Backend fails on startup or `manage.py` commands with database errors. | Ensure the Postgres container is running (`docker-compose up -d db`) and reachable, or rely on the fallback local database if DATABASE_URL is unset. |
| `npm run test:e2e` fails to launch Chromium in a container. | Run `npm run test:e2e:install` first; Playwright is configured with --disable-dev-shm-usage to work around small /dev/shm in containers. |
| Frontend API calls don't reach the backend. | Check VITE_API_BASE_URL (defaults to http://localhost:8000) and VITE_API_PROJECT_ID env vars used in src/lib/api.ts, and that the Django server is running. |
| `npm run gen:api` fails. | Ensure the backend's virtualenv exists at backend/.venv (or set the PYTHON env var) and that the backend installs/imports cleanly before exporting its OpenAPI schema. |
| No endpoints besides /health respond on the backend. | This is expected: app/urls.py, models.py and serializers.py are intentionally empty stubs until an architecture is approved and endpoints are added. |
<!-- sdlc:auto:end troubleshooting -->
