# Assignment App - React + TypeScript + Vite

A minimal React + TypeScript app bootstrapped with Vite. This guide explains how to set up, run, and build the project step-by-step.

## Prerequisites

- Node.js 18+ (recommended) or 20+
- One package manager installed:
  - pnpm (preferred, a `pnpm-lock.yaml` is present)
  - or npm
  - or yarn

Check versions:

```bash
node -v
pnpm -v   # optional
```

## 1) Install dependencies

Using pnpm (recommended):

```bash
pnpm install
```

Using npm:

```bash
npm install
```

Using yarn:

```bash
yarn install
```

## 2) Run the app in development

Starts Vite dev server with HMR.

```bash
# pnpm
pnpm dev

# or npm
npm run dev

# or yarn
yarn dev
```

Open the URL shown in the terminal, typically:

- http://localhost:5173

## 3) Lint the code

```bash
# pnpm
pnpm lint

# or npm
npm run lint

# or yarn
yarn lint
```

## 4) Build for production

Type-checks and creates a production build in `dist/`.

```bash
# pnpm
pnpm build

# or npm
npm run build

# or yarn
yarn build
```

## 5) Preview the production build

Serves the built `dist/` locally to verify the production output.

```bash
# pnpm
pnpm preview

# or npm
npm run preview

# or yarn
yarn preview
```

## Project scripts (from package.json)

- `dev` — start Vite dev server
- `build` — type-check (tsc -b) and build
- `lint` — run ESLint on the project
- `preview` — preview the production build

## Project structure

- `src/` — React application source code
- `index.html` — Vite entry HTML
- `vite.config.ts` — Vite configuration
- `tsconfig*.json` — TypeScript configs

## Troubleshooting

- If the dev server port is in use, Vite will suggest another port or you can specify one:
  ```bash
  pnpm dev -- --port 5174
  ```
- If you see TypeScript or ESLint errors, run `pnpm lint` and check `tsconfig.app.json`/`tsconfig.node.json` for configuration.

---

## Appendix: Original Vite Template Notes

This project was created from the React + TypeScript + Vite template. The original template notes are retained below for reference.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

React Compiler: The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

Expanding the ESLint configuration: For production apps, consider enabling type-aware rules using `tseslint.configs.recommendedTypeChecked` or `strictTypeChecked` and optionally stylistic rules.
