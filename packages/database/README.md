# Database package

The PostgreSQL schema is maintained in `prisma/schema.prisma`.

From the repository root:

```bash
pnpm db:generate
pnpm db:migrate
pnpm db:studio
```

Tenant-owned tables include `businessId` directly or are reachable through a parent record. All server-side reads and writes must be scoped to a business membership resolved from the authenticated session. Never accept a trusted tenant ID from the browser.
