# 02. Socket Layer Architecture

## Introduction

The Socket Layer is responsible for managing all active WebSocket connections between clients and the server.

It acts as the bridge between the networking layer and the collaboration layer.

The socket layer **does not** know anything about:

- rooms,
- whiteboards,
- participants,
- permissions,
- or collaboration.

Its only concern is representing and managing live WebSocket connections.

---

# Why Do We Need a Socket Layer?

When a client establishes a WebSocket connection, the server receives a `WebSocket` object.

```ts
wss.on("connection", (ws, request) => {
    ...
});
```

While the `WebSocket` object allows sending and receiving messages, it is not sufficient to represent an active client within our application.

For example, a WebSocket object does not know:

- which user owns the connection,
- whether the client is authenticated,
- which room the client has joined,
- or whether the client is a guest.

To represent this additional information, we introduce the concept of a **SocketSession**.

---

# SocketSession

A **SocketSession** represents one active connection between a client and the server.

Think of it as the application's representation of a WebSocket connection.

```
          WebSocket
              │
              ▼
      SocketSession
```

Unlike a raw WebSocket connection, a SocketSession stores application-specific information.

---

# One Connection ≠ One User

One of the most important design decisions in this project is distinguishing between **users** and **connections**.

A single user may establish multiple simultaneous WebSocket connections.

Example:

```
Alice
│
├── Laptop
│      │
│      ▼
│  SocketSession A
│
├── Phone
│      │
│      ▼
│  SocketSession B
│
└── Browser Tab
       │
       ▼
   SocketSession C
```

Each connection is completely independent.

Therefore,

```
One User
        │
        ▼
Many SocketSessions
```

This relationship allows a user to participate in different rooms from different devices.

---

# One SocketSession Belongs to One Connection

A SocketSession represents exactly one active WebSocket connection.

```
WebSocket Connection
        │
        ▼
SocketSession
```

If the connection closes, the SocketSession is destroyed.

---

# SocketSession Hierarchy

Our application supports two kinds of clients.

```
                SocketSession
                     │
         ┌───────────┴───────────┐
         │                       │
         ▼                       ▼
AuthenticatedSession      GuestSession
```

---

# BaseSocketSession

Both authenticated users and guests share several common properties.

```
BaseSocketSession
│
├── socketId
├── ws
└── currentRoomId
```

These properties are extracted into a common interface.

This prevents code duplication while allowing specialized session types to extend it.

---

# AuthenticatedSocketSession

Represents a WebSocket connection established by a registered user.

Additional information:

```
AuthenticatedSession
│
├── BaseSocketSession
└── userId
```

The authentication layer has already verified the user's identity before this session is created.

---

# GuestSocketSession

Represents a temporary connection established without requiring an account.

```
GuestSession
│
├── BaseSocketSession
├── guestId
└── displayName
```

Guest sessions exist only for the lifetime of the connection.

Once disconnected, the guest identity disappears.

---

# Why We Use Two Session Types Instead of `userId | null`

An alternative implementation could have been

```ts
interface SocketSession {
  userId: string | null;
}
```

This approach mixes two different concepts into one interface.

Instead, we model reality using a **discriminated union**.

```
SocketSession

↓

AuthenticatedSession

or

GuestSession
```

Benefits:

- no nullable user IDs,
- safer type checking,
- compiler-assisted narrowing,
- cleaner business logic.

Example:

```ts
if (session.kind === "authenticated") {
  session.userId;
}

if (session.kind === "guest") {
  session.guestId;
}
```

No type assertions are required.

---

# Why Identity Does Not Belong to Rooms

Authentication happens before collaboration.

```
Connection

↓

Authentication

↓

SocketSession

↓

Join Room
```

Therefore,

a SocketSession exists even if the client never joins a room.

The socket layer should remain completely independent of the collaboration layer.

---

# SocketManager

Managing individual SocketSessions manually would quickly become difficult.

Instead, every active session is managed by a central SocketManager.

```
SocketManager
│
└── Active SocketSessions
```

Responsibilities:

- register sessions,
- remove sessions,
- retrieve sessions,
- check whether a session exists.

It is **not** responsible for:

- rooms,
- participants,
- broadcasting,
- whiteboards.

---

# Internal Storage

The SocketManager maintains an in-memory collection of active sessions.

```
SocketId
    │
    ▼
SocketSession
```

Internally:

```ts
private readonly sessions =
    new Map<SocketId, SocketSession>();
```

Example:

```
sessions

socket-101
        │
        ▼
AuthenticatedSession

socket-102
        │
        ▼
GuestSession
```

The Socket ID acts as the primary key for every active connection.

---

# Relationship with RoomManager

The Socket Layer and Room Layer have different responsibilities.

```
Socket Layer

↓

Who is connected?
```

```
Room Layer

↓

Who is collaborating?
```

SocketManager stores active connections.

RoomManager stores collaboration rooms.

A SocketSession may later become a Participant after joining a room.

```
SocketSession

↓

Join Room

↓

Participant
```

---

# Lifecycle of a SocketSession

```
Client Connects
        │
        ▼
Authenticate
        │
        ▼
Create SocketSession
        │
        ▼
Register with SocketManager
        │
        ▼
Receive Messages
        │
        ▼
Join Room (optional)
        │
        ▼
Disconnect
        │
        ▼
Remove Session
```

---

# Design Principles

## Single Responsibility Principle

The Socket Layer only manages active WebSocket connections.

It never manages collaboration state.

---

## Separation of Concerns

Authentication, networking, and collaboration remain completely independent modules.

---

## Domain Modeling

A SocketSession represents a real-world concept:

> A live connection between a client and the server.

By modeling connections explicitly instead of relying directly on WebSocket objects, the backend becomes easier to understand, maintain, and extend.

---

# Next Steps

The Socket Layer provides the foundation for the collaboration system.

After completing the SocketManager, the next component will be the RoomManager, where active SocketSessions become Participants and begin collaborating on shared whiteboards.
