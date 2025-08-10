# Batch 10 Integration Guide

1) Copy `src/pages/` into your project (won't overwrite unless same names).
2) Replace or merge `src/router/index.ts` with your router. If you already have routes, paste the new ones into your existing array.
3) (Optional) add `<DevNav />` to your layout while testing:
   ```vue
   <template>
     <DevNav />
     <RouterView />
   </template>
   ```
4) Run dev:
   ```bash
   npm run dev
   ```
5) Visit:
   - /real-estate
   - /recently-viewed
   - /restaurants-bars
   - /retail-popups
   - /sets-stages-venues
   - /settings
   - /spaces
   - /sports-stadiums-theme-parks
   - /statistics
   - /trains-trams