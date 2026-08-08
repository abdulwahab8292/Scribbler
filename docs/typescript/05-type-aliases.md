# 05. Type Aliases in TypeScript

## Introduction

A **type alias** lets us give an existing type a new, meaningful name.

It does **not** create a new type. Instead, it creates another name (an **alias**) for an existing type.

For example,

```ts
type UserId = string;
```

Here,

- `string` is the original type.
- `UserId` is the new name (alias) for the `string` type.

Although `UserId` is still a `string`, using a meaningful name makes our code easier to read and understand.

---

# Why are they called "Aliases"?

An **alias** simply means **another name**.

For example,

```
Robert
   │
another name
   │
Bob
```

Both names refer to the same person.

Similarly,

```ts
type UserId = string;
```

should be read as

> **"`UserId` is another name (alias) for the `string` type."**

Not the other way around.

```
UserId
   │
another name for
   │
string
```

The original type is still `string`.

`UserId` simply gives the existing type a more meaningful name.

Notice that the alias is always written on the **left**, while the original type appears on the **right**.

```ts
type UserId = string;
```

Read it as:

> "`UserId` is another name for `string`."

---

# Basic Example

Without a type alias

```ts
function getUser(id: string) {}
```

With a type alias

```ts
type UserId = string;

function getUser(id: UserId) {}
```

Both versions behave exactly the same.

The only difference is readability.

Using `UserId` immediately tells the reader that this string represents a user ID rather than any arbitrary string.

---

# Primitive Type Aliases

## String

```ts
type UserId = string;

const id: UserId = "u123";
```

---

## Number

```ts
type Age = number;

const age: Age = 21;
```

---

## Boolean

```ts
type IsAdmin = boolean;

const admin: IsAdmin = true;
```

---

# Array Types

```ts
type Scores = number[];

const scores: Scores = [90, 85, 100];
```

---

# Tuple Types

A tuple represents an array with a fixed number of elements and fixed types.

```ts
type Point = [number, number];

const origin: Point = [0, 0];
```

---

# Object Types

Without a type alias

```ts
const room: {
  id: string;
  members: number;
} = {
  id: "abc",
  members: 5,
};
```

With a type alias

```ts
type Room = {
  id: string;
  members: number;
};

const room: Room = {
  id: "abc",
  members: 5,
};
```

Using a type alias makes complex object types much easier to reuse.

---

# Function Types

A type alias can also describe the shape of a function.

```ts
type AddFunction = (a: number, b: number) => number;
```

Usage

```ts
const add: AddFunction = (a, b) => a + b;
```

---

# Union Types

One of the biggest advantages of type aliases is creating union types.

```ts
type Status = "loading" | "success" | "error";
```

Usage

```ts
let status: Status;

status = "loading"; // ✅
status = "success"; // ✅
status = "pending"; // ❌
```

Only the specified values are allowed.

---

# Type Aliases in Our Project

Our WebSocket server contains the following type alias.

```ts
export type ClientMessage = z.infer<typeof clientMessageSchema>;
```

Without a type alias, we would repeatedly write

```ts
z.infer<typeof clientMessageSchema>;
```

throughout the project.

Instead, we simply write

```ts
ClientMessage;
```

which makes the code cleaner, shorter, and easier to understand.

---

# Type Alias vs Interface

Both `interface` and `type` can describe object structures.

Using a type alias

```ts
type Room = {
  id: string;
};
```

Using an interface

```ts
interface Room {
  id: string;
}
```

Both represent the same object shape.

However, they have different purposes.

Interfaces are primarily designed for describing object structures.

Type aliases are more flexible because they can also represent

- primitive aliases
- array types
- tuple types
- function signatures
- union types
- inferred types
- utility types

---

# Does a Type Alias Exist at Runtime?

No.

Type aliases exist only during compilation.

TypeScript

```ts
type UserId = string;

const id: UserId = "123";
```

Compiled JavaScript

```js
const id = "123";
```

The alias disappears completely because it is used only by the TypeScript compiler.

---

# Exporting a Type Alias

Export

```ts
export type UserId = string;
```

Import

```ts
import type { UserId } from "./types.js";
```

Because type aliases exist only during compilation, we import them using `import type`.

---

# Common Uses of Type Aliases

Type aliases are commonly used for

- Primitive aliases

  ```ts
  type UserId = string;
  ```

- Object types

  ```ts
  type Room = {
    id: string;
    members: number;
  };
  ```

- Function signatures

  ```ts
  type AddFunction = (a: number, b: number) => number;
  ```

- Union types

  ```ts
  type Direction = "left" | "right" | "up" | "down";
  ```

- Inferred types

  ```ts
  export type ClientMessage = z.infer<typeof clientMessageSchema>;
  ```

- Utility types

  ```ts
  interface User {
    id: string;
    name: string;
    age: number;
  }

  type UpdateUser = Partial<User>;
  ```

Here, `Partial<User>` is a built-in utility type, while `UpdateUser` is the type alias that gives it a meaningful name.

Some other commonly used utility types are

```ts
Partial<T>;
Required<T>;
Readonly<T>;
Pick<T, K>;
Omit<T, K>;
Record<K, V>;
```

---

# Comparison

| Feature           | Interface | Type Alias |
| ----------------- | --------- | ---------- |
| Object Types      | ✅        | ✅         |
| Primitive Types   | ❌        | ✅         |
| Array Types       | ❌        | ✅         |
| Tuple Types       | ❌        | ✅         |
| Function Types    | ❌        | ✅         |
| Union Types       | ❌        | ✅         |
| Utility Types     | ❌        | ✅         |
| Exists at Runtime | ❌        | ❌         |

---

# Rule of Thumb

Use an **interface** when describing the structure of an object.

Use a **type alias** when you need

- primitive aliases
- array types
- tuple types
- object aliases
- function signatures
- union types
- inferred types
- utility types

---

# Key Takeaways

- A type alias gives an existing type a new, meaningful name.
- The alias and the original type represent the same type.
- Type aliases improve readability, maintainability, and code reuse.
- They do **not** create new runtime types.
- Type aliases exist only during compilation and disappear after JavaScript is generated.
- Both `interface` and `type` can describe object structures.
- Type aliases are more flexible because they can also represent arrays, tuples, functions, unions, inferred types, and utility types.
