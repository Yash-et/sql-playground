# SQL Playground

**An interactive, browser-based SQL learning and experimentation environment.**

SQL Playground is designed to help learners understand SQL through hands-on experimentation. It combines an interactive SQL workspace with contextual learning support in a clean, beginner-friendly interface.

## Project Goals

- Provide an accessible SQL experimentation environment.
- Enable browser-based SQL execution using SQLite.
- Help learners understand SQL concepts through practical exercises.
- Present query results in an intuitive interface.
- Support a progressive learning experience.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 + TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS 4 |
| SQL Editor | CodeMirror 6 |
| SQL Engine | SQLite via sql.js |
| Execution Isolation | Web Workers (planned) |
| Local Persistence | IndexedDB (planned) |
| State Management | React Context |
| Testing | Vitest + React Testing Library |
| Icons | Lucide React |

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

```bash
git clone <repository-url>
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
├── contexts/
├── engine/
├── features/
│   ├── editor/
│   ├── learning/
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

**Milestone 1 - Repository Setup, Architecture and UI Foundation**

- Repository initialization
- React and TypeScript setup
- Tailwind CSS configuration
- Initial application shell
- Workspace and learning interface
- Testing infrastructure
- Initial application rendering tests

SQL editor integration, query execution, database management and persistence remain subsequent implementation work.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Development Roadmap](docs/ROADMAP.md)

## Development

The project is being developed incrementally, with individual milestones verified through tests, linting and production builds.


```
