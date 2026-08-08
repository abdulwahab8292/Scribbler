# Pick<T, K>

## Motivation

In many situations, an application only needs a subset of an existing type.

Consider the following interface.

```ts
interface User {
  id: UserId;
  firstName: string;
  lastName: string;
  email: EmailAddress;
  phoneNumber: PhoneNumber;
  passwordHash: string;
}
```

Different parts of the application require different views of the same object.

For example,

Authentication only needs

```ts
email;
passwordHash;
```

A profile page needs

```ts
firstName;
lastName;
email;
```

A leaderboard may only need

```ts
id;
firstName;
```

Creating separate interfaces for every variation leads to duplicated code.

TypeScript provides `Pick<T, K>` to solve this problem.

---

# What is Pick?

`Pick<T, K>` creates a new type by selecting specific properties from an existing type.

Original

```ts
interface User {
  id: UserId;
  firstName: string;
  lastName: string;
  email: EmailAddress;
  passwordHash: string;
}
```

Applying

```ts
type PublicUser = Pick<User, "id" | "firstName" | "lastName">;
```

Produces

```ts
{
  id: UserId;
  firstName: string;
  lastName: string;
}
```

Notice

- no property types change
- selected properties remain unchanged
- all unselected properties disappear

---

# Visual Representation

```
                User

──────────────────────────────────

id

firstName

lastName

email

passwordHash

            │
            │ Pick
            ▼

          PublicUser

──────────────────────────────────

id

firstName

lastName
```

---

# Syntax

```ts
Pick<Type, Keys>;
```

where

```
Type
```

is the original type

and

```
Keys
```

is a union of property names.

Example

```ts
Pick<User, "id" | "email">;
```

---

# Real-world Example

Suppose Scribbler exposes

```
GET /users/me
```

Internally

```ts
interface User {
  id: UserId;
  email: EmailAddress;
  passwordHash: string;
  refreshToken: string;
  firstName: string;
  lastName: string;
}
```

The API should never expose

```
passwordHash

refreshToken
```

Instead

```ts
type PublicUser = Pick<User, "id" | "email" | "firstName" | "lastName">;
```

Now the compiler guarantees that sensitive fields cannot accidentally appear.

---

# Another Scribbler Example

Suppose a room contains

```ts
interface Room {
  roomId: RoomId;
  ownerId: UserId;
  participants: Participant[];
  whiteboard: WhiteboardState;
  createdAt: Date;
}
```

A room list page only needs

```ts
roomId;

ownerId;

createdAt;
```

Instead of another interface,

write

```ts
type RoomSummary = Pick<Room, "roomId" | "ownerId" | "createdAt">;
```

---

# How Pick Works Internally

TypeScript roughly implements Pick like this.

```ts
type Pick<T, K extends keyof T> = {
  [P in K]: T[P];
};
```

Let's understand every part.

---

## keyof T

Produces every property name.

```ts
interface User {
  id: UserId;
  email: EmailAddress;
}
```

```
keyof User

↓

"id"

|

"email"
```

---

## K extends keyof T

This is a generic constraint.

It means

> K must be one of the properties of T.

Example

Correct

```ts
Pick<User, "id">;
```

Wrong

```ts
Pick<User, "salary">;
```

The compiler reports

```
Property "salary" does not exist.
```

This makes `Pick` type-safe.

---

## Mapped Type

```
[P in K]
```

means

For every selected property,

copy it into the new type.

---

## T[P]

Means

> Use exactly the same property type from the original object.

If

```ts
email: EmailAddress;
```

then

```ts
email;
```

will remain

```ts
EmailAddress;
```

---

# When Should You Use Pick?

Use `Pick` whenever

- building API responses
- creating DTOs
- exposing public views
- hiding sensitive data
- creating lightweight models
- selecting only necessary information

---

# When NOT to Use Pick

Do not use `Pick` when almost every property is required.

Example

```ts
interface User {
    20 properties
}
```

If you need

```
18
```

of them,

using

```ts
Pick;
```

becomes difficult to read.

In that case,

`Omit` is usually the better choice.

---

# Common Mistakes

## ❌ Creating Duplicate Interfaces

Instead of

```ts
interface UserSummary {
  id: UserId;
  firstName: string;
}
```

prefer

```ts
type UserSummary = Pick<User, "id" | "firstName">;
```

This automatically stays synchronized with `User`.

---

## ❌ Picking Non-existent Properties

Wrong

```ts
Pick<User, "salary">;
```

The compiler immediately reports an error.

---

# Advantages

- Eliminates duplicate interfaces
- Improves maintainability
- Automatically stays synchronized
- Hides unnecessary information
- Creates lightweight domain views

---

# Relationship with Partial

```
Partial

↓

Changes properties
```

```
Pick

↓

Selects properties
```

They solve different problems.

---

# Relationship with Required

```
Required

↓

Makes every property required
```

```
Pick

↓

Chooses which properties exist
```

---

# Limitations

`Pick` copies properties exactly.

It does not

- rename properties
- transform property types
- change optionality

It only selects.

---

# Key Takeaways

- `Pick<T, K>` selects specific properties from an existing type.
- It creates a new type without modifying the original.
- Property types remain unchanged.
- `K` must be a valid property name.
- It is ideal for DTOs, API responses, and public views.
- It eliminates duplicated interfaces and keeps derived types synchronized.
