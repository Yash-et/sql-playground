# SQL Playground

**An interactive, browser-based SQL learning and experimentation environment.**

SQL Playground helps learners understand SQL through hands-on experimentation. It combines an interactive SQL workspace, browser-based SQLite execution, database exploration, and guided learning support in a beginner-friendly interface.

## Features

- **SQL Editor:** Interactive SQL editing with CodeMirror 6 and SQLite syntax highlighting.
- **SQL Execution:** Execute SQL queries locally in the browser using sql.js.
- **Database Explorer:** Browse database tables and inspect table schemas.
- **Query Results:** View query results, column headers, and execution errors.
- **Learning Space:** Follow guided SQL exercises with contextual learning tips and answer validation.
- **Saved Queries:** Save, load, and delete queries.
- **Local Persistence:** Preserve workspace queries and learning progress using IndexedDB.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 + TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS 4 |
| SQL Editor | CodeMirror 6 |
| SQL Engine | SQLite via sql.js |
| Local Persistence | IndexedDB |
| Testing | Vitest + React Testing Library |
| Icons | Lucide React |

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

```bash
git clone https://github.com/Yash-et/sql-playground.git
cd sql-playground
npm install
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Testing

```bash
npm run test
```

### Linting

```bash
npm run lint
```

## Project Structure

```text
src/
├── app/
├── components/
├── engine/
├── features/
│   ├── database/
│   ├── editor/
│   ├── learning/
│   ├── persistence/
│   ├── results/
│   └── workspace/
├── hooks/
├── services/
├── styles/
├── types/
├── utils/
├── App.tsx
└── main.tsx

tests/
docs/
```

## Current Development Status

**SQL Playground v1.0 - Release preparation**

The core application features and integration checks are complete.

- SQL editing and execution.
- Database exploration and result presentation.
- Guided SQL learning experience.
- Saved queries and local persistence.
- Automated regression tests.
- Responsive layout verification.
- Basic accessibility review.

### Verification

Latest verification results:

- **43 automated tests passed**
- ESLint completed without errors.
- Production build completed successfully.

## Execution Isolation

SQL execution currently uses sql.js in the browser. Web Worker execution is deferred beyond v1.0 and may be considered for a future release.

## App Images
<p align="center"> <img width="1920" height="1080" alt="Screenshot (7443)" src="https://github.com/user-attachments/assets/52389cdd-31e5-4630-8199-3d4d82030b7f" /> <strong>Testing</strong></p>

<p align="center"> <img width="1920" height="1080" alt="Screenshot (7447)" src="https://github.com/user-attachments/assets/44a0fef1-c300-4528-ae64-eb86d97f3b9c" /><strong>v1.0</strong></p>

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Development Roadmap](docs/ROADMAP.md)

## Development

The project is developed incrementally, with milestones verified through automated tests, linting, manual testing, and production builds.

```
