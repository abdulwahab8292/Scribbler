# System Overview

## Introduction

This document provides a high-level overview of the architecture of the Scribbler collaboration platform.

Its purpose is to explain how the major components of the system work together before examining their individual implementations.

Rather than focusing on source code, this document focuses on the responsibilities and relationships between the major applications, packages, and infrastructure that make up the system.

Every subsequent architecture document builds upon the concepts introduced here.

---

# System Goals

The system is designed to provide a real-time collaborative whiteboard that allows multiple users to work together within shared rooms.

To support this goal, the architecture separates responsibilities across independent applications and reusable packages.

The primary objectives of the architecture are:

- Real-time collaboration
- Clear separation of responsibilities
- Reusable shared packages
- Stable module boundaries
- Independent scalability
- Maintainability
- Extensibility

These goals influence every architectural decision throughout the project.

---

# High-Level Architecture

The project follows a **monorepo architecture**.

Instead of placing every component inside a single application, the system is divided into multiple applications and reusable workspace packages.

```

Workspace
│
├── apps/
│   ├── web/
│   ├── http-backend/
│   └── ws-backend/
│
└── packages/
    ├── shared-auth/
    ├── shared-errors/
    ├── shared-types/
    ├── validators/
    ├── db/
    └── typescript-config/

```

Each application owns a specific runtime responsibility.

Each package provides reusable functionality that can be shared across multiple applications.

This organization improves maintainability while preventing unnecessary code duplication.

---

# Major Components

The system consists of three executable applications and several shared packages.

## Web Application

```

apps/web

```

Responsibilities:

- User interface
- Drawing canvas
- Authentication screens
- Room management UI
- HTTP communication
- WebSocket communication

The web application contains presentation logic only.

Business logic remains on the backend.

---

## HTTP Backend

```

apps/http-backend

```

Responsibilities:

- Authentication
- User management
- Room creation
- Database operations
- REST APIs
- Token generation

The HTTP backend processes request-response interactions.

It is responsible for persistent operations that involve the database.

---

## WebSocket Backend

```

apps/ws-backend

```

Responsibilities:

- Real-time collaboration
- Connection management
- Room membership
- Broadcasting events
- In-memory collaboration state

Unlike the HTTP backend, the WebSocket backend maintains long-lived connections with clients.

Its primary responsibility is synchronizing collaboration between connected participants.

---

## Shared Packages

```

packages/

```

Shared packages provide reusable functionality consumed by multiple applications.

Examples include:

```

shared-auth/
shared-errors/
shared-types/
validators/
db/

```

These packages expose stable public APIs while hiding their internal implementation.

This promotes consistency across the entire workspace.

---
