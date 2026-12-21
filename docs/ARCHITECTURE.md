# SQL Playground - Architecture

## 1. Overview

SQL Playground follows a modular frontend architecture built with React and TypeScript.

The application separates user-facing features, SQL execution infrastructure, reusable components and supporting services.

The SQL engine is designed to remain independent of the presentation layer.

## 2. High-Level Architecture

```text
React Application
       |
       v
Application Shell
       |
       +---- Navigation
       |
       +---- Workspace
       |       |
       |       +---- SQL Editor
       |       |
       |       +---- Query Results
       |
       +---- Learning Interface
       |
       v
Application Services
       |
       +---- SQL Engine
       |       |
       |       +---- SQLite
       |       |
       |       +---- Web Worker
       |
       +---- Persistence
               |
               +---- IndexedDB
```

The SQL engine, worker execution and persistence components represent the planned architecture; they are not yet fully implemented.

## 3. Directory Responsibilities

### `src/app/`

Application-level configuration, providers and routing.

### `src/components/`

Reusable interface components.

- `layout/` - application layout and header.
- `navigation/` - navigation and explorer components.
- `common/` - shared UI components.

### `src/features/`

Feature-oriented application modules.

- `workspace/` - SQL workspace.
- `editor/` - SQL editing interface.
- `results/` - query output presentation.
- `learning/` - contextual learning interface.

### `src/engine/`

SQL execution infrastructure.

- `sqlite/` - SQLite initialization and execution.
- `workers/` - isolated query execution.

### `src/contexts/`

Shared React application state.

### `src/hooks/`

Reusable React hooks.

### `src/services/`

Application services, including future persistence operations.

### `src/types/`

Shared TypeScript interfaces and type definitions.

### `src/utils/`

Reusable utility functions.

### `src/styles/`

Global styling and design-system foundations.

### `tests/`

Application and feature tests.

## 4. Technology Decisions

| Technology | Purpose |
|---|---|
| React | Component-based interface |
| TypeScript | Static type safety |
| Vite | Development and production builds |
| Tailwind CSS | Styling |
| CodeMirror 6 | SQL editing |
| sql.js | Browser-side SQLite |
| Web Workers | Non-blocking SQL execution |
| IndexedDB | Local persistence |
| Vitest | Unit and integration testing |

## 5. Execution Architecture

The intended SQL execution lifecycle:

1. User writes a SQL query.
2. The workspace submits the query to the execution layer.
3. The execution layer communicates with SQLite.
4. Query results or errors are returned.
5. The results interface renders the response.

Web Worker isolation is planned to prevent expensive query execution from blocking the interface.

## 6. Persistence Strategy

IndexedDB is planned for local persistence of relevant workspace data, including saved queries and learning progress.

The application is designed to support a guest-first experience without requiring account registration.

## 7. Design Principles

- Separation of concerns.
- Reusable components.
- Browser-first operation.
- Type-safe implementation.
- Modular feature development.
- Independent SQL execution infrastructure.
- Testable application logic.

## 8. Current Implementation Boundary

The initial milestone establishes the repository, application shell, styling foundation and testing infrastructure.

The actual CodeMirror integration, SQLite initialization, worker communication and IndexedDB persistence are subsequent implementation tasks.

