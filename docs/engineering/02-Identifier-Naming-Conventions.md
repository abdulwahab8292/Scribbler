# Identifier Naming Conventions

## Introduction

Every software system is built from identifiers.

Classes, interfaces, functions, variables, properties, packages, and folders communicate the structure and intent of a codebase through their names.

Choosing meaningful names is only one aspect of writing maintainable software. Equally important is using consistent naming conventions so that the purpose and category of an identifier can often be recognized before reading its implementation.

This document defines the identifier naming conventions followed throughout this project. These conventions establish a common engineering language that improves readability, reduces ambiguity, simplifies navigation, and keeps the codebase consistent.

---

# Why Naming Conventions Matter

Good naming conventions provide visual cues that help developers understand code quickly.

Consider the following identifiers:

```ts
RoomManager;
roomManager;

Participant;
participant;

UserId;
userId;
```

Even without reading their definitions, an experienced developer can reasonably infer that:

- `RoomManager` is likely a class.
- `roomManager` is an instance of that class.
- `Participant` is a type definition.
- `participant` is a runtime object implementing that type.
- `UserId` is a type alias.
- `userId` is an actual runtime value.

This immediate recognition reduces cognitive load and allows developers to focus on understanding business logic instead of interpreting naming styles.

---

# Naming Styles Used in This Project

This project adopts four primary naming conventions.

| Naming Style         | Example         | Used For                                              |
| -------------------- | --------------- | ----------------------------------------------------- |
| **PascalCase**       | `RoomManager`   | Classes, Interfaces, Type Aliases, Enums, Union Types |
| **camelCase**        | `roomManager`   | Variables, Functions, Methods, Parameters, Properties |
| **kebab-case**       | `shared-auth`   | Workspace Packages                                    |
| **UPPER_SNAKE_CASE** | `MAX_ROOM_SIZE` | Compile-time Constants                                |

Every identifier belongs to one of these categories.

Choosing the correct naming style is just as important as choosing a meaningful name.

---

# Engineering Rule

Before naming any identifier, ask two questions:

1. **What kind of identifier am I creating?**
2. **What responsibility does it represent?**

The first question determines the naming convention.

The second determines the identifier itself.

Examples:

Creating a class?

→ Use **PascalCase**

Creating a variable?

→ Use **camelCase**

Creating a package?

→ Use **kebab-case**

Creating a constant?

→ Use **UPPER_SNAKE_CASE**

> **Engineering Principle**
>
> Determine the identifier's category before choosing its name.

---

# PascalCase

PascalCase is used for identifiers that define reusable **types** rather than runtime values.

These identifiers describe the structure, behavior, or shape of data, but they do not represent objects that exist while the application is executing.

Whenever an identifier defines a blueprint that other parts of the application can instantiate, implement, extend, or reference, PascalCase should be used.

## Used For

- Classes
- Interfaces
- Type Aliases
- Enums
- Union Types

## Examples

```ts
RoomManager;

Participant;

SocketSession;

ParticipantPermissions;

ParticipantRole;

UserId;

RoomId;
```

## Why?

PascalCase immediately communicates that an identifier represents a **type definition** rather than a **runtime value**.

For example:

```ts
interface Participant {}

const participant: Participant = ...
```

Without reading the implementation, a developer can immediately distinguish between:

- `Participant` → Type Definition
- `participant` → Runtime Object

This distinction improves readability and reduces cognitive load while navigating the codebase.

---

# camelCase

camelCase is used for identifiers that exist at runtime.

These identifiers represent executable behavior or actual data stored in memory while the application is running.

Unlike type definitions, runtime identifiers have values that can be created, modified, passed between functions, or destroyed during execution.

## Used For

- Variables
- Functions
- Methods
- Parameters
- Properties

## Examples

```ts
roomManager;

participant;

authenticateRequest();

joinRoom();

socketId;

currentRoomId;

permissions;
```

## Why?

camelCase distinguishes runtime values from their corresponding type definitions.

For example:

```ts
const roomManager = new RoomManager();
```

Here:

- `RoomManager` represents the class.
- `roomManager` represents an instance created from that class.

This visual distinction makes relationships between types and objects immediately recognizable.

The same convention applies throughout the project:

```ts
const participant: Participant = ...
```

Here:

- `Participant` is the interface.
- `participant` is the runtime object.

---

# kebab-case

kebab-case is used for workspace package names.

## Used For

- PNPM Workspace Packages
- Shared Packages

## Examples

```text
shared-auth

shared-errors

shared-types

typescript-config

eslint-config
```

## Why?

The JavaScript and npm ecosystem has standardized on kebab-case for package names.

Following this convention makes package names predictable, readable, and consistent with community standards.

Package names also frequently appear in:

- import statements
- package.json
- URLs
- documentation

Using kebab-case ensures consistency across all of these contexts.

---

# UPPER_SNAKE_CASE

UPPER_SNAKE_CASE is reserved for compile-time constants.

These values are intended to remain unchanged throughout the lifetime of the application.

## Used For

- Global Constants
- Configuration Constants
- Default Limits
- Fixed Values

## Examples

```ts
MAX_ROOM_SIZE;

DEFAULT_TIMEOUT;

JWT_EXPIRATION;
```

## Why?

Using uppercase immediately communicates that a value is constant and should not be modified.

This visual distinction makes constants easy to identify and helps prevent accidental reassignment.

## Although JavaScript allows constants to use any naming convention, this project reserves UPPER_SNAKE_CASE exclusively for values that are truly constant and globally meaningful.

# Quick Reference

The following table summarizes the naming conventions adopted throughout this project.

| I am creating...      | Naming Convention | Example                 |
| --------------------- | ----------------- | ----------------------- |
| Class                 | PascalCase        | `RoomManager`           |
| Interface             | PascalCase        | `Participant`           |
| Type Alias            | PascalCase        | `UserId`                |
| Enum                  | PascalCase        | `ParticipantRole`       |
| Union Type            | PascalCase        | `ParticipantRole`       |
| Variable              | camelCase         | `participant`           |
| Function              | camelCase         | `authenticateRequest()` |
| Method                | camelCase         | `joinRoom()`            |
| Parameter             | camelCase         | `socketId`              |
| Property              | camelCase         | `currentRoomId`         |
| Workspace Package     | kebab-case        | `shared-auth`           |
| Compile-time Constant | UPPER_SNAKE_CASE  | `MAX_ROOM_SIZE`         |

This table serves as a quick reference when introducing new identifiers into the project.

---

# Examples from This Project

The following examples demonstrate how these conventions are applied throughout the codebase.

| Identifier               | Category          | Naming Convention |
| ------------------------ | ----------------- | ----------------- |
| `RoomManager`            | Class             | PascalCase        |
| `roomManager`            | Object Instance   | camelCase         |
| `Participant`            | Interface         | PascalCase        |
| `participant`            | Variable          | camelCase         |
| `SocketSession`          | Interface         | PascalCase        |
| `socketId`               | Property          | camelCase         |
| `currentRoomId`          | Property          | camelCase         |
| `ParticipantPermissions` | Interface         | PascalCase        |
| `ParticipantRole`        | Union Type        | PascalCase        |
| `authenticateRequest()`  | Function          | camelCase         |
| `shared-auth`            | Workspace Package | kebab-case        |
| `shared-errors`          | Workspace Package | kebab-case        |

Following the same conventions throughout the project makes code easier to navigate and reduces the mental effort required to understand new modules.

---

# Common Mistakes

The following mistakes reduce readability and make the codebase inconsistent.

## Mixing PascalCase and camelCase

❌ Incorrect

```ts
const RoomManager = new RoomManager();
```

✔ Correct

```ts
const roomManager = new RoomManager();
```

Types use PascalCase, while runtime objects use camelCase.

---

## Using Unnecessary Abbreviations

❌ Incorrect

```ts
UID;
RID;
Mgr;
Cfg;
AuthReq;
```

✔ Correct

```ts
UserId;
RoomId;
RoomManager;
Configuration;
AuthenticationRequest;
```

Complete words are easier to understand and search for.

---

## Naming by Implementation Instead of Responsibility

❌ Incorrect

```ts
SocketUtilities;
DataHelper;
RoomProcessor;
```

✔ Correct

```ts
SocketManager;
RoomManager;
ParticipantPermissions;
```

Identifiers should describe **what they are responsible for**, not how they are implemented.

---

## Encoding the Data Structure into the Name

❌ Incorrect

```ts
participantMap;
roomArray;
socketList;
```

✔ Correct

```ts
participants;
rooms;
socketSessions;
```

The underlying data structure is already communicated by the type system.

Including implementation details in the identifier increases coupling and makes future refactoring harder.

---

## Using Generic Names

❌ Incorrect

```ts
data;
info;
helper;
object;
temp;
manager2;
```

✔ Correct

```ts
participant;
roomManager;
authenticationResult;
participantPermissions;
```

Identifiers should communicate their purpose without requiring additional context.

---

# Engineering Checklist

Before introducing a new identifier, verify the following:

- Does the name describe the domain rather than the implementation?
- Does the identifier follow the correct naming convention?
- Would another developer understand its purpose immediately?
- Is the name consistent with similar identifiers already present in the project?
- Have unnecessary abbreviations been avoided?
- Does the identifier communicate its responsibility clearly?
- Will the name remain meaningful if the implementation changes?

If any answer is **No**, reconsider the identifier before introducing it into the codebase.

---

# Evolution

The following naming conventions were established during the development of this project.

| Decision                                                    | Reason                                              |
| ----------------------------------------------------------- | --------------------------------------------------- |
| Exported types use PascalCase                               | Distinguishes type definitions from runtime values. |
| Runtime values use camelCase                                | Aligns with JavaScript and TypeScript conventions.  |
| Workspace packages use kebab-case                           | Follows npm ecosystem standards.                    |
| Compile-time constants use UPPER_SNAKE_CASE                 | Makes immutable values immediately recognizable.    |
| Names describe responsibilities rather than implementations | Improves maintainability and reduces coupling.      |

These conventions were adopted to improve consistency, readability, and long-term maintainability across the project.

---

# Key Takeaways

- Determine the category of an identifier before choosing its name.
- Types use **PascalCase**.
- Runtime values and executable behavior use **camelCase**.
- Workspace packages use **kebab-case**.
- Compile-time constants use **UPPER_SNAKE_CASE**.
- Names should describe responsibilities rather than implementation details.
- Consistency is more valuable than personal preference.
- Good naming conventions improve readability, discoverability, and maintainability.
