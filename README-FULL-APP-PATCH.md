# Xplor Vue - Full App Patch

This patch wires your Vue app with:
- SFC-based App shell (`src/App.vue`)
- DevNav component for quick navigation (`src/components/DevNav.vue`)
- Router with common converted page routes (`src/router/index.ts`)
- Entry that mounts the app (`src/main.ts`)

## Apply
Unzip into your project root and overwrite files when prompted.

Then run:
```
npm run dev -- --host 127.0.0.1 --port 5177
```
Open the exact URL Vite prints.

## Notes
- If a route errors about failing to load a component, it means that `.vue` page is missing. Drop the page into `src/pages/` with the matching name.
- If you use Pinia stores, install and enable it in `main.ts` (see commented lines).
