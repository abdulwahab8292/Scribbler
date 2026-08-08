# Partial<T>

## Motivation

In many situations, we don't need every property of an object.

Consider the following interface.

```ts
interface User {
  id: UserId;
  firstName: string;
  lastName: string;
  email: EmailAddress;
}
```

Suppose a user wants to update only their first name.

```ts
{
  firstName: "Sonu";
}
```

Requiring every property would be inconvenient.

```ts
{
    id: ...
    firstName: ...
    lastName: ...
    email: ...
}
```

The user is not changing those fields.

TypeScript provides the `Partial<T>` utility type to solve this problem.

---

# What is Partial?

`Partial<T>` creates a new type in which **every property becomes optional**.

Original

```ts
interface User {
  id: UserId;
  firstName: string;
  lastName: string;
  email: EmailAddress;
}
```

Applying `Partial`

```ts
type PartialUser = Partial<User>;
```

Produces

```ts
{
    id?: UserId;
    firstName?: string;
    lastName?: string;
    email?: EmailAddress;
}
```

Notice that

- no property is removed
- no property's type changes
- every property simply becomes optional

---

# Visual Representation

```
                User
──────────────────────────────────────
id          required
firstName   required
lastName    required
email        required

            │
            │ Partial<T>
            ▼

             Partial<User>

──────────────────────────────────────
id          optional
firstName   optional
lastName    optional
email        optional
```

---

# Syntax

```ts
Partial<Type>;
```

Example

```ts
type UpdateUser = Partial<User>;
```

---

# Real-world Example

Suppose Scribbler exposes an endpoint

```
PATCH /users/profile
```

A user may update

- first name
- last name
- phone number

They might update only one field.

```ts
{
  firstName: "John";
}
```

or

```ts
{
  phoneNumber: "9876543210";
}
```

Creating

```ts
interface UpdateProfileRequest {
  firstName?: string;
  lastName?: string;
  phoneNumber?: PhoneNumber;
}
```

works,

but duplicates knowledge.

Instead

```ts
type UpdateProfileRequest = Partial<User>;
```

The compiler automatically keeps it synchronized with `User`.

---

# How Partial Works Internally

TypeScript roughly implements `Partial` like this.

```ts
type Partial<T> = {
  [K in keyof T]?: T[K];
};
```

Let's understand each part.

---

## keyof T

Produces all property names.

```ts
interface User {
  id: UserId;
  firstName: string;
  email: EmailAddress;
}
```

```
keyof User

↓

"id"

|

"firstName"

|

"email"
```

---

## Mapped Types

```
[K in keyof T]
```

means

> Iterate over every property of the object.

Think of it as

```
for every property

↓

create a new property
```

---

## ?

The question mark

```ts
?
```

makes every property optional.

So

```ts
id: UserId;
```

becomes

```ts
id?: UserId
```

---

# Scribbler Example

Suppose a room has

```ts
interface RoomSettings {
  roomName: string;
  isPublic: boolean;
  allowGuests: boolean;
  maxParticipants: number;
}
```

A room owner changes only

```ts
allowGuests;
```

Instead of

```ts
interface UpdateRoomSettings {
  roomName?: string;
  isPublic?: boolean;
  allowGuests?: boolean;
  maxParticipants?: number;
}
```

write

```ts
type UpdateRoomSettings = Partial<RoomSettings>;
```

Much cleaner.

---

# When Should You Use Partial?

Use `Partial` whenever

- updating resources
- PATCH requests
- configuration overrides
- optional initialization
- testing mocks
- default configuration

---

# When NOT to Use Partial

Avoid using `Partial` when every field is required.

Example

```ts
SignupRequest;
```

should require

- email
- password

Making them optional

```ts
Partial<SignupRequest>;
```

would allow

```ts
{
}
```

which is invalid.

---

# Common Mistakes

## ❌ Using Partial for Validation

Wrong

```ts
type Signup = Partial<User>;
```

Signup requires information.

Nothing should be optional.

---

## ❌ Using Partial Everywhere

Not every object should be optional.

Only use it when the domain actually allows missing fields.

---

# Advantages

- Eliminates duplicated interfaces
- Automatically stays synchronized
- Easier maintenance
- Better readability
- Less boilerplate

---

# Limitations

`Partial` only affects the **first level**.

Example

```ts
interface User {
  profile: {
    city: string;
  };
}
```

```
Partial<User>
```

produces

```ts
{
    profile?: {
        city: string;
    };
}
```

Notice

```ts
city;
```

is still required.

Only

```ts
profile;
```

became optional.

This is called a **shallow transformation**.

---

# Key Takeaways

- `Partial<T>` makes every property optional.
- It creates a new type without modifying the original.
- It is implemented using mapped types.
- It is ideal for update operations.
- It should not replace proper validation.
- It performs only a shallow transformation.
