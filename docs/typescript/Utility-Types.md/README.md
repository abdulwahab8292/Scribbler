# TypeScript Utility Types

## Motivation

As applications grow, types often need to be transformed instead of rewritten.

Consider the following interface.

```ts
interface User {
  id: UserId;
  firstName: string;
  lastName: string;
  email: EmailAddress;
  phoneNumber: PhoneNumber;
}
```

Suppose different parts of the application require slightly different versions of this type.

For example,

A profile update API may allow updating only a few fields.

```ts
{
    firstName?: string;
    lastName?: string;
}
```

A database insert operation may require every field.

```ts
{
  id: UserId;
  firstName: string;
  lastName: string;
  email: EmailAddress;
}
```

An authentication service may only need

```ts
{
  email: EmailAddress;
}
```

Without utility types, each variation would need to be written manually.

This quickly becomes difficult to maintain.

Whenever the original interface changes, every derived interface must also be updated.

TypeScript provides **Utility Types** to solve this problem.

Utility types transform existing types into new ones while keeping them synchronized with the source type.

Instead of rewriting types,

we derive them.

---

# What are Utility Types?

Utility Types are generic types built into TypeScript that transform existing types into new types.

They allow us to

- reuse existing types
- avoid duplication
- keep derived types synchronized
- express intent clearly

Think of utility types as **type transformers**.

```
Original Type
        │
        ▼
Utility Type
        │
        ▼
New Type
```

The original type remains unchanged.

The utility creates a completely new type.

---

# Why are Utility Types Important?

Imagine the following interface.

```ts
interface User {
  id: UserId;
  firstName: string;
  lastName: string;
  email: EmailAddress;
}
```

Now imagine maintaining these manually.

```ts
interface UserSummary {
  id: UserId;
  firstName: string;
}

interface UpdateUser {
  firstName?: string;
  lastName?: string;
}

interface PublicUser {
  firstName: string;
  lastName: string;
}
```

Every time the `User` interface changes,

all derived interfaces must also change.

Utility types eliminate this maintenance burden.

Instead,

they derive new types directly from the original.

---

# Why not create new interfaces?

Creating new interfaces duplicates knowledge.

For example,

```ts
interface User {
  email: EmailAddress;
}
```

Later,

you rename

```ts
email;
```

to

```ts
primaryEmail;
```

Now every manually written interface must also be updated.

With utility types,

the compiler automatically keeps derived types synchronized.

---

# Categories of Utility Types

Utility types generally fall into several categories.

## Property Transformation

Modify existing properties.

Examples

- Partial
- Required
- Readonly

---

## Property Selection

Choose which properties should remain.

Examples

- Pick
- Omit

---

## Union Transformation

Modify union types.

Examples

- Exclude
- Extract
- NonNullable

---

## Function Utilities

Work with function signatures.

Examples

- Parameters
- ReturnType

---

## Class Utilities

Work with class constructors.

Examples

- InstanceType
- ConstructorParameters

---

## Promise Utilities

Work with asynchronous values.

Examples

- Awaited

---

# Utility Types in Scribbler

Scribbler makes extensive use of utility types.

Examples include

```ts
interface AuthPayload extends Omit<RawAuthPayload, "userId"> {
  userId: UserId;
}
```

where `Omit` removes the primitive identifier before replacing it with a branded type.

As Scribbler grows,

utility types will also be used for

- DTOs
- API requests
- API responses
- Repository models
- Permission objects
- Feature flags
- Event payloads

---

# Design Principle

Never duplicate types.

Transform existing types instead.

Doing so

- reduces maintenance
- improves consistency
- increases readability
- prevents synchronization bugs

Throughout this chapter,

we will study each utility type individually,

understand how it works,

when to use it,

and when **not** to use it.
