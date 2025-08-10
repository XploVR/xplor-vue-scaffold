# Pinia Patch for Xplor Vue

Copy the following into your project:

- `src/stores/auth.ts`
- Replace `src/main.ts` with the one in this patch (to register Pinia)
- Add `"pinia": "^2.1.7"` to `dependencies` in your `package.json` and run `npm i`

Optional router guard:
```ts
// import { useAuth } from '@/stores/auth'
// router.beforeEach((to) => {
//   if ((to.meta as any)?.requiresAuth) {
//     const auth = useAuth()
//     if (!auth.isAuthenticated) {
//       return { path: '/trial', query: { redirect: to.fullPath } }
//     }
//   }
// })
```
