# ShopNest — Premium Food & Dessert Store

A responsive React shopping website inspired by the uploaded pastel editorial storefront reference. The project is adapted for ShopNest and its food categories, rather than copying the reference brand.

## Features

- Home page with hero banner, category showcase, featured products, story, testimonials, community strip and newsletter.
- Products page with Axios data fetching, loading/error states, search and category filters.
- Product detail route using React Router `useParams()`.
- Global cart state using Context API and `useContext()` (no cart prop drilling).
- Add to cart, remove item, increase/decrease quantity, clear cart.
- Subtotal, estimated 5% tax and total.
- Contact form with controlled inputs and a demo success state.
- Responsive desktop, tablet and mobile layout.
- Cart is saved in browser localStorage.

## Tech stack

React 18, Vite, React Router DOM 6, Axios, Context API, Lucide React, CSS.

## Run locally

1. Extract the ZIP.
2. Open the `shopnest-premium` folder in VS Code.
3. Open a terminal in that folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the localhost URL printed in the terminal.

## Product data / API

By default, Axios fetches `public/products.json` at `/products.json`.

To connect a backend API, create `.env` in the project root:

```env
VITE_API_URL=http://localhost:5000/api/products
```

The API should return either an array of products or an object with a `products` array. Each product should include:

- `id`
- `name`
- `category`
- `price`
- `description`
- `image`

## Routes

| Route | Page |
|---|---|
| `/` | Home |
| `/products` | Products |
| `/products/:id` | Product Detail |
| `/cart` | Cart |
| `/contact` | Contact |

## Build for deployment

```bash
npm run build
```

The production files are generated in `dist/`.

### Netlify

- Push the project to GitHub.
- Import the repository in Netlify.
- Build command: `npm run build`
- Publish directory: `dist`
- `public/_redirects` is included for React Router page refresh support.

## Notes

- Product images are loaded from Unsplash URLs and require an internet connection.
- The contact form is frontend-only; it does not send messages to a server.
- Checkout is a demo button only. No payment gateway or order backend is connected.
- The 5% tax is an assignment estimate, not a real tax calculation.
- Replace sample contact details before presenting this as a live business website.
