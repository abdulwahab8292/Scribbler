# 02. Creating a Shared Package in a PNPM Monorepo

## Introduction

A monorepo allows multiple applications and packages to coexist within a single repository while sharing code through workspace packages.

Instead of publishing internal packages to npm, packages communicate using PNPM workspaces.

Example:

```
apps/
│
├── web/
├── ws-backend/
└── http-backend/

packages/
│
├── db/
├── shared-auth/
├── shared-errors/
├── shared-types/
├── validators/
└── typescript-config/
```

---

# What is a Shared Package?

A shared package contains reusable code that may be consumed by multiple applications or packages.

Examples:

- shared-auth
- shared-errors
- shared-types
- validators

Shared packages should remain independent and reusable.

---

# Step 1 — Create the Package

Example:

```
packages/
└── shared-types/
```

Recommended structure:

```
shared-types/
│
├── src/
│   ├── identifiers/
│   │   ├── UserId.ts
│   │   ├── RoomId.ts
│   │   ├── SocketId.ts
│   │   └── ...
│   │
│   └── index.ts
│
├── package.json
├── tsconfig.json
└── ...
```

---

# Step 2 — Initialize package.json

Example

```json
{
  "name": "@repo/shared-types",
  "version": "1.0.0",
  "private": true,
  "type": "module",

  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",

  "scripts": {
    "clean": "rm -rf dist",
    "build": "tsc -b",
    "dev": "npm run build && node ./dist/index.js",
    "lint": "eslint . --ext .ts"
  }
}
```

## Explanation

### name

The workspace package name.

Example

```
@repo/shared-types
```

Later imported as

```ts
import type { UserId } from "@repo/shared-types";
```

---

### private

```
true
```

Prevents accidental publishing to npm.

---

### type

```
module
```

Uses ECMAScript Modules.

---

### main

Entry point of compiled JavaScript.

```
dist/index.js
```

---

### types

Entry point of generated TypeScript declarations.

```
dist/index.d.ts
```

---

# Step 3 — Configure tsconfig.json

Example

```json
{
  "extends": "@repo/typescript-config/base.json",

  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist"
  },

  "include": ["src"]
}
```

## Explanation

### extends

Reuses the common TypeScript configuration shared across every package.

Avoids duplicated compiler settings.

---

### rootDir

Where the source code lives.

```
src/
```

---

### outDir

Compiled JavaScript destination.

```
dist/
```

---

# Step 4 — Export Your Package

Every package should expose one public API.

```
src/
│
├── identifiers/
│
└── index.ts
```

Example

```ts
export type { UserId } from "./identifiers/UserId.js";
export type { RoomId } from "./identifiers/RoomId.js";
export type { SocketId } from "./identifiers/SocketId.js";
```

Applications import only from

```
@repo/shared-types
```

never from

```
@repo/shared-types/identifiers/UserId
```

This keeps internal structure private.

---

# Why index.ts?

Without

```
index.ts
```

every consumer must know your folder layout.

Example

```ts
import { UserId } from "@repo/shared-types/identifiers/UserId";
```

If later you reorganize the package,

every import breaks.

With

```
index.ts
```

only one file changes.

---

# When Should I Use index.ts?

Use an index file whenever a folder exposes a public API.

Examples

```
shared-types/src/index.ts

shared-auth/src/index.ts

validators/src/index.ts
```

Do **not** create index files simply because a folder exists.

Only create them when they simplify the package's public interface.

---

# Step 5 — Add Dependencies

Suppose

```
shared-types
```

depends on

```
typescript-config
```

package.json

```json
{
  "devDependencies": {
    "@repo/typescript-config": "workspace:*"
  }
}
```

Workspace dependencies use

```
workspace:*
```

instead of version numbers.

---

# Step 6 — Install Workspace

Always run

```bash
pnpm install
```

from the monorepo root.

Never from inside an individual package.

---

# Step 7 — Build

```bash
pnpm --filter @repo/shared-types build
```

or

```bash
pnpm build
```

---

# Consuming a Shared Package

Suppose

```
ws-backend
```

uses

```
shared-types
```

package.json

```json
{
  "dependencies": {
    "@repo/shared-types": "workspace:*"
  }
}
```

Import

```ts
import type { UserId } from "@repo/shared-types";
```

---

# Common package.json Fields

## dependencies

Packages required at runtime.

Example

```
ws

dotenv

@repo/db
```

---

## devDependencies

Packages required only during development.

Example

```
typescript

@types/node

eslint

typescript-config
```

---

# exports

Example

```json
{
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js"
    }
  }
}
```

This defines the public entry point of the package.

Anything not exported should be considered private.

---

# Common Errors

## Error

```
Cannot find module
```

Possible causes

- package not listed in dependencies
- package not built
- index.ts missing exports
- wrong package name

---

## Error

```
File '@repo/typescript-config/base.json' not found.
```

Possible causes

- workspace package missing
- package not discovered by pnpm
- forgot to run pnpm install
- TypeScript language server cache
- incorrect exports
- typo in extends path

### How We Solved It

1. Verified `pnpm-workspace.yaml`.
2. Verified `package.json`.
3. Verified `exports`.
4. Verified `base.json` existed.
5. Verified package was discovered using:

```bash
pnpm list -r
```

6. Restarted TypeScript language server.
7. Rebuilt the package.

---

# Useful Debugging Commands

List workspace packages

```bash
pnpm list -r
```

Build one package

```bash
pnpm --filter @repo/shared-types build
```

Install dependencies

```bash
pnpm install
```

Clean

```bash
pnpm clean
```

---

# Best Practices

- Every shared package should expose exactly one public API.
- Avoid importing internal files directly.
- Keep shared packages small and focused.
- Export only what consumers should use.
- Reuse the shared TypeScript configuration.
- Run `pnpm install` from the workspace root.
- Prefer `workspace:*` for internal dependencies.
- Document the purpose of every shared package.

---

# Key Takeaways

- A shared package is an independently reusable module within the monorepo.
- `index.ts` defines the package's public API.
- `exports` controls what consumers can import.
- Internal workspace packages are linked using `workspace:*`.
- TypeScript configuration should be centralized.
- Most package resolution issues can be diagnosed by verifying the workspace, exports, and build output before changing code.
