# Areez Jewels

A responsive jewellery storefront concept built with Next.js App Router, TypeScript, Tailwind CSS 4, Radix Slot and shadcn-style UI primitives.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

- `app/` — homepage, checkout route, metadata and global styles
- `components/` — navigation, product cards, UI button and store context
- `lib/products.ts` — sample product and collection catalog
- `lib/utils.ts` — class name utility for reusable Tailwind components

The cart is stored locally in the browser. Checkout is a front-end demo; connect a payment provider, verified product inventory, shipping rates, and order backend before accepting real orders. Product prices, reviews and fulfilment details are illustrative starter content. Product photography loads from Unsplash.

