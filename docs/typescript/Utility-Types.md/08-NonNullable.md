# NonNullable<T>

## Motivation

Many applications work with values that may be absent.

For example,

A user may not have uploaded a profile picture.

```ts
interface User {
  profilePicture: string | null;
}
```

A search operation may return nothing.

```ts
type SearchResult = User | null;
```

An API may return

```ts
string | undefined;
```

Working with nullable values is common.

However,

after validation,

we often know that the value **must exist**.

Instead of creating another type manually,

TypeScript provides `NonNullable<T>`.

---

# What is NonNullable?

`NonNullable<T>` creates a new type by removing

- `null`
- `undefined`

from a type.

Original

```ts
type UserName = string | null | undefined;
```

Applying

```ts
type ValidUserName = NonNullable<UserName>;
```

Produces

```ts
string;
```

The nullable values disappear.

---

# Visual Representation

```
UserName

──────────────────────

string

null

undefined

        │
        │ NonNullable
        ▼

ValidUserName

──────────────────────

string
```

---

# Syntax

```ts
NonNullable<Type>;
```

Example

```ts
type SafeString = NonNullable<string | null | undefined>;
```

Produces

```ts
string;
```

---

# Basic Examples

## Example 1

```ts
type Value = number | null;
```

Applying

```ts
NonNullable<Value>;
```

Produces

```ts
number;
```

---

## Example 2

```ts
type Value = boolean | undefined;
```

Produces

```ts
boolean;
```

---

## Example 3

```ts
type Value = Date | null | undefined;
```

Produces

```ts
Date;
```

---

# Scribbler Example

Suppose a guest session optionally stores

```ts
interface GuestSession {
  invitationId: InvitationId | null;
}
```

Before joining a room,

the invitation is validated.

After validation,

the invitation must exist.

Instead of repeatedly writing

```ts
InvitationId;
```

you may derive

```ts
type ValidInvitationId = NonNullable<GuestSession["invitationId"]>;
```

Produces

```ts
InvitationId;
```

---

# Another Scribbler Example

Suppose

```ts
interface Room {
  ownerId: UserId | null;
}
```

During initialization,

the room may temporarily have no owner.

After creation,

the owner must exist.

```ts
type RoomOwner = NonNullable<Room["ownerId"]>;
```

Produces

```ts
UserId;
```

---

# How NonNullable Works Internally

This utility is surprisingly simple.

TypeScript roughly implements it like this.

```ts
type NonNullable<T> = Exclude<T, null | undefined>;
```

Notice

It does not introduce a new concept.

It simply reuses

```ts
Exclude;
```

which you've already learned.

---

# Visualizing the Implementation

```
string

|

null

|

undefined

        │
        │ Exclude
        ▼

string
```

That's literally what `NonNullable` does.

---

# Why not use Exclude directly?

You certainly can.

```ts
type Name = Exclude<string | null | undefined, null | undefined>;
```

However,

```ts
NonNullable<Name>;
```

communicates intent much better.

When another developer reads

```ts
NonNullable<User>;
```

they immediately understand

> Remove nullable values.

The code becomes more expressive.

---

# Relationship with Strict Null Checks

When

```json
"strictNullChecks": true
```

is enabled,

TypeScript treats

```ts
null;
```

and

```ts
undefined;
```

as separate types.

This makes

```ts
NonNullable;
```

particularly useful.

Without strict null checking,

its usefulness is greatly reduced.

---

# Real-world Examples

## API Response

```ts
type ApiUser = User | null;
```

After validation

```ts
type ExistingUser = NonNullable<ApiUser>;
```

Produces

```ts
User;
```

---

## DOM

```ts
const button = document.querySelector("button");
```

Type

```ts
HTMLButtonElement | null;
```

After ensuring it exists,

```ts
type Button = NonNullable<typeof button>;
```

Produces

```ts
HTMLButtonElement;
```

---

## Database

```ts
type DbUser = User | null;
```

After checking

```ts
if (!user) {
    ...
}
```

the remaining type becomes

```ts
User;
```

This is exactly the same concept.

---

# When Should You Use NonNullable?

Use it whenever

- removing nullable values
- representing validated data
- creating safer APIs
- deriving domain types
- expressing intent clearly

---

# When NOT to Use NonNullable

Do not use it instead of runtime validation.

Wrong

```ts
type User = NonNullable<ApiUser>;
```

This does **not**

guarantee that the runtime value is not null.

You must still perform validation.

---

# Common Mistakes

## ❌ Assuming NonNullable Checks Values

Wrong

```ts
const user = apiResponse as NonNullable<ApiUser>;
```

This only changes the compile-time type.

No runtime check occurs.

---

## ❌ Using NonNullable Everywhere

Nullable values often represent real business rules.

For example,

```ts
middleName;

profilePicture;

deletedAt;
```

These values may legitimately be null.

Removing nullability may produce incorrect domain models.

---

# Advantages

- Removes nullable values
- Improves readability
- Expresses intent clearly
- Built on top of Exclude
- Eliminates repetitive union definitions

---

# Relationship with Exclude

Internally,

```ts
NonNullable<T>;
```

is equivalent to

```ts
Exclude<T, null | undefined>;
```

It is simply a specialized version of `Exclude`.

---

# Relationship with Type Narrowing

Consider

```ts
const user = getUser();
```

Type

```ts
User | null;
```

After

```ts
if (user === null) {
  return;
}
```

TypeScript automatically narrows

```ts
user;
```

to

```ts
User;
```

This runtime narrowing is conceptually the same as

```ts
NonNullable<User | null>;
```

except that it happens automatically through control flow analysis.

---

# Scribbler Examples

Validated Invitation

```ts
type Invitation = NonNullable<GuestSession["invitationId"]>;
```

---

Validated Owner

```ts
type Owner = NonNullable<Room["ownerId"]>;
```

---

Validated WebSocket

```ts
type Socket = NonNullable<Connection["socket"]>;
```

---

# Key Takeaways

- `NonNullable<T>` removes `null` and `undefined` from a type.
- It is implemented using `Exclude<T, null | undefined>`.
- It affects only compile-time types.
- It does not perform runtime validation.
- It works best with `strictNullChecks`.
- It is ideal for representing values that have already been validated.
