# Next.js E-commerce Product Catalog (Redux Toolkit)

This project implements a multi-page e-commerce catalog using:

- Next.js Pages Router with server-side rendering
- Redux Toolkit for global state (`cart`, `wishlist`)
- Tailwind CSS for UI styling
- FakeStoreAPI as the product data source
- Docker and Docker Compose for one-command startup

## Features Implemented

- Home page with featured products
- Product listing page at `/products` using `getServerSideProps`
- Server-side pagination (10 items per page)
- Category filter via URL query (`/products?category=electronics`)
- Debounced search input with `data-testid="search-input"`
- Product details page at `/products/[id]`
- Add to cart and wishlist from product detail and listing pages
- Cart page with quantity update and remove item actions
- Toast notifications for cart/wishlist actions
- Dynamic SEO meta tags on product detail pages
- Health check API endpoint at `/api/health`
- Dev-only verification hooks on `window`

## Verification Hooks (Development)

The following functions are exposed in development mode:

- `window.getCartState()`
- `window.getWishlistState()`
- `window.getDebounceStatus()`
- `window.getLastToastMessage()`

## Environment Variables

Create a `.env.local` file from `.env.example`:

```env
NEXT_PUBLIC_API_URL=https://fakestoreapi.com
PORT=3000
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Docker Setup

```bash
docker-compose up --build -d
docker-compose ps
```

The `app` service exposes port `3000` and includes a healthcheck hitting:

- `http://localhost:3000/api/health`

## Core Routes

- `/` home page
- `/products` SSR listing with pagination and category filters
- `/products/[id]` dynamic product detail page
- `/cart` shopping cart state management
- `/wishlist` wishlist state management

## Tech Stack

- Next.js
- React
- Redux Toolkit
- React Redux
- SWR (installed)
- Axios
- Tailwind CSS
- React Toastify
