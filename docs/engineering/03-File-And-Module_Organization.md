# File and Module Organization

## Introduction

As software systems evolve, their organization becomes just as important as their implementation.

A well-organized codebase enables developers to locate functionality quickly, understand module responsibilities, and extend the system without introducing unnecessary complexity.

This document defines the file and module organization principles followed throughout this project.

These principles establish a predictable project structure where:

- Every file has a clear responsibility.
- Every module has well-defined boundaries.
- Related concepts remain grouped together.
- Public APIs remain stable while internal implementations evolve.

The objective is to make the project easy to understand, maintain, and scale as new features are introduced.

---

# Why File and Module Organization Matters

Good organization is far more than aesthetics.

It directly affects:

- Discoverability
- Maintainability
- Scalability
- Refactoring
- Collaboration
- Long-term code quality

Poor organization forces developers to spend time searching for functionality instead of understanding business logic.

Good organization allows developers to predict where functionality should exist before searching for it.

As projects grow, predictability becomes one of the most valuable qualities of a codebase.

---

# Engineering Philosophy

This project organizes code according to **responsibility**, not convenience.

Each file should represent one primary concept.

Each folder should represent one domain.

Each module should expose a well-defined public interface.

Internal implementation details should remain hidden whenever possible.

The project structure should communicate the architecture of the application before any implementation is read.

When a developer opens a file, they should immediately understand why that file exists.

When a developer opens a folder, they should immediately understand which area of the system it represents.

Organization should reduce cognitive load rather than increase it.

---

# Core Principles

The following engineering principles guide file and module organization throughout the project.

1. Every file should have one primary responsibility.
2. Every file should expose one primary export.
3. File names should match their primary exports.
4. Related files should be grouped by domain.
5. Modules should expose stable public APIs.
6. Internal implementation details should remain hidden.
7. Dependencies should communicate through well-defined module boundaries.
8. Project structure should remain predictable as the codebase grows.

These principles collectively improve readability, maintainability, discoverability, and long-term scalability.

They also make architectural decisions easier because every new file, folder, or module follows the same organizational philosophy.

---

# Engineering Goal

The organization of the project should answer the following questions without requiring a developer to read implementation details.

- Where should this functionality exist?
- Which file owns this concept?
- Which module is responsible for this behavior?
- Which APIs are intended for external use?
- Which implementation details should remain private?

## If these questions cannot be answered from the project structure alone, the organization should be reconsidered before additional code is introduced.

# Relationship Between File Names and Primary Exports

## Engineering Rule

Every source file should have **one primary export**, and the file name should match the name of that primary export.

This convention establishes a one-to-one relationship between a source file and the primary concept it defines or implements.

The purpose of a source file should be immediately apparent from its name.

---

## Why This Rule Exists

Source files are the smallest organizational units within a project.

When file names consistently match their primary exports, developers can locate implementations with little or no searching.

For example, when reading:

```ts
import { RoomManager } from "./RoomManager.js";
```

a developer can immediately infer that:

- the implementation exists in `RoomManager.ts`,
- the primary export is `RoomManager`,
- and the file is responsible for implementing the `RoomManager` class.

This predictability reduces cognitive load and makes large codebases significantly easier to navigate.

---

## Relationship Between Files and Exports

Throughout this project, every primary export should have a corresponding source file with the same name.

| Source File                     | Primary Export               |
| ------------------------------- | ---------------------------- |
| `Room.ts`                       | `Room`                       |
| `Participant.ts`                | `Participant`                |
| `ParticipantPermissions.ts`     | `ParticipantPermissions`     |
| `ParticipantRole.ts`            | `ParticipantRole`            |
| `RoomManager.ts`                | `RoomManager`                |
| `BaseSocketSession.ts`          | `BaseSocketSession`          |
| `AuthenticatedSocketSession.ts` | `AuthenticatedSocketSession` |
| `authenticateRequest.ts`        | `authenticateRequest()`      |

This convention creates a predictable mapping between identifiers and their implementations.

---

## Benefits

Following this convention provides several engineering advantages.

### Predictable Navigation

Developers can usually locate an implementation without relying heavily on IDE search.

---

### Clear Ownership

Every source file clearly communicates the concept it owns.

Instead of asking,

> "What does this file contain?"

a developer can answer that question simply by reading the file name.

---

### Easier Refactoring

Renaming a primary export naturally leads to renaming its corresponding file.

The relationship remains consistent throughout the codebase.

---

### Improved Readability

Imports become easier to understand because imported identifiers naturally correspond to their source files.

For example,

```ts
import { Participant } from "./Participant.js";
```

requires little mental effort to understand.

---

# One Primary Export Per File

## Engineering Rule

Every source file should expose **one primary export** representing its primary responsibility.

Additional exports are acceptable only when they directly support that primary export.

The goal is not to limit the number of exports.

The goal is to ensure that each file communicates one clear responsibility.

---

## Why This Rule Exists

Every source file should answer one simple question:

> **"Why does this file exist?"**

If the answer cannot be expressed in a single sentence, the file is probably taking on multiple responsibilities.

For example,

```
Participant.ts
```

exists to define the `Participant` type.

Similarly,

```
RoomManager.ts
```

exists to implement the `RoomManager` class.

A developer should never need to inspect the contents of a file simply to understand its primary purpose.

---

## Good Examples

```
Participant.ts
```

```ts
export interface Participant {
  session: SocketSession;
  permissions: ParticipantPermissions;
  role: ParticipantRole;
}
```

The file defines one primary concept:

**Participant**

---

```
authenticateRequest.ts
```

```ts
export function authenticateRequest(...) {}
```

Again, the responsibility is immediately clear.

---

## Supporting Exports

A file may contain additional exports when they directly support its primary concept.

For example,

```ts
export type ParticipantRole = "owner" | "moderator" | "participant" | "guest";

export const DEFAULT_PARTICIPANT_ROLE = "participant";
```

Both exports belong to the same domain concept.

Keeping them together improves cohesion without introducing unrelated responsibilities.

---

## Poor Example

```ts
export interface Participant {}

export interface Room {}

export interface Whiteboard {}

export class RoomManager {}
```

This file contains multiple unrelated concepts.

A developer searching for `Room` should not need to inspect a file named `Participant.ts`.

Each primary concept deserves its own source file.

---

## Relationship with the Single Responsibility Principle

This convention applies the **Single Responsibility Principle (SRP)** at the file level.

Instead of asking only,

> "Does this class have one responsibility?"

we also ask,

> "Does this file have one responsibility?"

Applying SRP to source files improves cohesion, simplifies maintenance, and makes architectural decisions more predictable.

---

## Examples from This Project

| Source File                     | Primary Concept              |
| ------------------------------- | ---------------------------- |
| `Room.ts`                       | Room                         |
| `Participant.ts`                | Participant                  |
| `ParticipantPermissions.ts`     | Participant Permissions      |
| `ParticipantRole.ts`            | Participant Role             |
| `RoomManager.ts`                | Room Manager                 |
| `BaseSocketSession.ts`          | Base Socket Session          |
| `AuthenticatedSocketSession.ts` | Authenticated Socket Session |
| `authenticateRequest.ts`        | Authenticate Request         |

Each file owns one primary concept and exposes one primary responsibility.

## This consistency makes the project significantly easier to understand as it grows.

# When a File Should Be Split

As software evolves, it is natural for source files to grow.

Growth itself is not a problem.

The problem begins when a file starts representing more than one **primary concept** or takes on multiple unrelated responsibilities.

A source file should grow by expanding a single concept, not by accumulating additional ones.

When a file no longer has one clear responsibility, it should be divided into smaller, focused modules.

Splitting files is not about reducing the number of lines of code.

It is about preserving cohesion, improving readability, and maintaining clear ownership of every concept within the project.

---

## Indicators That a File Should Be Split

The following situations usually indicate that a file has become too large or has taken on additional responsibilities.

### Multiple Primary Concepts

If a file defines several unrelated concepts, it should be divided.

❌ Poor

```ts
export interface Participant {}

export interface Room {}

export interface Whiteboard {}
```

✔ Better

```
Participant.ts
Room.ts
Whiteboard.ts
```

Each file now owns one primary concept.

---

### Multiple Responsibilities

A file should not perform unrelated tasks.

For example, one file should not simultaneously:

- Authenticate requests.
- Manage collaboration rooms.
- Broadcast WebSocket messages.
- Validate incoming payloads.

Each responsibility belongs in its own module.

---

### Difficult Navigation

If developers must scroll through hundreds of lines to locate a single concept, the file likely contains too many responsibilities.

Small, focused files improve discoverability and reduce the time required to understand a module.

---

### Unrelated Imports

A growing collection of unrelated imports often signals that a file is expanding beyond its intended responsibility.

For example,

```ts
import { verifyToken } from "...";
import { RoomManager } from "...";
import { prisma } from "...";
import { drawLine } from "...";
```

These imports suggest that authentication, room management, persistence, and drawing logic are becoming tightly coupled inside one module.

This is usually a strong indication that responsibilities should be separated.

---

### Frequent Unrelated Changes

If unrelated features repeatedly require changes to the same file, the file may be violating the Single Responsibility Principle.

For example:

- Adding a drawing tool.
- Updating authentication logic.
- Changing room permissions.

These changes belong to different areas of the system and should rarely require modifications to the same source file.

---

## Benefits of Splitting Files

Separating files by responsibility provides several engineering benefits.

- Better discoverability.
- Smaller review scope.
- Easier maintenance.
- Fewer merge conflicts.
- Stronger cohesion.
- Simpler testing.
- Easier refactoring.

Each file becomes responsible for one clearly defined concept.

---

## When a File Should NOT Be Split

Splitting files too aggressively can be just as harmful as keeping them too large.

Avoid extracting a new file when:

- The additional code directly supports the primary concept.
- The extracted code has no meaningful responsibility on its own.
- Splitting the file would introduce unnecessary complexity.

The objective is not to maximize the number of files.

The objective is to maximize clarity.

---

# Folder Organization

## Engineering Rule

Folders should organize the project by **domain**, not by implementation.

Each folder should group together files that collaborate to solve one area of the system.

A developer should understand the purpose of a folder immediately from its name.

---

## What Is a Domain?

A **domain** is a collection of closely related concepts that work together to solve one area of the application.

Examples from this project include:

- Authentication
- WebSocket connections
- Room management
- Configuration
- Validation

Each of these domains owns a distinct responsibility within the system.

---

## Organize by Domain

Prefer folder names that describe responsibilities.

Examples:

```
auth/
socket/
managers/
config/
validators/
handlers/
```

Each folder communicates its purpose before any file is opened.

For example,

```
auth/
```

contains authentication-related functionality.

```
socket/
```

contains socket session abstractions.

```
managers/
```

contains components responsible for managing application state.

---

## Avoid Organizing by Implementation

Avoid generic folders such as:

```
helpers/
utils/
misc/
common/
new/
temp/
```

These names communicate little about the responsibility of their contents.

Over time they often become collections of unrelated functionality, making navigation increasingly difficult.

Folders should answer the question:

> **"Which domain does this code belong to?"**

rather than

> **"What kind of code is this?"**

---

## High Cohesion Within a Folder

Files within the same folder should be closely related.

For example,

```
socket/
├── BaseSocketSession.ts
├── AuthenticatedSocketSession.ts
├── GuestSocketSession.ts
```

All three files describe different kinds of socket sessions.

They naturally belong together.

---

## Low Coupling Between Folders

Different folders should communicate through well-defined interfaces rather than depending on each other's internal implementation.

For example,

```
auth/
```

should authenticate requests.

It should not directly manipulate room state managed by

```
managers/
```

Keeping domains loosely coupled makes the system easier to extend and maintain.

---

## Stable Folder Responsibilities

A folder's responsibility should remain stable throughout the lifetime of the project.

When unrelated concepts begin appearing inside an existing folder, consider creating a new domain instead.

For example,

instead of placing whiteboard rendering inside

```
socket/
```

introduce a dedicated

```
whiteboard/
```

or

```
collaboration/
```

domain.

This keeps responsibilities focused and prevents folders from becoming catch-all locations.

---

## Examples from This Project

| Folder        | Responsibility                      |
| ------------- | ----------------------------------- |
| `auth/`       | Authentication and authorization    |
| `socket/`     | WebSocket session abstractions      |
| `managers/`   | Room lifecycle and state management |
| `config/`     | Application configuration           |
| `validators/` | Input validation                    |

Each folder owns one domain within the application.

## This organization keeps the project predictable and easy to navigate.

# Public APIs vs Internal Implementation

## Engineering Rule

Every module should clearly distinguish between its **public API** and its **internal implementation**.

The public API defines what other modules are allowed to use.

The internal implementation contains the code required to implement the module but should remain hidden whenever possible.

This separation creates stable module boundaries and allows implementations to evolve without unnecessarily affecting dependent code.

---

## Why This Rule Exists

Software is constantly changing.

Files are renamed.

Algorithms improve.

Implementations evolve.

If external modules depend directly on implementation details, even small internal changes can ripple throughout the codebase.

By exposing only a carefully designed public interface, modules become easier to maintain, refactor, and extend independently.

---

## What Is a Public API?

A **public API** is the collection of identifiers that a module intentionally exposes for use by other modules.

Examples include:

- Classes
- Interfaces
- Type Aliases
- Functions
- Constants

The public API forms a contract between the module and its consumers.

As long as this contract remains stable, the internal implementation can change without affecting external code.

---

## What Is Internal Implementation?

Internal implementation consists of the code that exists solely to support the public API.

Examples include:

- Helper functions
- Internal utility modules
- Parsing logic
- Validation helpers
- Internal state management
- Temporary implementation details

These components are implementation details.

Other modules should not depend on them directly.

---

## Why Hide Implementation Details?

Separating public APIs from implementation details provides several engineering advantages.

### Safer Refactoring

Internal code can be reorganized without changing external modules.

---

### Reduced Coupling

Modules depend only on stable contracts instead of implementation details.

Lower coupling makes architectural changes significantly easier.

---

### Better Encapsulation

Each module owns its implementation.

Consumers interact only through the intended interface.

This prevents accidental dependencies on behavior that was never designed for external use.

---

### Improved Maintainability

Developers immediately know which parts of a module are safe to depend upon.

Everything else remains free to evolve.

---

## Module Boundaries

A **module boundary** separates:

- What a module exposes.
- How the module works internally.

Consumers should understand **what** a module provides without needing to understand **how** it provides it.

Respecting module boundaries keeps responsibilities isolated and prevents unrelated parts of the system from becoming tightly coupled.

---

## Examples from This Project

The following packages expose public APIs to the rest of the workspace.

```
@repo/shared-auth

@repo/shared-errors

@repo/shared-types

@repo/validators
```

Applications consume these packages through their exported interfaces rather than accessing internal implementation files directly.

---

# Barrel Files (`index.ts`)

## Engineering Rule

A barrel file (`index.ts`) should define the **public API** of a module.

Its purpose is **not** simply to shorten import statements.

Instead, it explicitly determines which identifiers become part of the module's public interface.

---

## What Is a Barrel File?

A barrel file re-exports selected members from other files within the same module.

For example,

```
shared-auth/
├── createToken.ts
├── verifyToken.ts
├── AuthPayload.ts
└── index.ts
```

```ts
// index.ts

export * from "./createToken.js";
export * from "./verifyToken.js";
export * from "./AuthPayload.js";
```

Consumers interact with the package through:

```ts
import { createToken, verifyToken, AuthPayload } from "@repo/shared-auth";
```

rather than importing implementation files directly.

---

## Why Use Barrel Files?

Barrel files provide a single, stable entry point into a module.

They make it clear which members belong to the module's public interface.

This improves:

- Discoverability
- Encapsulation
- Maintainability
- Refactoring

Developers no longer need to understand a package's internal file structure to use it correctly.

---

## When Should a Barrel File Be Used?

Barrel files are appropriate when a directory represents a reusable module or package.

Examples include:

```
shared-auth/

shared-errors/

shared-types/

validators/
```

Each of these packages exposes functionality intended for reuse throughout the workspace.

---

## When Should a Barrel File NOT Be Used?

Avoid barrel files for directories that exist solely as internal implementation details.

For example,

```
apps/ws-backend/
└── socket/
```

The `socket` directory is an internal implementation detail of the WebSocket backend.

No other application or package should depend on it directly.

Adding a barrel file here provides little architectural value.

---

## Examples from This Project

The following packages expose their public APIs through `index.ts`.

```
packages/
├── shared-auth/
│   └── index.ts
│
├── shared-errors/
│   └── index.ts
│
├── shared-types/
│   └── index.ts
│
├── validators/
│   └── index.ts
```

Applications consume these packages using their package names.

```ts
import { verifyToken } from "@repo/shared-auth";

import { MissingTokenError } from "@repo/shared-errors";
```

Consumers remain independent of the packages' internal file organization.

## This allows the implementation to evolve without requiring widespread changes to import statements.

# Examples from This Project

The following examples demonstrate how the organizational principles described in this document are applied throughout this repository.

## Applications

Applications contain the executable entry points of the system.

```
apps/
├── http-backend/
├── ws-backend/
└── web/
```

Each application has its own internal implementation and owns its application-specific domains.

For example,

```
ws-backend/
├── auth/
├── config/
├── managers/
├── socket/
└── handlers/
```

These folders organize the application according to responsibilities rather than implementation details.

---

## Shared Packages

Reusable functionality is extracted into dedicated workspace packages.

```
packages/
├── shared-auth/
├── shared-errors/
├── shared-types/
├── validators/
├── db/
└── typescript-config/
```

Each package exposes a clearly defined public API while hiding its internal implementation.

Applications consume these packages without depending on their internal file organization.

---

## Source Files

Each source file owns one primary concept.

Examples include:

| Source File                     | Primary Concept              |
| ------------------------------- | ---------------------------- |
| `Participant.ts`                | Participant                  |
| `Room.ts`                       | Room                         |
| `RoomManager.ts`                | Room Manager                 |
| `ParticipantPermissions.ts`     | Participant Permissions      |
| `ParticipantRole.ts`            | Participant Role             |
| `BaseSocketSession.ts`          | Base Socket Session          |
| `AuthenticatedSocketSession.ts` | Authenticated Socket Session |
| `authenticateRequest.ts`        | Authenticate Request         |

The file name and primary export remain consistent throughout the project.

---

## Public APIs

Reusable packages expose only their intended public interfaces.

For example,

```
@repo/shared-auth
```

exports:

- `createToken`
- `verifyToken`
- `AuthPayload`

while implementation details remain internal to the package.

Applications interact with the package through its public API rather than individual implementation files.

---

## Overall Organizational Hierarchy

This project follows the following organizational hierarchy.

```
Workspace
│
├── Applications
│   ├── Domains (Folders)
│   │   ├── Source Files
│   │   └── Primary Concepts
│   │
│   └── Internal Implementation
│
└── Shared Packages
    ├── Public API
    └── Internal Implementation
```

Each level introduces a larger organizational boundary while preserving the same engineering principles of clear ownership and single responsibility.

---

# Engineering Checklist

Before introducing a new file, folder, or package, verify the following.

## Source Files

- Does the file have one primary responsibility?
- Does it expose one primary export?
- Does the file name match the primary export?
- Would another developer immediately understand why the file exists?

---

## Folders

- Does the folder represent one domain?
- Are all files inside closely related?
- Would another developer understand the folder's purpose from its name?

---

## Modules

- Does the module expose a clear public API?
- Are implementation details hidden?
- Can internal implementation change without affecting consumers?

---

## Packages

- Does the package represent reusable functionality?
- Is its public API intentionally designed?
- Are consumers prevented from depending on implementation details?

---

## General Questions

Before adding new code, ask yourself:

- Does this belong in an existing domain?
- Am I introducing a new primary concept?
- Am I increasing cohesion?
- Am I reducing coupling?
- Will another developer easily discover this code?
- Will this organization still make sense six months from now?

If the answer to any of these questions is **No**, reconsider the design before introducing additional complexity.

---

# Evolution

The following organizational principles were adopted during the development of this project.

| Decision                                                  | Reason                                                  |
| --------------------------------------------------------- | ------------------------------------------------------- |
| One primary export per file                               | Creates predictable ownership.                          |
| File names match primary exports                          | Improves discoverability.                               |
| Files represent one primary concept                       | Applies SRP at the file level.                          |
| Folders organize by domain                                | Improves navigation and cohesion.                       |
| Modules expose public APIs                                | Creates stable architectural boundaries.                |
| Internal implementation remains private                   | Reduces coupling and simplifies refactoring.            |
| Shared packages expose functionality through barrel files | Defines clear public interfaces for workspace packages. |

These conventions were established to make the codebase easier to understand, easier to maintain, and easier to scale as the project grows.

---

# Key Takeaways

- Organize files by responsibility rather than convenience.
- Every source file should own one primary concept.
- File names should match their primary exports.
- Split files when they begin representing multiple responsibilities.
- Organize folders by domain rather than implementation.
- Expose stable public APIs and hide implementation details.
- Use barrel files to define package-level public interfaces.
- Design project structure so that developers can predict where functionality belongs before searching for it.
- Consistency is more valuable than personal preference.
- Good organization reduces cognitive load and improves long-term maintainability.
