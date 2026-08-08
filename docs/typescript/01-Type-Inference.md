# TypeScript Type Inference: The "BAD_REQUEST" vs "INVALID_JSON" Error

> **Real Scribbler Discovery**
>
> While implementing `InvalidJsonError` in the `shared-errors` package, I encountered an unexpected TypeScript error:
>
> ```
> Argument of type '"INVALID_JSON"' is not assignable
> to parameter of type '"BAD_REQUEST"'
> ```
>
> At first glance, both values looked like strings, so the error seemed confusing.
> This note explains the real reason.

---

# The Problem

Consider the following code.

```ts
export class BadRequestError extends AppError {
  constructor(message = "Bad request.", code = ErrorCodes.COMMON.BAD_REQUEST) {
    super(message, HttpStatus.BAD_REQUEST, code);
  }
}
```

Now suppose we create another error.

```ts
export class InvalidJsonError extends BadRequestError {
  constructor() {
    super("Malformed JSON.", ErrorCodes.COMMON.INVALID_JSON);
  }
}
```

TypeScript reports

```
Argument of type '"INVALID_JSON"'
is not assignable to parameter of type '"BAD_REQUEST"'
```

Why?

---

# My Initial Assumption ❌

I initially thought

- the inheritance hierarchy was incorrect.
- `AppError` was expecting the wrong type.
- `super()` was behaving unexpectedly.

None of these were the real cause.

---

# The Real Cause

The problem comes from **TypeScript Type Inference**.

When a parameter has **no explicit type annotation**, TypeScript infers its type from the default value.

Example

```ts
function greet(name = "Sonu") {}
```

TypeScript internally infers

```ts
function greet(name: "Sonu") {}
```

NOT

```ts
function greet(name: string) {}
```

Notice the difference.

The inferred type is the **literal type** `"Sonu"`.

---

# String Literal Types

Consider

```ts
const status = "SUCCESS";
```

Hovering over `status` in VS Code shows

```ts
const status: "SUCCESS";
```

NOT

```ts
const status: string;
```

The value itself becomes the type.

---

# Why `ErrorCodes` Made It Worse

My project defines error codes as

```ts
export const ErrorCodes = {
  COMMON: {
    BAD_REQUEST: "BAD_REQUEST",
    INVALID_JSON: "INVALID_JSON",
  },
} as const;
```

The important part is

```ts
as const
```

This tells TypeScript

> "Preserve every value as its exact literal type."

Therefore

```ts
ErrorCodes.COMMON.BAD_REQUEST;
```

has type

```ts
"BAD_REQUEST";
```

NOT

```ts
string;
```

Likewise

```ts
ErrorCodes.COMMON.INVALID_JSON;
```

has type

```ts
"INVALID_JSON";
```

---

# What TypeScript Actually Inferred

My constructor was

```ts
constructor((message = "Bad request."), (code = ErrorCodes.COMMON.BAD_REQUEST));
```

Since I never wrote

```ts
code: string;
```

TypeScript inferred

```ts
constructor(
    message: "Bad request.",
    code: "BAD_REQUEST"
)
```

Notice how specific the type became.

---

# The Error Explained

Later I wrote

```ts
super("Malformed JSON.", ErrorCodes.COMMON.INVALID_JSON);
```

The compiler compared

Expected

```ts
"BAD_REQUEST";
```

Received

```ts
"INVALID_JSON";
```

These are two completely different literal types.

Equivalent example

```ts
let code: "BAD_REQUEST";

code = "INVALID_JSON";
```

Compiler

```
❌ Error
```

because

```
"BAD_REQUEST"
≠
"INVALID_JSON"
```

---

# Visual Explanation

```
Default Parameter

↓

ErrorCodes.COMMON.BAD_REQUEST

↓

Type

↓

"BAD_REQUEST"

↓

Parameter becomes

↓

code: "BAD_REQUEST"

↓

Later

↓

Pass

↓

"INVALID_JSON"

↓

❌ Not assignable
```

---

# The Fix

Explicitly widen the parameter type.

```ts
constructor(
    message = "Bad request.",
    code: string = ErrorCodes.COMMON.BAD_REQUEST,
) {
    ...
}
```

Now the parameter accepts any string.

```
Expected

string

Received

"INVALID_JSON"

↓

Valid
```

---

# Why This Works

A string literal

```ts
"INVALID_JSON";
```

is a subtype of

```ts
string;
```

Therefore

```
"INVALID_JSON"

↓

string

✅ Allowed
```

---

# Literal Type vs Primitive Type

| Expression                  | Inferred Type |
| --------------------------- | ------------- |
| `"Hello"`                   | `"Hello"`     |
| `const x = "Hello"`         | `"Hello"`     |
| `let x = "Hello"`           | `string`      |
| `const x: string = "Hello"` | `string`      |

---

# Type Inference Rules

If no explicit type annotation exists

```ts
function foo(x = value);
```

TypeScript asks

> "What is the type of `value`?"

and uses that type for the parameter.

---

# The Role of `as const`

Without

```ts
as const
```

```ts
const obj = {
  status: "SUCCESS",
};
```

Type

```ts
obj.status;
```

↓

```
string
```

With

```ts
as const
```

```ts
const obj = {
  status: "SUCCESS",
} as const;
```

Type

```ts
obj.status;
```

↓

```
"SUCCESS"
```

---

# Internal Compiler Simulation

```
Read constructor

↓

No explicit parameter type

↓

Look at default value

↓

ErrorCodes.COMMON.BAD_REQUEST

↓

Type?

↓

"BAD_REQUEST"

↓

Infer parameter

↓

code: "BAD_REQUEST"
```

---

# Scribbler Context

This occurred while implementing

```
shared-errors/
```

specifically

```
BadRequestError
```

and

```
InvalidJsonError
```

The fix ensured that derived error classes could provide their own
application-specific error codes.

---

# Common Mistakes

❌ Thinking every string literal has type `string`.

❌ Forgetting that `as const` preserves literal types.

❌ Forgetting that default parameters participate in type inference.

❌ Assuming inheritance or `super()` caused the error.

---

# Interview Questions

### What is a string literal type?

---

### Difference between

```ts
const x = "hello";
```

and

```ts
let x = "hello";
```

---

### What does `as const` do?

---

### Why did

```ts
code = ErrorCodes.COMMON.BAD_REQUEST;
```

infer

```ts
"BAD_REQUEST";
```

instead of

```ts
string;
```

---

### Why did adding

```ts
code: string;
```

fix the error?

---

# Key Takeaways

- TypeScript infers parameter types from default values.
- `as const` preserves literal types.
- `"BAD_REQUEST"` and `"INVALID_JSON"` are different types.
- Literal types are more specific than `string`.
- Explicit type annotations widen inferred types.
- The issue was caused by **type inference**, not inheritance or `super()`.

---
