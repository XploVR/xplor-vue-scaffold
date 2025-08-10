# Xplor React → Vue Core Conversion

This pack swaps your Vite + React shell for **Vite + Vue 3 + TS**, keeping Tailwind/PostCSS.

## What's included
- `index.html` → mounts `#app` and loads `/src/main.ts`
- `package.json` → Vue deps (`vue`, `vue-router`, `@vitejs/plugin-vue`, `lucide-vue-next`)
- `eslint.config.js` → Vue + TS rules
- `src/main.ts` + `src/App.vue`
- `src/router/index.ts`

## How to use
1. Back up your current files.
2. Replace your root files with these:
   - `index.html`, `package.json`, `eslint.config.js`
3. Ensure Tailwind is already set up (`postcss.config.js`, `tailwind.config.*`, and `src/index.css`).
4. Add routes to `src/router/index.ts` for the pages you've converted (e.g. RealEstate.vue, etc.).
5. Install and run:
   ```bash
   npm i
   npm run dev
   ```

## Notes
- Your original `components.json` was for **shadcn (React)**. If you plan to use shadcn-like components in Vue, use a Vue port (e.g. **shadcn-vue**) and follow its generator instead.
- Any backend code (Supabase Edge Functions, SQL) does not need framework conversion.
