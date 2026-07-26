# packages/db — Developer Notes

## `prisma.config.ts` is intentionally excluded from `tsconfig.json`

`prisma.config.ts` lives at the package root but is **not** listed in `tsconfig.json`'s `include` array, and this is intentional.

**Why:** Prisma reads `prisma.config.ts` directly via its own runtime (using `tsx` / `ts-node`) — it is never part of the TypeScript build output in `dist/`. Adding it to `include` would also require changing `rootDir` from `./src` to `.`, which shifts all compiled output from `dist/foo.js` to `dist/src/foo.js`, breaking imports in any package that depends on `@repo/db`.

**Trade-off:** TypeScript will not type-check `prisma.config.ts` during `tsc` builds. If you want type validation on it, run a one-off check with:

```sh
npx tsc --noEmit --skipLibCheck prisma.config.ts
```

Or create a separate `tsconfig.prisma.json` that only checks it without affecting the build output:

```json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "rootDir": ".",
    "noEmit": true
  },
  "include": ["prisma.config.ts"]
}
```

Then run `tsc -p tsconfig.prisma.json` in CI or locally as a lint step.
