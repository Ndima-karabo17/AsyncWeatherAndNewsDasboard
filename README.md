# Async Patterns in TypeScript

A TypeScript project demonstrating three different approaches to handling asynchronous operations in Node.js, using live weather and news APIs.

---

## What This Project Covers

| Version | File | Approach |
| --- | --- | --- |
| Callback | `callbackVersion.ts` | Traditional Node.js async with nested callbacks |
| Promise | `promiseVersion.ts` | Promise chaining with `.then()` / `.catch()` |
| Async/Await | `asyncAwaitVersion.ts` | Modern `async/await` syntax over Promises |

Each version fetches:
-  **Live weather** for Polokwane from OpenWeatherMap API
-  **Top South African headlines** from NewsAPI

All three versions also demonstrate **`Promise.all()`** and **`Promise.race()`** for concurrent requests.

---

## Tech Stack

- **Language:** TypeScript
- **Runtime:** Node.js
- **APIs:** OpenWeatherMap, NewsAPI

---

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm

### Installation

```bash
npm install
```

### Running Each Version

```bash
# Callback version
npm run dev:callback

# Promise version
npm run dev:promise

# Async/Await version
npm run dev:async
```

---

## Project Structure

```
src/
├── versions/
│   ├── callbackVersion.ts   # Callback-based async
│   ├── promiseVersion.ts    # Promise chaining
│   └── asyncAwaitVersion.ts # Async/await
└── utils/
    ├── fetchWeather.ts      # Weather API helper
    └── fetchNews.ts         # News API helper
```

---

## Key Concepts

**Callbacks** — Functions passed as arguments and called when async work completes. Simple but can lead to deeply nested "callback hell."

**Promises** — Objects representing a future value. Chainable with `.then()` and `.catch()`, making async flow more readable.

**Async/Await** — Syntactic sugar over Promises. Makes async code look and behave like synchronous code. The most modern and recommended approach.

**Promise.all()** — Runs multiple async operations concurrently and waits for all to resolve. Faster than sequential when results are independent.

**Promise.race()** — Runs multiple async operations concurrently and resolves as soon as the first one settles.