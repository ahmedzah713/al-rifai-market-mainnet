# Al Rifai Market

One repository, two deployments:

- `mainnet/` — Pi Mainnet app, deployed by Vercel (project root directory: `mainnet`).
- `testnet/` — Pi Testnet app, deployed by Netlify (base directory: `testnet`).

Each folder carries its own `validation-key.txt`, backend functions and
environment variables. Secrets live only in the hosting dashboards, never
in this repository. A push to `main` redeploys both apps.

