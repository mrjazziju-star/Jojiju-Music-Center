# Jojiju Music Center

Website and online shop for Jojiju Music Center: instruments, music classes, and
payments through eSewa and Khalti.

## Stack

- React 18 + Vite
- Supabase (database for products and classes)
- eSewa and Khalti for payments (see `src/lib/payments.js`)

## Run locally

1. Install Node.js
2. Copy `.env.example` to `.env` and fill in your Supabase values
3. Run `npm install`
4. Run `npm run dev`

## Folders

- `src/components` : page pieces (header, class list, product list, cart)
- `src/lib` : Supabase client, payment helpers, price formatting
- `src/data` : sample products and classes used until Supabase is connected
