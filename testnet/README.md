# Al Rifai Market | الرفاعي ماركت

Pi Network marketplace (Testnet). Static site + Netlify Functions.

## Deploy (Netlify)
- Publish directory: `.` (see netlify.toml)
- Functions directory: `netlify/functions`

## Environment variables (set in Netlify, never commit values)
- `PI_NETWORK=testnet`
- `PI_API_KEY` — Pi app API key (Testnet)
- `PI_APP_WALLET_SEED` — app wallet private seed (Testnet)
- `ADMIN_PI_USERNAME` — Pi username allowed into the admin dashboard

Catalogue, support settings, admin PIN and orders persist in Netlify Blobs via `/.netlify/functions/store` (public read for products/support, Pi-verified writes).

The A2U test reward endpoint (`/.netlify/functions/a2u-test-reward`) only runs when `PI_NETWORK=testnet` and pays a fixed 0.01 Test-Pi once per Pi user.

## Prices and product images (Testnet)
Default catalogue prices are Testnet prices (the original list divided by 100, e.g. phones 2.45–9.00 π). Ahmed must set real Pi prices and confirm stock/fulfilment before Mainnet listing; prices can be edited per product in the admin dashboard.
Product images in `img/products/` are interim locally hosted illustrations (no external image dependency) until Ahmed supplies real product photos.
