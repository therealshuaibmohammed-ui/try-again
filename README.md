# Credit Meter — unfinished starting point
MIT-licensed synthetic demo. Never attach it to an actual customer database.
1. Install Node 22+; run npm install.
2. Copy .env.example to .env.local and set DATABASE_URL (direct Neon connection), DEMO_TOKEN (random secret).
3. On disposable database only, run ALLOW_DEMO_SEED=yes npm run seed.
4. npm run dev; visit localhost:3000 and enter token.
5. npm run replay. This initial script generates traffic but does not evaluate results.
Deploy via GitHub web upload and import in Vercel. Configure DATABASE_URL and DEMO_TOKEN.
