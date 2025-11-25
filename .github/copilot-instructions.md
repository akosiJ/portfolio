<!-- .github/copilot-instructions.md: Guidance for AI coding assistants working on this repo -->
# Copilot / AI Assistant Instructions

Short, focused notes to help an AI agent be productive in this Angular portfolio project.

- Project type: Angular application (Angular CLI v20). Key files: `angular.json`, `package.json`.
- Source: `src/`. App entry: `src/main.ts`. Primary app code lives under `src/app/`.

Essential architecture
- App uses standalone-style components and the new ApplicationConfig pattern. See `src/app/app.ts` (root component) and `src/app/app.config.ts` (providers).
- Routing is configured via `provideRouter(routes)`; the route definitions live in `src/app/app.routes.ts` (currently an empty `Routes` array). When adding routes, update that file.
- UI library: PrimeNG + PrimeUI themes. Theme selection is in `app.config.ts` using `providePrimeNG` with `Lara`/`Aura`. Dark-mode uses the `.my-app-dark` selector.
- Theme helper: `src/app/shared/services/theme-service.ts` exposes `prefersDarkMode()` which the app uses at startup to toggle `.my-app-dark` on `<html>`.

Conventions & patterns (concrete)
- Folder layout: `src/app/pages/*` contains page components (each page has `.ts`, `.html`, `.scss`, `.spec.ts`). Follow this structure for new pages.
- Styling: SCSS only (Angular configured `inlineStyleLanguage: 'scss'`). Global styles in `src/styles.scss`; component styles next to component files.
- Assets: `public/` is included as an asset input in `angular.json`. Use `public/` for static icons/images referenced by the build.
- Naming: component class names map to filenames (e.g., `home.ts` exports `Home`). Keep the same pattern when adding components.

Build, run, test workflows
- Start dev server: `npm start` (runs `ng serve`). Production build: `npm run build` (`ng build`).
- Continuous build: `npm run watch` (build with watch and development config).
- Unit tests: `npm test` (Karma). Source maps are enabled in the development configuration in `angular.json`.

When you modify the app
- If adding a new page component, create the files under `src/app/pages/<name>/` and export the component class. Add the component to `src/app/app.ts` `imports` if used at root or declare a route in `src/app/app.routes.ts`.
- If introducing theme-related changes, ensure `app.config.ts` PrimeNG `darkModeSelector` stays `.my-app-dark` or update theme-service and where the class is toggled.

Examples
- Add a route to `src/app/app.routes.ts`:
```ts
import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: Home },
];
```

- Create a new page using the same pattern as `src/app/pages/landing/landing.ts` and include `.html`/`.scss` siblings.

Important files to reference
- `src/app/app.ts` — root component and where standalone components are imported.
- `src/app/app.config.ts` — providers, PrimeNG theme config, and app-level providers.
- `src/app/app.routes.ts` — application routes.
- `src/app/shared/services/theme-service.ts` — theme detection helper.
- `angular.json` / `package.json` — build/test commands and assets configuration.

Notes / gotchas
- The project targets Angular v20 and TypeScript ~5.8; use matching typings and Angular CLI commands.
- Routes are provided via `provideRouter`; failing to export or provide a standalone component correctly will cause runtime errors.
- Keep component `styleUrl`/`templateUrl` paths consistent (relative to component file) and use SCSS.

If anything here is unclear or you'd like more examples (component scaffold, route PR template, or common refactors), tell me which area and I will expand the instructions.
