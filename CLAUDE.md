# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Single-page personal portfolio: React 18, TypeScript, Vite, Tailwind CSS 3, framer-motion. No router and no backend.

## Commands

```sh
npm ci              # install
npm run dev         # dev server
npm run build       # production build to dist/
npm run preview     # serve the built dist/
npx tsc --noEmit    # typecheck
```

- There is no test runner or linter.
- `npm run build` does not typecheck, and CI only runs the build, so run `tsc` yourself or type errors will ship.
- `noUnusedLocals` is on: disabling a section means commenting out its import as well as its JSX.

## Deployment

Every push to `main` builds and publishes to GitHub Pages (`.github/workflows/deploy.yml`), with no other gate. The build uses no secrets: any `VITE_*` variable the code reads ends up in the public JavaScript bundle.

The site is served from the `/profile/` subpath, with `base: './'` in `vite.config.ts`. Vite does not rewrite `public/` paths held as strings in the content files, so write them without a leading slash: `avatar.jpg`, not `/avatar.jpg`. An absolute path works in dev and breaks in production.

## Content and rendering

All source is in `src/`; the project root holds only configuration, `index.html` and `public/`. File names below are relative to `src/` unless they are one of those.

Most copy lives in `constants.tsx` (profile, experience, projects, thesis, coursework, honors) and `reports.ts` (coursework topic reports), with shapes in `types.ts`. Components map over that data, so a content change usually needs no component change. Exceptions are the intro paragraphs in `Projects.tsx` and `Coursework.tsx`, and the page metadata in `index.html`.

`PERSONAL_INFO.about` is injected as HTML so phrases can use `<strong>`. Other strings render as plain text.

### Couplings the compiler does not catch

- Each `COURSEWORK[].id` needs a matching key in `REPORTS`. A missing one passes `tsc` and crashes when the report is opened.
- `Projects.tsx` and `Coursework.tsx` each have an `ICONS` map keyed by item id. A missing key silently falls back to a default icon.
- `Projects.tsx` hard-codes "Five AI systems" in its intro, and its architecture grid assumes five `stages` per project. The heading and intro switch to a different version once any project is no longer `In design`.
- Section `id`s must match `LINKS` in `Header.tsx`, which drives the nav and scroll highlighting. The scroll handler also hard-codes `'honors'` as the last section on the page.
- `Competitions` is built but hidden. To bring it back, restore its import and JSX in `App.tsx` and add it to `LINKS`.

### Accuracy rules for content

- `status` on a project must reflect its real state.
- `results` (projects) and `ownResults` (coursework) are for measured results only; leave them undefined until there are some. Setting `results` replaces the "How it will be measured" list in the project dialog.
- Figures in `reports.ts` come from the cited sources and were checked against them. They are not the owner's own results, and the report footer says so.

## UI building blocks

- `Section`: heading, anchor and scroll-in animation for a page section.
- `ExpandableItem` (uses `Collapse`): a row that opens in place.
- `Dialog`: modal reading window on the native `<dialog>`; also exports `Lead`. Used by projects, the thesis and `ReportDialog`.
- `DataTable`: captioned table, used by `ReportDialog` and `Thesis`.
- `StepFlow`: short step names joined by arrows, used by `Experience` and `ReportDialog`.
- `TagList`: technology tags, used by `Experience`, `Projects` and `Thesis`.

## Styling

- Tailwind scans only `index.html`, `src/App.tsx` and `src/components/**/*.tsx`. Classes that appear only in `constants.tsx` or `reports.ts` are not generated.
- Reuse the shared classes in `index.css` (`.body`, `.muted`, `.label`, `.tag`, `.bullets`, `.rich`, `.justified`, `.phrases`) before writing new utility strings.
- Dark mode is the `dark` class on `<html>`. An inline script in `index.html` sets it before first paint and `ThemeToggle` changes it; both use the `theme` key in localStorage.
