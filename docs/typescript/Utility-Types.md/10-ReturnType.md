# ReturnType<T>

## Motivation

Functions have two important parts.

- Parameters (inputs)
- Return Type (output)

Consider the following function.

```ts
function createUser(
    firstName: string,
    lastName: string,
): User {
    ...
}
```

Sometimes another part of the application only needs to know what this function returns.

Instead of manually writing

```ts
type CreatedUser = User;
```

we can derive it directly from the function.

If the function's return type changes later,

our derived type automatically updates.

TypeScript provides `ReturnType<T>` for this purpose.

---

# What is ReturnType?

`ReturnType<T>` extracts the return type of a function.

Original

```ts
function add(a: number, b: number): number {
  return a + b;
}
```

Applying

```ts
type Result = ReturnType<typeof add>;
```

Produces

```ts
number;
```

Notice

- parameters disappear
- only the return type remains

---

# Visual Representation

```
Function

──────────────────────────────

(number, number)

↓

number

        │
        │ ReturnType
        ▼

number
```

---

# Syntax

```ts
ReturnType<typeof someFunction>;
```

Notice

```ts
typeof
```

is required because `ReturnType` expects a function type.

---

# Why typeof?

Suppose

```ts
function login() {
    ...
}
```

Wrong

```ts
ReturnType<login>;
```

Correct

```ts
ReturnType<typeof login>;
```

Because

```
login
```

is a value.

```
typeof login
```

is its type.

---

# Basic Example

```ts
function getAge() {
  return 21;
}
```

Applying

```ts
type Age = ReturnType<typeof getAge>;
```

Produces

```ts
number;
```

---

# Another Example

```ts
function createRoom() {
  return {
    roomId: createRoomId(),
    ownerId: createUserId(),
  };
}
```

Applying

```ts
type Room = ReturnType<typeof createRoom>;
```

Produces

```ts
{
  roomId: RoomId;

  ownerId: UserId;
}
```

Notice

we never duplicated the type.

---

# Scribbler Example

Suppose we have

```ts
function createAuthenticatedSocketSession(
    ws: WebSocket,
    userId: UserId,
): AuthenticatedSocketSession {
    ...
}
```

Extracting

```ts
type Session = ReturnType<typeof createAuthenticatedSocketSession>;
```

Produces

```ts
AuthenticatedSocketSession;
```

Now every helper automatically stays synchronized with the factory.

---

# Another Scribbler Example

Suppose

```ts
function createInvitation(
    email: EmailAddress,
): Invitation {
    ...
}
```

Applying

```ts
type Invitation = ReturnType<typeof createInvitation>;
```

Produces

```ts
Invitation;
```

---

# How ReturnType Works Internally

TypeScript roughly implements

```ts
ReturnType;
```

like this.

```ts
type ReturnType<T extends (...args: any[]) => any> = T extends (
  ...args: any[]
) => infer R
  ? R
  : never;
```

Notice

It uses

```ts
infer;
```

just like

```ts
Parameters<T>;
```

---

# Understanding infer

Suppose

```ts
type Fn = (a: number, b: string) => boolean;
```

Now

```ts
Fn extends (...args: any[]) => infer R
```

asks

> "Can you infer the return type?"

TypeScript answers

```ts
R = boolean;
```

Therefore

```ts
ReturnType<Fn>;
```

becomes

```ts
boolean;
```

---

# Visualizing infer

```
(number, string)

↓

boolean

↓

infer

↓

boolean
```

TypeScript automatically discovers the return type.

---

# Parameters vs ReturnType

```
Parameters

↓

Extract Inputs
```

```
ReturnType

↓

Extract Output
```

Together,

they completely describe a function's signature.

---

# Real-world Example

Suppose we write a cache.

```ts
function cache<T extends (...args: any[]) => any>(fn: T) {
  return (...args: Parameters<T>): ReturnType<T> => {
    return fn(...args);
  };
}
```

Notice

```
Parameters<T>
```

preserves the inputs.

```
ReturnType<T>
```

preserves the output.

The wrapper behaves exactly like the original function.

---

# Another Real-world Example

Suppose we wrap API calls.

```ts
function fetchUser() {
  return {
    id: createUserId(),
    name: "Sonu",
  };
}
```

Instead of

```ts
type User = {
  id: UserId;
  name: string;
};
```

derive it.

```ts
type User = ReturnType<typeof fetchUser>;
```

Now both remain synchronized.

---

# When Should You Use ReturnType?

Use ReturnType whenever

- wrapping functions
- decorators
- middleware
- factories
- caching
- proxies
- deriving domain types

---

# When NOT to Use ReturnType

Avoid using it when

the return type is already obvious and unlikely to change.

Sometimes

```ts
type User
```

is clearer than

```ts
ReturnType<typeof createUser>;
```

Use your judgment.

---

# Common Mistakes

## ❌ Forgetting typeof

Wrong

```ts
ReturnType<createUser>;
```

Correct

```ts
ReturnType<typeof createUser>;
```

---

## ❌ Confusing ReturnType with Awaited

Suppose

```ts
async function getUser() {
  return user;
}
```

Then

```ts
ReturnType<typeof getUser>;
```

produces

```ts
Promise<User>;
```

not

```ts
User;
```

To obtain

```ts
User;
```

use

```ts
Awaited<ReturnType<typeof getUser>>;
```

We'll study `Awaited` later.

---

# Advantages

- Eliminates duplicate types
- Automatically stays synchronized
- Excellent for wrappers
- Great for factories
- Improves maintainability

---

# Relationship with Parameters

Think of a function as

```
Inputs

↓

Processing

↓

Output
```

```
Parameters

↓

Inputs
```

```
ReturnType

↓

Output
```

Together,

they fully describe the function.

---

# Scribbler Examples

Socket Factory

```ts
type Session = ReturnType<typeof createAuthenticatedSocketSession>;
```

---

Invitation Factory

```ts
type Invitation = ReturnType<typeof createInvitation>;
```

---

Room Factory

```ts
type Room = ReturnType<typeof createRoom>;
```

---

# Relationship with infer

Like

```ts
Parameters;
```

this utility relies on

```ts
infer;
```

to discover information from another type.

Understanding `ReturnType` prepares you for more advanced generic programming.

---

# Key Takeaways

- `ReturnType<T>` extracts a function's return type.
- It requires a function type.
- It commonly uses `typeof`.
- It is implemented using `infer`.
- It automatically stays synchronized with the original function.
- It is ideal for factories, wrappers, middleware, and reusable abstractions.
