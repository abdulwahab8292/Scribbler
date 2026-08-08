# Branded Types

## Introduction

Many applications use primitive types such as `string`, `number`, and `boolean` to represent domain concepts.

For example, a collaborative application may use strings to represent:

- User identifiers
- Room identifiers
- Socket identifiers
- Invitation identifiers
- Message identifiers

Although these values are all strings at runtime, they represent completely different concepts within the application.

Using plain primitive types makes it easy to accidentally mix unrelated values.

Branded types solve this problem by introducing semantic meaning to primitive values while preserving their runtime representation.

This document explains what branded types are, why they exist, and how they are used throughout Scribbler.

---

# Why Primitive Types Are Not Enough

Consider the following type aliases.

```ts
type UserId = string;

type RoomId = string;
```

At first glance, these appear to represent different types.

However, they are only aliases.

To TypeScript, both are exactly the same.

```ts
const userId: UserId = "user-123";

const roomId: RoomId = userId;
```

This code compiles successfully.

Why?

Because both aliases ultimately resolve to the same primitive type.

```ts
string;
```

The compiler has no way to distinguish one identifier from another.

As applications grow larger, this increases the likelihood of accidentally passing the wrong identifier into a function.

---

# The Problem

Suppose we have the following function.

```ts
function getRoom(roomId: RoomId) {}
```

Now imagine another part of the application.

```ts
const userId: UserId = "user-123";

getRoom(userId);
```

This should clearly be an error.

A user identifier should never be accepted where a room identifier is expected.

Unfortunately, TypeScript accepts it because both types are simply strings.

The compiler cannot understand the semantic meaning of each identifier.

---

# Understanding Type Aliases

A common misconception is that type aliases create entirely new types.

For example:

```ts
type UserId = string;
```

Many developers assume this creates a unique type called `UserId`.

It does not.

A type alias is simply another name for an existing type.

The compiler effectively treats the following declarations as identical.

```ts
type UserId = string;

type RoomId = string;
```

Both become:

```ts
string;
```

Consequently, values of one alias can be assigned to another without error.

Type aliases improve readability but do not create stronger type safety.

---

# Structural Typing

TypeScript uses a **structural type system**.

In a structural type system, two types are considered compatible when they have the same structure.

The compiler focuses on the shape of a value rather than its semantic meaning.

For primitive types, the structure is simply the primitive itself.

Consider the following aliases.

```ts
type UserId = string;

type RoomId = string;
```

Although these names describe different concepts, both resolve to the same structure.

```ts
string;
```

From the compiler's perspective, there is no difference between them.

Consequently, this assignment is considered valid.

```ts
const userId: UserId = "user-123";

const roomId: RoomId = userId;
```

The compiler accepts this code because both variables are simply strings.

Structural typing is one of the defining characteristics of TypeScript.

It provides excellent flexibility for general-purpose programming but is less suitable when modeling distinct domain concepts that happen to share the same underlying representation.

---

# Structural Typing in Practice

Structural typing is usually beneficial.

Consider two interfaces.

```ts
interface Point2D {
  x: number;
  y: number;
}

interface Position {
  x: number;
  y: number;
}
```

Although these interfaces have different names, they describe the same structure.

```ts
const point: Point2D = {
  x: 10,
  y: 20,
};

const position: Position = point;
```

This assignment is valid because both objects contain identical properties.

TypeScript intentionally allows this because it promotes interoperability between compatible types.

For most application code, this behavior is desirable.

---

# When Structural Typing Becomes a Problem

While structural typing is useful for objects, it becomes problematic when different domain concepts share the same primitive type.

For example:

```ts
type UserId = string;

type RoomId = string;

type InvitationId = string;

type SocketId = string;
```

Each identifier represents a completely different concept within the application.

However, TypeScript sees them all as:

```ts
string;
```

This means the compiler cannot prevent mistakes such as:

```ts
joinRoom(userId);

deleteInvitation(roomId);

disconnectSocket(invitationId);
```

Although these statements are logically incorrect, they are all valid from the compiler's perspective because every identifier is ultimately just a string.

## As a project grows, these accidental mix-ups become increasingly difficult to detect during development.

# Nominal Typing

Many programming languages support **nominal typing**.

In a nominal type system, two types are considered different simply because they have different names.

For example:

```text
UserId ≠ RoomId
```

even if both are internally represented as strings.

This behavior naturally prevents developers from accidentally mixing unrelated domain concepts.

TypeScript, however, does **not** use nominal typing by default.

Instead, it uses structural typing.

As a result, the following aliases are considered identical.

```ts
type UserId = string;

type RoomId = string;
```

To model domain concepts more accurately, we need a way to simulate nominal typing.

This is exactly what branded types provide.

---

# Branded Types

A branded type combines an existing type with an additional compile-time marker.

Instead of defining an identifier as:

```ts
export type InvitationId = string;
```

we define:

```ts
export type InvitationId = string & {
  readonly __brand: "InvitationId";
};
```

Although this syntax appears unusual at first, it has a simple purpose.

It tells the TypeScript compiler:

> Treat this string as a distinct domain type.

The underlying runtime value is still a string.

Only the compiler sees the additional brand.

---

# Understanding the Syntax

Consider the following declaration.

```ts
export type InvitationId = string & {
  readonly __brand: "InvitationId";
};
```

This definition contains three important parts.

## 1. `string`

```ts
string;
```

The runtime value is still a normal JavaScript string.

For example:

```ts
"550e8400-e29b-41d4-a716-446655440000";
```

Nothing changes about how the value is stored or transmitted.

---

## 2. `&`

```ts
string & { ... }
```

The `&` operator is called an **intersection type**.

It combines multiple types into a single type.

Here, it combines:

```ts
string;
```

with

```ts
{
    readonly __brand: "InvitationId";
}
```

The result is a type that behaves like a string while carrying additional compile-time information.

---

## 3. `__brand`

```ts
readonly __brand: "InvitationId";
```

The `__brand` property exists solely to distinguish one branded type from another.

It is not part of the application's business logic.

It is never accessed directly.

Its only purpose is to give the compiler a unique structural signature.

Because every branded type uses a different brand value, TypeScript treats them as different types.

For example:

```ts
type UserId = string & {
  readonly __brand: "UserId";
};

type RoomId = string & {
  readonly __brand: "RoomId";
};
```

Although both are strings, they now have different structures.

## Consequently, they are no longer interchangeable.

# The Brand Does Not Exist at Runtime

One of the most common questions developers ask after seeing branded types is:

> "Strings don't have a `__brand` property. How does this work?"

The answer is:

**They don't.**

The `__brand` property exists only during compilation.

It is used exclusively by the TypeScript compiler to distinguish one type from another.

When the application is compiled into JavaScript, every type definition is removed.

Consider the following branded type.

```ts
export type InvitationId = string & {
  readonly __brand: "InvitationId";
};
```

Now create a value.

```ts
const invitationId: InvitationId =
  "550e8400-e29b-41d4-a716-446655440000" as InvitationId;
```

From TypeScript's perspective, `invitationId` is an `InvitationId`.

However, after compilation, the generated JavaScript becomes:

```js
const invitationId = "550e8400-e29b-41d4-a716-446655440000";
```

Notice that there is no `__brand` property.

The runtime value is simply a normal JavaScript string.

Branding adds **compile-time safety**, not runtime overhead.

---

# Compile-Time vs Runtime

Understanding the difference between compile-time and runtime is essential.

## Compile-Time

Compile-time is the phase during which TypeScript analyzes your source code.

During this phase, the compiler:

- Checks types.
- Reports errors.
- Performs type narrowing.
- Verifies branded types.
- Removes every type annotation.

No JavaScript has executed yet.

Everything exists only for the developer and the compiler.

---

## Runtime

Runtime begins after the JavaScript application starts executing.

At runtime:

- Node.js executes JavaScript.
- Browsers execute JavaScript.
- HTTP requests are processed.
- WebSocket connections are established.
- Database queries are executed.

TypeScript no longer exists.

Only JavaScript remains.

---

# Visualizing the Process

The following diagram illustrates what happens during compilation.

```text
TypeScript Source Code
        │
        ▼
TypeScript Compiler
        │
        ├── Checks types
        ├── Verifies branded identifiers
        ├── Reports compile errors
        └── Removes all type information
        │
        ▼
Generated JavaScript
        │
        ▼
Node.js Runtime
```

The runtime never sees:

- `UserId`
- `RoomId`
- `InvitationId`
- `SocketId`
- `__brand`

These exist only to help the compiler prevent mistakes while you are writing code.

---

# Why This Is Powerful

Because brands disappear after compilation, they provide stronger type safety without affecting performance.

The application stores exactly the same values as before.

For example, both of the following values are identical at runtime.

```ts
const roomId = "room-123";

const invitationId = "550e8400-e29b-41d4-a716-446655440000";
```

Both are ordinary JavaScript strings.

The difference exists only while TypeScript is checking your program.

## This allows developers to model rich domain concepts without introducing additional runtime objects or memory overhead.

# Creating Branded Values

After introducing branded types, a natural question arises:

> If an `InvitationId` is different from a `string`, how do we create one?

Consider the following branded type.

```ts
export type InvitationId = string & {
  readonly __brand: "InvitationId";
};
```

Now suppose we generate an identifier.

```ts
const id = crypto.randomUUID();
```

The type of `id` is:

```ts
string;
```

Attempting to assign it directly produces an error.

```ts
const invitationId: InvitationId = crypto.randomUUID();
```

```
Type 'string' is not assignable to type 'InvitationId'.
```

Why?

Because TypeScript only knows that `crypto.randomUUID()` returns a string.

It has no way to determine that the string represents an `InvitationId`.

---

# Type Assertions

To tell the compiler that a value should be treated as a branded type, we use a **type assertion**.

```ts
const invitationId = crypto.randomUUID() as InvitationId;
```

The `as` keyword tells TypeScript:

> "Treat this value as an `InvitationId`."

Notice that **no runtime conversion occurs**.

The value remains an ordinary string.

Only the compiler changes how it understands the value.

---

# Does `as` Validate the Value?

No.

This is one of the most important concepts to understand.

A type assertion **does not perform validation**.

Consider the following.

```ts
const invitationId = "hello" as InvitationId;
```

TypeScript accepts this code.

However, `"hello"` is clearly not a valid UUID.

The compiler trusts the developer.

A type assertion changes the type, not the value.

---

# Branding Is Not Validation

Branding and validation solve different problems.

Branding answers:

> "What domain concept does this value represent?"

Validation answers:

> "Is this value actually valid?"

For example:

```ts
const invitationId = crypto.randomUUID() as InvitationId;
```

Branding says:

> This value represents an invitation identifier.

It does **not** verify:

- UUID format
- Existence in the database
- Expiration
- Authorization

Those responsibilities belong elsewhere.

---

# Think of Branding as a Label

Imagine several identical boxes.

```
┌──────────────┐
│ String       │
└──────────────┘

┌──────────────┐
│ String       │
└──────────────┘

┌──────────────┐
│ String       │
└──────────────┘
```

Without labels, they all look identical.

Branding simply attaches a label.

```
┌──────────────────────┐
│ String               │
│                      │
│ Label: UserId        │
└──────────────────────┘

┌──────────────────────┐
│ String               │
│                      │
│ Label: RoomId        │
└──────────────────────┘

┌──────────────────────┐
│ String               │
│                      │
│ Label: InvitationId  │
└──────────────────────┘
```

The contents remain the same.

Only the compiler recognizes the labels.

---

# Key Takeaways

- A branded type cannot be created directly from a plain string.
- Type assertions (`as`) tell TypeScript to treat a value as a branded type.
- Type assertions do **not** validate data.
- Branding improves compile-time safety but does not replace runtime validation.
- Validation and branding serve different purposes and should not be confused.

---

# Factory Functions

While type assertions are necessary to create branded values, scattering `as` throughout the codebase is discouraged.

Consider the following.

```ts
const roomId = crypto.randomUUID() as RoomId;

const invitationId = crypto.randomUUID() as InvitationId;

const socketId = crypto.randomUUID() as SocketId;
```

Although this works, it has several disadvantages.

- Branding logic is duplicated.
- Every developer must remember the correct assertion.
- Changing the implementation later becomes more difficult.
- The codebase becomes filled with repetitive `as` expressions.

Instead, branded values should be created through dedicated factory functions.

---

# Creating a Factory Function

Rather than writing:

```ts
const invitationId = crypto.randomUUID() as InvitationId;
```

we encapsulate the branding logic.

```ts
export function createInvitationId(): InvitationId {
  return crypto.randomUUID() as InvitationId;
}
```

Now creating a new identifier becomes:

```ts
const invitationId = createInvitationId();
```

The implementation details remain hidden.

---

# Converting Existing Values

Sometimes an identifier already exists.

For example, it may have been retrieved from:

- a database
- an HTTP request
- a JWT
- another internal service

In these situations we are not generating a new identifier.

Instead, we are converting an existing value into its corresponding branded type.

```ts
export function toInvitationId(value: string): InvitationId {
  return value as InvitationId;
}
```

Usage:

```ts
const invitationId = toInvitationId(request.params.invitationId);
```

The function communicates intent more clearly than a scattered type assertion.

---

# Why Factory Functions Are Preferred

Factory functions provide a single location where branded values are created.

This offers several advantages.

## Centralized Logic

If the implementation changes, only one function must be updated.

Every caller automatically benefits from the change.

---

## Improved Readability

Compare the following.

Without a factory function:

```ts
const roomId = crypto.randomUUID() as RoomId;
```

With a factory function:

```ts
const roomId = createRoomId();
```

The second example communicates the developer's intent immediately.

---

## Easier Refactoring

Suppose Scribbler eventually changes from UUIDs to ULIDs.

Without factory functions, every occurrence of

```ts
crypto.randomUUID();
```

must be replaced.

With factory functions, only the implementation changes.

```ts
export function createRoomId(): RoomId {
  return ulid() as RoomId;
}
```

No calling code needs to change.

---

## Consistent Identifier Creation

Every identifier follows the same pattern.

```ts
createUserId();

createRoomId();

createSocketId();

createInvitationId();

createBoardId();
```

This consistency improves discoverability and reduces cognitive load throughout the codebase.

---

# Scribbler Convention

Every branded identifier should provide:

- A branded type.
- A factory function for creating new identifiers.
- A conversion function for existing values when appropriate.

Example:

```ts
export type InvitationId = string & {
  readonly __brand: "InvitationId";
};

export function createInvitationId(): InvitationId {
  return crypto.randomUUID() as InvitationId;
}

export function toInvitationId(value: string): InvitationId {
  return value as InvitationId;
}
```

## This pattern keeps branding logic centralized while exposing a clean and consistent API to the rest of the application.

# Best Practices

Branded types are a powerful modeling tool, but they should be used deliberately.

The goal of branding is to represent important domain concepts more accurately, not to replace every primitive type in the application.

The following guidelines are used throughout Scribbler.

---

# Brand Domain Identifiers

Brand values that uniquely identify entities within the domain.

Examples include:

```ts
UserId;

RoomId;

SocketId;

InvitationId;

BoardId;

MessageId;
```

These identifiers frequently move throughout the application.

Branding prevents them from being accidentally interchanged.

---

# Do Not Brand Ordinary Values

Not every string should become a branded type.

For example:

```ts
const firstName: string;

const city: string;

const description: string;

const title: string;
```

These values do not represent unique domain concepts.

Using branded types here would add unnecessary complexity without improving safety.

---

# Do Not Confuse Branding with Validation

Branding answers:

> "What does this value represent?"

Validation answers:

> "Is this value valid?"

These are different responsibilities.

For example:

```ts
const email = emailSchema.parse(request.email);
```

Zod validates the email.

After validation, the value may be represented using a domain type such as:

```ts
EmailAddress;
```

Branding never replaces runtime validation.

---

# Keep Branding Centralized

Avoid scattering type assertions throughout the codebase.

Instead of:

```ts
const roomId = crypto.randomUUID() as RoomId;
```

prefer:

```ts
const roomId = createRoomId();
```

Centralizing branding makes the code easier to maintain and reduces duplication.

---

# Brand Concepts, Not Implementations

A branded type should represent a business concept rather than a technical implementation.

Good examples:

```ts
UserId;

RoomId;

InvitationId;
```

Poor examples:

```ts
UuidString;

DatabaseKey;

PrimaryKey;
```

The domain should drive the naming of branded types.

---

# Keep Runtime Objects Simple

Remember that branding exists only during compilation.

At runtime:

```ts
RoomId;

InvitationId;

UserId;
```

are all ordinary JavaScript strings.

Branding should never influence runtime logic or application behavior.

Its purpose is to improve developer experience and compile-time safety.

---

# Scribbler Convention

Throughout Scribbler, every domain identifier follows the same pattern.

```ts
export type RoomId = string & {
  readonly __brand: "RoomId";
};
```

```ts
export function createRoomId(): RoomId {
  return crypto.randomUUID() as RoomId;
}
```

This convention provides:

- Stronger compile-time safety.
- Consistent identifier creation.
- Clear domain modeling.
- Easier long-term maintenance.

## All identifiers in the application should follow this pattern whenever they represent distinct domain concepts.

# Key Takeaways

- Type aliases do not create new types; they only provide new names for existing types.
- TypeScript uses structural typing, so aliases of the same primitive type remain interchangeable.
- Branded types simulate nominal typing by attaching a compile-time-only marker.
- Branding improves compile-time safety without affecting runtime performance.
- The `__brand` property exists only for the TypeScript compiler and is removed during compilation.
- Branding does not validate values and should never replace runtime validation.
- Factory functions provide a clean and consistent way to create branded identifiers.
- Brand important domain concepts, not every primitive value.
- Scribbler uses branded identifiers to model the domain more accurately and prevent accidental misuse of identifiers.
