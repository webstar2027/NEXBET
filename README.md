# NEXBET — Integrated sportsbook platform foundation

This is one project containing the Vite website, Express API, PostgreSQL schema, admin API foundation, wallet ledger foundation, virtual football data model, and payment-provider gates. Brand assets include the supplied NEXBET crown logo.

## Run locally
1. Install Node.js 20 or newer and PostgreSQL.
2. Copy `.env.example` to `.env`; set `DATABASE_URL` and a long random `JWT_SECRET`. Keep `ENABLE_REAL_MONEY=false`.
3. Create a PostgreSQL database, then run `psql "$DATABASE_URL" -f database/schema.sql`.
4. Run `npm install`, then `npm run dev`. Website: http://localhost:5173, API: http://localhost:4000/api/health.

## Included now
- Responsive NEXBET branded sportsbook interface and sport filters.
- Bet slip selection and potential-return calculation (display only; no real stake is accepted).
- Sign-in/registration API with bcrypt password hashing and JWT sessions.
- PostgreSQL schema for users, wallet ledger, events, markets, selections, bets, support and virtual matches.
- Authenticated wallet endpoints and admin overview/user endpoints.
- Paystack and Flutterwave provider status/configuration gates.
- Render deployment blueprint and environment template.

## Not enabled / still required before real-money launch
This is the first integrated engineering release, not a certified production sportsbook. Real-money bet placement, deposits and withdrawals are intentionally blocked. The UI currently uses clearly illustrative sample fixtures/odds. Before launch, the operator must obtain and validate the relevant Nigerian/FCT/state authorisations; obtain written Paystack and Flutterwave approval for betting transactions; select a licensed sports-data/odds provider; complete KYC/age verification, AML, responsible-gambling, fraud and security controls; implement provider webhooks and idempotent ledger posting; complete independent virtual-game fairness testing; and run security, load and settlement tests. A database administrator must provision an initial admin securely; never make a public admin-registration endpoint.

## API routes
- `GET /api/health`
- `POST /api/auth/register`, `POST /api/auth/login`
- `GET /api/wallet`, `GET /api/wallet/transactions` (JWT required)
- `GET /api/payments/status`, `POST /api/payments/initialize`, `POST /api/payments/withdraw`
- `GET /api/bets/mine`, `POST /api/bets` (real-money action blocked)
- `GET /api/admin/overview`, `GET /api/admin/users` (admin JWT required)

Never commit `.env`, payment secrets, production database credentials, or customer data to GitHub.
