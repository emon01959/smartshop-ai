# SmartShop AI

AI-powered commerce operations workspace for online sellers.

## Foundation v0.1.0

This project is being built as a multi-tenant SaaS for Facebook commerce sellers and small online businesses in Bangladesh and international markets.

### Planned stack
- Next.js App Router + TypeScript
- Tailwind CSS
- PostgreSQL + Prisma
- Auth.js credentials authentication
- Zod validation and bcrypt password hashing

### Initial modules
- Business workspace and authentication
- Responsive business dashboard
- Orders, products, inventory and customers
- Multi-tenant data model
- AI assistant and commerce integrations (later phases)

### Local requirements
- Node.js 20.10+
- pnpm 9+
- Docker Desktop or PostgreSQL 16+

### Setup
1. Copy `.env.example` to `apps/web/.env`.
2. Set a strong `AUTH_SECRET` and a PostgreSQL `DATABASE_URL`.
3. Start PostgreSQL: `docker compose up -d`.
4. Install packages: `pnpm install`.
5. Generate Prisma client: `pnpm db:generate`.
6. Run migrations: `pnpm db:migrate`.
7. Start development: `pnpm dev`.

Open http://localhost:3000 and register a workspace at `/register`.

### Security notes
- Never commit real secrets or API keys.
- Resolve the active business from the authenticated user's membership; never trust a browser-supplied business ID.
- Enforce tenant scope and permissions on every server-side operation.
- Payment and courier integrations must use official APIs and verified webhooks.

### Project status
Foundation source archive is available in the project handoff from the maintainer. Integrations, production email delivery, billing, and full CRUD coverage remain future work.

See `docs/roadmap.md` for the staged implementation plan.
