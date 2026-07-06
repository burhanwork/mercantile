# Mercantile

A small mobile shopping app for a fictional menswear-and-more label called
Mercantile. Built as a front-end exercise: three screens, real state, no backend.

<p>
  <img alt="React" src="https://img.shields.io/badge/React-19-111?style=flat-square" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-111?style=flat-square" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-111?style=flat-square" />
</p>

## Screens

- **Home** — category chips (New in / Men / Women / Accessories), the Autumn Edit
  hero, and a 2-up product grid. Chips filter the grid; the bag icon jumps to checkout.
- **Product** — big product image, size and colour selectors, an "Add to bag" CTA
  that carries the price, and collapsible Details / Shipping sections.
- **Checkout** — line items, a saved delivery address, a Visa card row, and a
  totals block that recomputes as you add or remove items.

Everything is phone-width (max 430px) and centred, so it reads the same on a
laptop as it does on a phone.

## Running it

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build
npm test         # unit + interaction tests (vitest)
```

## How it's put together

State lives in `App.tsx` — the current route, the active category, the cart, and
saved items. Screens are presentational components that take data and callbacks.
Mock catalogue data sits in `src/data/mock.ts`; styling is hand-written CSS in
`src/theme.css` (Georgia headings, ink on sand, no UI framework).

```
src/
  App.tsx            navigation + cart state
  theme.css          all styling
  data/mock.ts       products, cart, helpers
  components/         StatusBar, TabBar, ProductCard
  screens/           Home, Product, Checkout
```

## Notes

Prices are in PKR just for flavour. There's no real payment or persistence — the
cart resets on refresh, which is fine for a demo of the UI and the interactions.
