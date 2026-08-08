# Record<K, T>

## Motivation

Applications often need objects whose property names are **not fixed**.

For example,

- User permissions
- Feature flags
- API endpoint configurations
- Event handlers
- Localization strings
- Theme colors
- Role mappings

Consider a permission system.

Instead of writing

```ts
interface Permissions {
  read: boolean;
  write: boolean;
  delete: boolean;
}
```

Suppose permissions are dynamic.

Tomorrow we may add

```text
share

download

invite

manageRoles
```

Creating interfaces manually quickly becomes difficult to maintain.

TypeScript provides `Record<K, T>` to model this pattern.

---

# What is Record?

`Record<K, T>` creates an object type whose

- keys are of type `K`
- values are of type `T`

Think of it as

```
Key

↓

Value

↓

Key

↓

Value

↓

Key

↓

Value
```

Every key has the same value type.

---

# Syntax

```ts
Record<Keys, ValueType>;
```

Example

```ts
Record<string, number>;
```

means

```
Any string key

↓

number value
```

---

# Basic Example

```ts
type Scores = Record<string, number>;
```

Produces

```ts
{
    [key: string]: number;
}
```

Example

```ts
const scores: Scores = {
  Alice: 95,
  Bob: 82,
  Charlie: 100,
};
```

Every property value must be

```ts
number;
```

---

# Visual Representation

```
Record<string, number>

↓

──────────────────────

Alice     → 95

Bob       → 82

Charlie   → 100

David     → 76

──────────────────────
```

Any string key is allowed.

Every value must be a number.

---

# Another Example

```ts
type UserLookup = Record<UserId, User>;
```

Produces

```
UserId

↓

User
```

Example

```ts
{
    "user-1": User,

    "user-2": User,

    "user-3": User
}
```

Think of it as a dictionary.

---

# Scribbler Example

Suppose Scribbler supports multiple tools.

```ts
type ToolName = "pen" | "eraser" | "rectangle" | "circle";
```

Each tool has a keyboard shortcut.

```ts
type ToolShortcuts = Record<ToolName, string>;
```

Produces

```ts
{
  pen: string;

  eraser: string;

  rectangle: string;

  circle: string;
}
```

Example

```ts
const shortcuts = {
  pen: "P",

  eraser: "E",

  rectangle: "R",

  circle: "C",
};
```

---

# Another Scribbler Example

Suppose every participant has a cursor.

```ts
type CursorMap = Record<UserId, CursorPosition>;
```

Produces

```
UserId

↓

CursorPosition
```

Example

```ts
{
    user1: {
        x: 100,
        y: 250,
    },

    user2: {
        x: 80,
        y: 450,
    }
}
```

---

# How Record Works Internally

TypeScript roughly implements Record like this.

```ts
type Record<K extends keyof any, T> = {
  [P in K]: T;
};
```

Let's understand it.

---

## K

Represents the keys.

Example

```ts
"read" | "write" | "delete";
```

---

## T

Represents the value type.

Example

```ts
boolean;
```

---

## Mapped Type

```
[P in K]
```

means

For every key,

create a property.

---

## T

Assign the same value type.

Result

```ts
{
    read: boolean;

    write: boolean;

    delete: boolean;
}
```

---

# Record vs Interface

Instead of

```ts
interface Permissions {
  read: boolean;

  write: boolean;

  delete: boolean;
}
```

you can write

```ts
type Permission = "read" | "write" | "delete";

type Permissions = Record<Permission, boolean>;
```

Now adding

```ts
"share";
```

automatically updates the object.

---

# Record vs Map

Many developers confuse

```
Record
```

with

```
Map
```

They are completely different.

### Record

- Compile-time type
- Plain JavaScript object
- Keys are strings, numbers, or symbols
- No runtime methods

Example

```ts
Record<string, number>;
```

---

### Map

- JavaScript runtime object
- Provides methods
- Can use objects as keys

Example

```ts
Map<UserId, User>;
```

---

# When Should You Use Record?

Use Record for

- lookup tables
- permission maps
- feature flags
- event handlers
- API registries
- command dispatchers
- localization dictionaries
- theme configuration
- caching

---

# Common Mistakes

## ❌ Using Record for Everything

Not every object should be a Record.

If the object has fixed properties,

an interface is usually clearer.

---

## ❌ Forgetting Every Key Must Exist

Suppose

```ts
type Role = "admin" | "user";
```

Then

```ts
Record<Role, number>;
```

requires

```ts
{
  admin: 1;
}
```

❌ Error

Because

```ts
user;
```

is missing.

Correct

```ts
{
    admin: 1,

    user: 2,
}
```

---

## ❌ Confusing Record with Dictionary Syntax

These are equivalent.

```ts
Record<string, number>;
```

and

```ts
{
    [key: string]: number;
}
```

`Record` is simply easier to read.

---

# Advantages

- Eliminates repetitive interfaces
- Very expressive
- Excellent for lookup tables
- Works perfectly with union types
- Keeps keys synchronized

---

# Relationship with Other Utility Types

Previous utility types transformed existing objects.

```
Partial

↓

Modify properties
```

```
Required

↓

Modify properties
```

```
Pick

↓

Select properties
```

```
Omit

↓

Remove properties
```

`Record` is different.

It creates a completely new object type from

- a set of keys
- one value type

---

# Scribbler Examples

Permission System

```ts
type PermissionMap = Record<Permission, boolean>;
```

---

Cursor Positions

```ts
type CursorMap = Record<UserId, CursorPosition>;
```

---

Message Handlers

```ts
type HandlerMap = Record<MessageType, MessageHandler>;
```

---

Feature Flags

```ts
type FeatureFlags = Record<FeatureName, boolean>;
```

---

# Key Takeaways

- `Record<K, T>` creates an object type from keys and a value type.
- Every key has the same value type.
- It is implemented using mapped types.
- It is ideal for lookup tables and dictionaries.
- It is different from JavaScript's `Map`.
- It works especially well with union types.
- It is heavily used in large TypeScript codebases for configuration, registries, permissions, and event dispatching.
