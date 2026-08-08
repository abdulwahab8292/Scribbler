# Raw Objects vs Domain Objects

## Motivation

Modern applications constantly communicate with external systems.

Examples include:

- HTTP requests
- WebSocket messages
- JWTs
- Database records
- JSON files
- Environment variables
- Third-party APIs

These systems exchange **primitive values** such as strings, numbers, booleans, and arrays.

However, our application is built around **domain concepts**, not primitive values.

Before external data becomes part of our application, it should be transformed into domain-specific representations.

---

# The Problem

Consider a JWT payload.

When `jsonwebtoken` verifies a token, it returns plain JavaScript objects.

Example:

```json
{
  "userId": "8d9f3b52-aaf6-4d2c-8c56-56e4f38db847",
  "iat": 1710000000,
  "exp": 1710003600
}
```

Notice that

```ts
userId;
```

is simply a string.

Inside Scribbler, however, we represent user identifiers using the branded type

```ts
UserId;
```

Although both contain the same runtime value, they represent different concepts.

A plain string is merely data.

A `UserId` is a domain identifier.

---

# The Solution

Instead of exposing raw external data throughout the application, we introduce two representations.

```
JWT
        │
        ▼
RawAuthPayload
        │
Verification & Transformation
        │
        ▼
AuthPayload
```

The first represents the external world.

The second represents our domain.

---

# Raw Objects

```ts
interface RawAuthPayload extends JwtPayload {
  userId: string;
}
```

## Purpose

Represents data exactly as received from an external system.

Characteristics:

- External representation
- Primitive values
- No branded types
- No business meaning
- Exists only at the application boundary

Think of a raw object as

> "Data we have received but have not yet accepted into our domain."

---

# Domain Objects

```ts
interface AuthPayload extends Omit<RawAuthPayload, "userId"> {
  userId: UserId;
}
```

## Purpose

Represents data that has been transformed into domain-specific types.

Characteristics:

- Internal representation
- Uses branded identifiers
- Safe to use throughout the application
- Carries domain meaning

Think of a domain object as

> "Data that belongs to our application."

---

# Why not use Raw Objects everywhere?

Primitive values lose meaning.

The following are all strings:

```ts
userId;

roomId;

socketId;

invitationId;
```

The compiler cannot distinguish between them.

This allows mistakes such as

```ts
joinRoom(roomId, userId);
```

which compiles successfully.

After branding,

```ts
UserId;

RoomId;

SocketId;

InvitationId;
```

TypeScript immediately reports the error.

Our domain therefore becomes much safer.

---

# The Transformation Boundary

Transformation should happen exactly once.

```
jsonwebtoken
        │
        ▼
RawAuthPayload
        │
toUserId(...)
        │
        ▼
AuthPayload
```

Once the transformation is complete,

the rest of the application should never need to call

```ts
toUserId(...)
```

again.

---

# Why transform at the boundary?

Boundary conversion provides several important advantages.

## Single Responsibility

Only one component understands how external data becomes domain data.

The rest of the application remains unaware of JWTs, HTTP requests, or database records.

---

## Consistency

Every part of the application receives the same trusted representation.

Instead of

```
Some modules use string

Some modules use UserId
```

everything consistently uses

```
UserId
```

---

## Type Safety

Identifiers become impossible to mix accidentally.

Example

```ts
joinRoom(userId, roomId);
```

The compiler prevents

```ts
joinRoom(roomId, userId);
```

because the types differ.

---

## Separation of Concerns

Authentication understands JWTs.

The domain understands domain types.

Neither leaks implementation details into the other.

---

# Why use Omit?

TypeScript does not allow changing the type of an inherited property.

This is illegal.

```ts
interface RawAuthPayload {
  userId: string;
}

interface AuthPayload extends RawAuthPayload {
  userId: UserId;
}
```

Reason:

An interface extending another interface must honor its contract.

A subtype cannot redefine an inherited property with an incompatible type.

Instead, remove the property first.

```ts
interface AuthPayload extends Omit<RawAuthPayload, "userId"> {
  userId: UserId;
}
```

This means

> Take everything from `RawAuthPayload` except `userId`, then redefine `userId`.

---

# What is NOT a Raw Object?

Not every object is a raw object.

The following are already part of the domain.

```
AuthenticatedSocketSession

GuestSocketSession

Participant

Room

Invitation
```

These objects already contain domain-specific types and business meaning.

Only objects crossing the application boundary should be considered raw.

---

# Where should transformation happen?

Transformation belongs at application boundaries.

Examples include

## JWT

```
jsonwebtoken
        │
        ▼
RawAuthPayload
        │
Transformation
        ▼
AuthPayload
```

---

## HTTP

```
Incoming HTTP Request
        │
        ▼
SignupRequestDto
        │
Validation
        ▼
CreateUserCommand
```

---

## Database

```
Prisma Record
        │
        ▼
Repository
        │
Transformation
        ▼
User Entity
```

---

## WebSocket

```
Incoming Message
        │
        ▼
Raw Message
        │
Validation
        ▼
Domain Command
```

Every boundary should perform the conversion exactly once.

---

# Common Mistakes

## ❌ Scattered Conversions

Avoid converting values throughout the application.

```ts
toUserId(...)

toUserId(...)

toUserId(...)

toUserId(...)
```

Conversions should happen only once.

---

## ❌ Passing Raw Objects into the Domain

Avoid

```ts
createAuthenticatedSocketSession(ws, rawJwtPayload);
```

Prefer

```ts
createAuthenticatedSocketSession(ws, authPayload.userId);
```

Factories should receive domain types, not transport objects.

---

## ❌ Leaking Primitive Values

Avoid exposing plain strings after crossing the boundary.

Prefer branded identifiers everywhere inside the application.

---

# Relationship with Branded Types

Raw objects contain primitive values.

```
RawAuthPayload

↓

string
```

Transformation converts primitives into branded identifiers.

```
RawAuthPayload

↓

UserId

↓

AuthPayload
```

Branded types are therefore the mechanism that gives domain objects their semantic meaning.

---

# Relationship with Factories

Factories operate on domain types.

```
RawAuthPayload

↓

Transformation

↓

AuthPayload

↓

Factory

↓

AuthenticatedSocketSession
```

Notice that factories never receive raw JWT payloads.

They receive already-validated domain values.

---

# How Scribbler Uses This Pattern

Authentication

```
JWT

↓

RawAuthPayload

↓

AuthPayload
```

---

Socket Sessions

```
UserId

↓

createAuthenticatedSocketSession()

↓

AuthenticatedSocketSession
```

---

Guests

```
Invitation

↓

createGuestSocketSession()

↓

GuestSocketSession
```

---

Repositories

```
Prisma Record

↓

Domain Entity
```

The same architectural principle appears throughout the project.

---

# Design Principle

External systems speak in primitive values.

Our domain speaks in domain concepts.

The application boundary is responsible for translating between the two.

```
Outside World
        │
Primitive Values
        │
──────── Boundary ────────
        │
Domain Types
        │
Inside the Application
```

---

# Key Takeaways

- External systems produce raw objects.
- Raw objects should never spread throughout the application.
- Convert external data exactly once at the application boundary.
- Domain objects should use branded types instead of primitive values.
- Factories should receive domain objects, not transport objects.
- The rest of the application should only work with domain representations.

Following this pattern keeps the architecture consistent, improves type safety, and clearly separates external concerns from domain logic.
