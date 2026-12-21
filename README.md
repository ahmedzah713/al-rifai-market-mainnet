# Al Rifai Market — Mainnet (Vercel)

Mainnet build paired with the Market Testnet app on Netlify. Do not deploy
Testnet secrets here.

## Before Pi portal verification
1. Create the Mainnet app in the Pi Developer Portal, paired with the
   Market Testnet app, using this deployment URL.
2. Replace `validation-key.txt` with the Mainnet validation key from the
   portal, then redeploy and verify in the portal.
3. In Vercel project settings add env vars (Ahmed enters secrets himself):
   - `PI_API_KEY` — Mainnet app API key from the portal
   - `PI_NETWORK=mainnet`, `ADMIN_PI_USERNAME=Ahmedzah71`
   - Connect a Vercel Blob store so `BLOB_READ_WRITE_TOKEN` is added;
     without it the catalogue/orders cannot persist (writes return 503).
4. Apply for the Mainnet app wallet after 5 unique Testnet A2U wallets.
