# Nexa AI
A unified AI workspace for multi-model chat, model comparison, research, document workflows and creative generation.

## Stack
- Next.js 15 / React 19 / TypeScript
- Tailwind CSS
- Supabase Auth, Postgres and Storage
- Server-side provider adapters
- Vercel deployment

## Getting started
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## Status
Initial app foundation and workspace shell. AI execution, authentication, database migrations, billing, file processing and generation providers remain to be integrated.

## Security
- Never commit real API keys or secrets.
- Keep provider credentials server-side.
- Enforce tenant isolation with Supabase Row Level Security.
- Record credit changes in a transactional ledger.
- Verify billing webhooks before changing subscription state.
