# Extract<T, U>

## Motivation

Applications frequently work with union types.

Sometimes we don't want to remove values from a union.

Instead,

we only want the values that match another type.

Consider the following union.

```ts
type Role = "owner" | "admin" | "editor" | "viewer";
```

Suppose we want only

```
owner

admin
```

Instead of creating another union manually,

```ts
type ElevatedRole = "owner" | "admin";
```

we can derive it automatically.

TypeScript provides `Extract<T, U>` for this purpose.

---

# What is Extract?

`Extract<T, U>` creates a new union by keeping only the members of `T` that are assignable to `U`.

Think of it as

```
Original Union

↓

Keep Matching Members

↓

Remaining Union
```

---

# Syntax

```ts
Extract<T, U>;
```

where

- `T` is the original union.
- `U` contains the members to keep.

---

# Basic Example

```ts
type Role = "owner" | "admin" | "editor" | "viewer";

type ElevatedRole = Extract<Role, "owner" | "admin">;
```

Produces

```ts
type ElevatedRole = "owner" | "admin";
```

Notice

```
editor

viewer
```

disappear.

---

# Visual Representation

```
Role

────────────────────────

owner

admin

editor

viewer

        │
        │ Extract
        ▼

ElevatedRole

────────────────────────

owner

admin
```

---

# Another Example

```ts
type Value = string | number | boolean;
```

Applying

```ts
type PrimitiveText = Extract<Value, string>;
```

Produces

```ts
string;
```

Only

```
string
```

matches.

---

# Scribbler Example

Suppose Scribbler defines

```ts
type Tool = "pen" | "eraser" | "rectangle" | "circle" | "image";
```

Drawing tools are

```ts
pen;

rectangle;

circle;
```

We can write

```ts
type DrawingTool = Extract<Tool, "pen" | "rectangle" | "circle">;
```

Produces

```ts
type DrawingTool = "pen" | "rectangle" | "circle";
```

---

# Another Scribbler Example

Suppose message types are

```ts
type MessageType = "draw" | "erase" | "chat" | "join" | "leave";
```

The whiteboard only handles drawing messages.

```ts
type DrawingMessage = Extract<MessageType, "draw" | "erase">;
```

Produces

```ts
type DrawingMessage = "draw" | "erase";
```

---

# How Extract Works Internally

Like `Exclude`,

`Extract` is implemented using Conditional Types.

Roughly,

```ts
type Extract<T, U> = T extends U ? T : never;
```

Notice the difference.

---

## Exclude

```ts
type Exclude<T, U> = T extends U ? never : T;
```

---

## Extract

```ts
type Extract<T, U> = T extends U ? T : never;
```

They are exact opposites.

---

# Understanding Distribution

Suppose

```ts
type Role = "owner" | "admin" | "viewer";
```

Applying

```ts
Extract<Role, "owner" | "admin">;
```

becomes

```
Extract<"owner", "owner" | "admin">

|

Extract<"admin", "owner" | "admin">

|

Extract<"viewer", "owner" | "admin">
```

Now evaluate each member.

---

```
"owner"

extends

"owner" | "admin"

↓

true

↓

"owner"
```

---

```
"admin"

extends

"owner" | "admin"

↓

true

↓

"admin"
```

---

```
"viewer"

extends

"owner" | "admin"

↓

false

↓

never
```

Result

```ts
"owner" | "admin" | never;
```

TypeScript removes

```
never
```

Final result

```ts
"owner" | "admin";
```

---

# Visualizing Distribution

```
owner

↓

owner

────────────────

admin

↓

admin

────────────────

viewer

↓

never

────────────────

Result

↓

owner

|

admin
```

---

# Real-world Examples

Extract string values

```ts
type Mixed = string | number | boolean;

type Text = Extract<Mixed, string>;
```

Produces

```ts
string;
```

---

Extract successful API responses

```ts
type ApiResult = Success | ValidationError | UnauthorizedError;

type SuccessResult = Extract<ApiResult, Success>;
```

---

Extract administrator roles

```ts
type AdminRole = Extract<Role, "owner" | "admin">;
```

---

# Extract vs Exclude

Think of them as opposites.

```
Exclude

↓

Remove matching members
```

```
Extract

↓

Keep matching members
```

Visual comparison

```
Role

owner

admin

editor

viewer

↓

Exclude<owner>

admin

editor

viewer

↓

Extract<owner>

owner
```

---

# When Should You Use Extract?

Use Extract whenever

- selecting union members
- filtering event types
- narrowing permissions
- selecting API variants
- narrowing discriminated unions

---

# When NOT to Use Extract

Do not use Extract on object properties.

Wrong

```ts
Extract<User, "email">;
```

Correct

```ts
Pick<User, "email">;
```

Remember

```
Extract

↓

Union Types
```

```
Pick

↓

Object Types
```

---

# Common Mistakes

## ❌ Confusing Extract with Pick

Pick

```
↓

Object properties
```

Extract

```
↓

Union members
```

Different problems.

---

## ❌ Forgetting Distribution

Like Exclude,

Extract evaluates each union member individually.

This is called

**Distributive Conditional Types**.

---

# Advantages

- Eliminates duplicated unions
- Improves maintainability
- Automatically stays synchronized
- Works beautifully with discriminated unions
- Frequently used in advanced TypeScript

---

# Relationship with Other Utility Types

```
Pick

↓

Object properties
```

```
Omit

↓

Object properties
```

```
Exclude

↓

Remove union members
```

```
Extract

↓

Keep union members
```

---

# Scribbler Examples

Drawing Messages

```ts
type DrawingMessage = Extract<MessageType, "draw" | "erase">;
```

---

Administrative Roles

```ts
type AdminRole = Extract<Role, "owner" | "admin">;
```

---

Drawing Tools

```ts
type DrawingTool = Extract<Tool, "pen" | "rectangle" | "circle">;
```

---

# Key Takeaways

- `Extract<T, U>` keeps matching members from a union.
- It is implemented using conditional types.
- It distributes across union members.
- Members that evaluate to `never` disappear automatically.
- It is the opposite of `Exclude`.
- It is useful for narrowing unions and discriminated unions.
