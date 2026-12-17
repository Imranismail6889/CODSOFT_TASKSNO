# Atelier — Objects for everyday

**Live website:** [Atelier — Objects for everyday](https://imranismail6889.github.io/CODSOFT_TASKSNO/e-commerce/)

A responsive, animated homewares storefront built with React and Vite. The interface includes product search and category filters, sorting, product detail views, saved pieces, persistent shopping cart, quantity controls, a shipping progress bar, a demo account form, and a demo checkout with a confirmation state. Shopping preferences are stored in the browser's local storage.

## Run locally

```sh
cd "e-commerce"
npm install
npm run dev
```

## Build for static hosting

```sh
npm run build
```

Deploy the generated `dist/` directory to Netlify, GitHub Pages or another static host. The checkout and account screens are functional demonstrations using local browser state. They do not process a real payment or provide server-backed authentication. For live transactions, connect a server-side payment provider such as Stripe and a secure backend before accepting orders. Product photography is loaded from Unsplash; fonts are loaded from Google Fonts.

