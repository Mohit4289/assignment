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


## How to use the app

1) Browse all products
- On the home page (`/`), you will see a list/grid of products.
- Each product card shows the image, name, and price with a `Details` button.

2) View product details
- Click the `Details` button on a product card to open its detail page at route `/product/:id`.
- The detail page shows the larger image, title, price, category, and description.

3) Add to cart
- On the detail page, click `Add to Cart` to add one unit of the product to your cart.
- A toast will briefly show: "Added to cart successfully".
- The cart is stored in your browser’s localStorage under the key `cart` and persists across reloads.

4) Buy now
- Click `Buy Now` on the detail page to add the item to the cart and immediately navigate to the cart page (`/cart`).

5) Manage your cart
- On the cart page:
  - Use `-` and `+` to decrease/increase quantity (minimum 1).
  - Click `Remove` to delete an item from the cart.
  - Click `Clear` to empty the entire cart.
  - Click `Checkout` to simulate placing an order (shows a confirmation alert).
- Use the `← Continue Shopping` link to go back to the products list.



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

