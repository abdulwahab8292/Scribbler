# Parameters<T>

## Motivation

Functions are one of the most important building blocks in TypeScript.

Consider the following function.

```ts
function createUser(
    firstName: string,
    lastName: string,
    email: EmailAddress,
): User {
    ...
}
```

Sometimes another function needs to accept **exactly the same parameters**.

Without utility types, we would have to duplicate them.

```ts
type CreateUserArgs = [string, string, EmailAddress];
```

If the original function changes,

every duplicated parameter list must also change.

This violates the DRY (Don't Repeat Yourself) principle.

TypeScript provides `Parameters<T>` to solve this problem.

---

# What is Parameters<T>?

`Parameters<T>` extracts the parameter types of a function and returns them as a tuple.

Original function

```ts
function greet(name: string, age: number): void {}
```

Applying

```ts
type Args = Parameters<typeof greet>;
```

Produces

```ts
type Args = [name: string, age: number];
```

Notice

- the return type disappears
- only the parameters remain
- their order is preserved

---

# Visual Representation

```
Function

──────────────────────────

(name: string,
 age: number)

↓

Parameters

↓

[string, number]
```

---

# Syntax

```ts
Parameters<typeof someFunction>;
```

Notice the use of

```ts
typeof
```

because `Parameters` expects a **function type**, not a function value.

---

# Why typeof?

Consider

```ts
function add(a: number, b: number) {
  return a + b;
}
```

This is invalid

```ts
Parameters<add>;
```

because

```ts
add;
```

is a value.

Instead,

```ts
typeof add;
```

means

```
The type of add
```

Now

```ts
Parameters<typeof add>;
```

works correctly.

---

# Basic Example

```ts
function login(email: EmailAddress, password: string): void {}
```

Applying

```ts
type LoginArgs = Parameters<typeof login>;
```

Produces

```ts
[
    email: EmailAddress,
    password: string,
]
```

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
type SessionArgs = Parameters<typeof createAuthenticatedSocketSession>;
```

Produces

```ts
[
    ws: WebSocket,
    userId: UserId,
]
```

Now any helper can automatically stay synchronized with the factory.

---

# Another Scribbler Example

Suppose

```ts
function broadcast(roomId: RoomId, message: ServerMessage): void {}
```

Applying

```ts
type BroadcastArgs = Parameters<typeof broadcast>;
```

Produces

```ts
[
    roomId: RoomId,
    message: ServerMessage,
]
```

---

# How Parameters Works Internally

This is where we learn something new.

TypeScript roughly implements it like this.

```ts
type Parameters<T extends (...args: any) => any> = T extends (
  ...args: infer P
) => any
  ? P
  : never;
```

This introduces the keyword

```
infer
```

---

# Understanding the Constraint

First,

```ts
T extends (...args: any) => any
```

means

> T must be a function.

Example

Correct

```ts
Parameters<typeof login>;
```

Wrong

```ts
Parameters<User>;
```

The compiler reports an error because

`User`

is not a function.

---

# Understanding infer

This is one of TypeScript's most powerful features.

Suppose

```ts
type Fn = (a: number, b: string) => boolean;
```

Now

```ts
Fn extends (
    ...args: infer P
) => any
```

asks

> "Can you infer the parameter list?"

TypeScript answers

```ts
P = [number, string];
```

So

```ts
Parameters<Fn>;
```

becomes

```ts
[number, string];
```

---

# Visualizing infer

```
Function

↓

(number, string)

↓

infer

↓

[number, string]
```

TypeScript automatically discovers the parameter types.

---

# Why Return a Tuple?

Functions have

- order
- optional parameters
- rest parameters

A tuple preserves all of these.

Example

```ts
function test(name: string, age?: number) {}
```

Produces

```ts
[
    name: string,
    age?: number,
]
```

The optional parameter remains optional.

---

# Real-world Example

Suppose we have a logging wrapper.

```ts
function wrap<T extends (...args: any[]) => any>(fn: T) {
  return (...args: Parameters<T>) => {
    console.log(args);

    return fn(...args);
  };
}
```

Notice

```ts
Parameters<T>;
```

automatically keeps the wrapper synchronized with the original function.

---

# When Should You Use Parameters?

Use it whenever

- creating wrappers
- decorators
- middleware
- logging
- retry helpers
- caching functions
- proxy functions

---

# Common Mistakes

## ❌ Forgetting typeof

Wrong

```ts
Parameters<login>;
```

Correct

```ts
Parameters<typeof login>;
```

---

## ❌ Expecting an Object

Many developers think

```ts
Parameters<T>;
```

returns

```ts
{
  email: string;
}
```

It actually returns

```ts
[string, string];
```

because function parameters have an order.

---

## ❌ Using Parameters on Non-functions

Wrong

```ts
Parameters<User>;
```

`User` is not callable.

---

# Advantages

- Eliminates duplicated parameter lists.
- Automatically stays synchronized.
- Works perfectly with wrappers.
- Preserves parameter order.
- Supports optional and rest parameters.

---

# Relationship with infer

`Parameters<T>` is one of the first utility types that uses

```ts
infer;
```

to extract information from another type.

Understanding this utility prepares you for advanced generic programming.

---

# Relationship with ReturnType

```
Parameters

↓

Extract function inputs
```

```
ReturnType

↓

Extract function outputs
```

They are complementary utilities.

---

# Scribbler Examples

Socket Factory

```ts
type SessionArgs = Parameters<typeof createAuthenticatedSocketSession>;
```

---

Broadcast

```ts
type BroadcastArgs = Parameters<typeof broadcast>;
```

---

Invitation Factory

```ts
type InvitationArgs = Parameters<typeof createInvitation>;
```

---

# Key Takeaways

- `Parameters<T>` extracts the parameter types of a function.
- It returns a tuple.
- It requires a function type.
- It commonly uses `typeof`.
- Internally, it relies on `infer`.
- It is ideal for wrappers, decorators, middleware, and reusable helpers.
