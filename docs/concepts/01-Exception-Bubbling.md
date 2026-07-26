# 01. Exception Bubbling

## Introduction

Exception Bubbling is the process by which an exception propagates (travels) up the call stack until it is handled by a `try...catch` block or terminates the program.

Instead of catching every exception immediately where it occurs, a function may choose to let the exception continue upward so that a higher-level component can decide how to handle it.

This technique is widely used in production software because lower-level functions often lack the necessary context to recover from an error.

---

# Why Does Exception Bubbling Exist?

Consider the following question.

Suppose a function detects an error.

Should it:

- handle the error itself, or
- allow its caller to handle it?

The answer depends on responsibility.

A function should only handle an exception if it knows how to recover from it.

Otherwise, it should allow the exception to bubble upward.

---

# What is the Call Stack?

Whenever one function calls another, JavaScript places the called function on top of the call stack.

Example

```ts
main();
```

```
main()
```

Suppose

```ts
function main() {
  authenticate();
}
```

The stack becomes

```
main()
│
▼
authenticate()
```

Now

```ts
function authenticate() {
  verifyToken();
}
```

The stack becomes

```
main()
│
▼
authenticate()
│
▼
verifyToken()
```

Each function waits until the function it called either returns or throws an exception.

---

# How Exception Bubbling Works

Suppose

```ts
function verifyToken() {
  throw new Error("Invalid token");
}
```

The exception is thrown inside

```
verifyToken()
```

Since there is no `try...catch` block inside `verifyToken()`, JavaScript immediately exits that function.

The exception moves to its caller.

```
main()
│
▼
authenticate()
│
▼
verifyToken()
      │
      │ throws
      ▼
authenticate()
```

If `authenticate()` also does not catch the exception, it continues upward.

```
main()
│
▼
authenticate()
      │
      │ throws
      ▼
main()
```

If `main()` also ignores it,

the program eventually terminates (or the runtime reports an uncaught exception).

This upward movement of an exception is called **Exception Bubbling**.

---

# Visualizing Exception Bubbling

```
verifyToken()
        │
        │ throws
        ▼
authenticate()
        │
        │ doesn't handle
        ▼
connectionHandler()
        │
        │ catches
        ▼
Client receives error
```

Notice that the exception travels upward until someone handles it.

---

# Example Without Bubbling

```ts
function verifyToken() {
  try {
    throw new Error("Invalid token");
  } catch {
    console.log("Handled.");
  }
}
```

The exception never leaves `verifyToken()`.

The caller never knows an error occurred.

---

# Example With Bubbling

```ts
function verifyToken() {
  throw new Error("Invalid token");
}

function authenticate() {
  verifyToken();
}

function main() {
  try {
    authenticate();
  } catch (error) {
    console.log(error);
  }
}
```

Flow

```
verifyToken()

↓

authenticate()

↓

main()

↓

catch
```

The exception is handled only once.

---

# Exception Bubbling in Our Project

Our authentication flow currently looks like this.

```
Incoming Connection
        │
        ▼
authenticateConnection()
        │
        ▼
verifyToken()
```

Inside

```ts
verifyToken();
```

we intentionally throw custom exceptions.

```ts
throw new ExpiredTokenError();
```

or

```ts
throw new InvalidTokenError();
```

Notice that

```ts
authenticateConnection();
```

does **not** catch these exceptions.

Instead, it simply returns

```ts
return verifyToken(...);
```

If `verifyToken()` throws,

the exception automatically bubbles upward.

---

# Why We Don't Catch Exceptions Here

Suppose we write

```ts
function authenticateConnection(...) {
    try {
        return verifyToken(...);
    } catch {
        ...
    }
}
```

What should this function do?

Should it

- close the socket?
- send an error message?
- write logs?
- notify monitoring systems?

It cannot.

This function only authenticates.

It has no knowledge of the WebSocket lifecycle.

Therefore,

it should **not** decide how the error is handled.

---

# The Correct Place to Handle It

The WebSocket connection handler has complete context.

It knows

- the socket,
- the client,
- the connection state,
- and how to reject the connection.

Therefore,

it is the correct place to catch authentication errors.

```
Client
    │
    ▼
authenticateConnection()
    │
    ▼
verifyToken()
    │
 throws
    │
    ▼
connectionHandler()
    │
 catches
    ▼
Close Connection
```

---

# Benefits of Exception Bubbling

## Separation of Concerns

Each function focuses on one responsibility.

Authentication authenticates.

The connection handler manages connections.

---

## Cleaner Code

Instead of writing

```ts
try {
    ...
} catch {
    ...
}
```

inside every function,

errors are handled in one central location.

---

## Reusable Functions

The same authentication function can be reused in

- WebSockets
- REST APIs
- GraphQL
- Background jobs

Each caller decides how authentication failures should be handled.

---

## Better Error Handling

Higher-level components usually possess more context than lower-level utilities.

Therefore,

they can make better recovery decisions.

---

# When Should You Catch an Exception?

A good rule is

> Catch an exception only if you know how to recover from it.

Otherwise,

let it bubble upward.

---

# Common Mistakes

## Catching Too Early

```ts
try {
  verifyToken();
} catch {}
```

The exception disappears.

The caller believes authentication succeeded.

---

## Swallowing Exceptions

```ts
catch (error) {
}
```

Never ignore an exception unless you have a very good reason.

---

## Catching Without Recovery

```ts
catch (error) {
    console.log(error);
}
```

Printing an error without fixing the problem often leaves the application in an inconsistent state.

---

# Best Practices

- Throw exceptions where an error occurs.
- Catch exceptions where recovery is possible.
- Avoid catching exceptions simply to silence them.
- Allow exceptions to bubble when the current function cannot recover.
- Use custom exception classes to communicate specific failure reasons.

---

# Key Takeaways

- Exception Bubbling is the upward propagation of exceptions through the call stack.
- Exceptions continue bubbling until a `try...catch` block handles them.
- Lower-level functions should not handle errors they cannot recover from.
- Higher-level components usually have more context and should decide how to respond.
- Our authentication module intentionally allows exceptions from `verifyToken()` to bubble to the WebSocket connection handler, where the connection can be safely rejected.
