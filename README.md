# ShopEase — Product Listing & Detail App

A small e-commerce catalog built for the Leegality Frontend Engineer assessment, using the [DummyJSON Products API](https://dummyjson.com/docs/products).

## Tech Stack

- React 18 (functional components + hooks)
- React Router v6
- Vite (build tool)
- Plain CSS (no UI library, per the assignment's guidance to avoid heavy libraries)

## Setup Instructions

```bash
npm install
npm run dev       # starts dev server at http://localhost:5173
```

To build for production:

```bash
npm run build
npm run preview   # serves the production build locally
```

No environment variables or API keys are needed — DummyJSON is a public API.

## Project Structure

```
src/
  api/
    productApi.js       # All fetch calls live here (single source of truth for API access)
  components/
    Navbar.jsx
    Filters.jsx
    ProductGrid.jsx
    ProductCard.jsx
    Pagination.jsx
    StarRating.jsx
    Loader.jsx
    ErrorMessage.jsx
  pages/
    ProductListing.jsx  # Listing page: filters + grid + pagination
    ProductDetail.jsx   # Detail page for a single product
  App.jsx               # Route definitions
  main.jsx              # App entry point
  index.css             # Global styles
```

## Assumptions Made

- **Brand filter is a multi-select**, since the assignment allowed either single or multi-select and multi-select is more useful for a real shopper.
- **Category filter is single-select**, matching the mockup, which shows checkboxes but only one category highlighted at a time in the example flow.
- **DummyJSON has no server-side query params for price or brand**, so once a category's product list is fetched, price/brand/search filtering and pagination all happen on the client. The category itself is still fetched from the server (`GET /products/category/{slug}`) so the dataset for each category stays accurate and reasonably sized.
- **Page size is fixed at 8 products**, matching the mockup's 2x4 grid.
- A product's `thumbnail` field is used for grid/listing cards; `images` are not carousel'd on the detail page since the mockup only shows a single image.

## Architectural Decisions

- **Filters live in the URL (`useSearchParams`)**, not in component state. This was the key decision that satisfies the requirement "previously selected filters should remain applied when navigating back" — since the listing page's filters are fully described by its URL, clicking Back via `navigate(-1)` on the detail page restores the exact same URL, and therefore the exact same filters, without any extra state-passing or context needed.
- **API calls are isolated in `src/api/productApi.js`.** Components never call `fetch` directly — this keeps data-fetching logic testable and swappable independently of the UI.
- **Price inputs are "staged" locally** in the Filters component and only applied to the URL (and therefore the product list) when the user clicks **Apply** — this avoids re-filtering on every keystroke, as the assignment's mockup explicitly shows an Apply button.
- **Changing category or price/brand resets pagination to page 1**, per the assignment's filter behavior rules. Changing only the page number does not reset other filters.
- **Loading and error states are explicit components** (`Loader`, `ErrorMessage`) reused on both pages, with a retry button on errors.

## Improvements With More Time

- Add unit tests (e.g. Vitest + React Testing Library) for the filtering logic in `ProductListing.jsx`, since that's the most state-heavy part of the app.
- Debounce the search input so typing doesn't update the URL on every keystroke.
- Add a skeleton-loading grid instead of a centered spinner, for a less jarring loading state.
- Support real server-side pagination (`limit`/`skip`) for the "all products" view instead of fetching the full set and paginating client-side — this is a tradeoff made to keep client-side price/brand filtering simple within the assessment's time box.
- Add image lazy-loading fallbacks / placeholder states for broken thumbnail URLs.
