# TaskFlow

A clean, responsive task management application built with **React**, **TypeScript**, **Vite**, **CSS3**, and **Lucide React**.

## Features

- **Add, Complete & Delete Tasks**: Create tasks via button or `Enter` (empty/whitespace-only titles blocked), toggle completion with strikethrough styling, and remove tasks permanently.
- **Inline Task Editing**: Click a task title or the edit icon to update it inline (`Enter` to save, `Escape` to cancel, empty titles prevented).
- **Task Filtering & Live Counts**: Filter between **All**, **Active**, and **Done** with live per-filter counts and a completion progress bar.
- **LocalStorage Persistence**: Automatically saves and restores tasks in browser `localStorage` via the reusable `useLocalStorage` hook, pre-populated with 15 sample tasks on first load.
- **Contextual Empty States**: Distinct empty-state messages when no tasks exist or when a filter has no matching tasks.

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Type-check with `tsc -b` and build for production
- `npm run lint` — Run `oxlint` across the project
- `npm run preview` — Preview the production build locally
