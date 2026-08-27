# Scene Stealers — React + Tailwind UI

A movie-story themed clothing/keyring ecommerce front-end, built with React (Vite) and Tailwind CSS, split into reusable components.

## Run it locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    Header.jsx        sticky nav, cart button, hamburger
    MobileNav.jsx      slide-in mobile menu
    BulbRow.jsx        dynamic marquee chase-light row
    Hero.jsx           marquee headline section
    FilmStrip.jsx       scrolling sprocket-hole divider
    NowScreening.jsx / PosterCard.jsx   fictional film collections
    Wardrobe.jsx / TicketCard.jsx       t-shirt products (ticket-stub cards)
    PropRoom.jsx        keyring products (swaying props)
    BehindSeams.jsx     scroll-reveal brand story timeline
    Newsletter.jsx      email signup
    Footer.jsx          footer nav + scrolling credits roll
    CartDrawer.jsx       slide-in cart with running total
  context/
    CartContext.jsx     cart state (add/remove/total/drawer open)
  hooks/
    useReveal.js         IntersectionObserver scroll-reveal hook
  data/
    content.js           all copy/product data in one place — edit here
  index.css              Tailwind layers + a few custom effects (film grain, ticket clip-path, perforation)
  App.jsx                page assembly
  main.jsx                React entry point

tailwind.config.js         brand color tokens, fonts, custom keyframes
```

## Notes

- All product/collection data lives in `src/data/content.js` — update names, prices, and copy there without touching component code.
- Colors and animation timings are defined once in `tailwind.config.js` (extend.colors / extend.keyframes) so the whole theme can be restyled from one place.
- The design is fully responsive (mobile hamburger menu, single-column grids under 640px) and respects `prefers-reduced-motion`.
- This is UI only — "Add to Cart" and "Notify Me" work client-side in React state; there's no backend yet. Ready to wire up to a real product/orders API when you want to go full stack.
