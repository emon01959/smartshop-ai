# SmartShop AI Roadmap

## Phase 1 — Foundation
- [x] Monorepo and Next.js application scaffold
- [x] PostgreSQL and Prisma multi-tenant schema
- [x] Credentials authentication and workspace registration
- [x] Responsive marketing page and authenticated dashboard shell
- [ ] Local dependency installation and production build verification
- [ ] End-to-end authentication and tenant-isolation tests

## Phase 2 — Core commerce
- [ ] Product and category CRUD
- [ ] Customer CRM
- [ ] Order creation, editing and status history
- [ ] Transaction-safe inventory reservation and adjustment
- [ ] CSV import/export and printable invoice

## Phase 3 — Automation
- [ ] AI order extraction with human review
- [ ] Bangla and English customer reply assistant
- [ ] Product copy generation
- [ ] Daily business summaries

## Phase 4 — Integrations
- [ ] Official Meta APIs and webhook verification
- [ ] Courier adapters (Pathao, Steadfast, RedX, subject to access)
- [ ] Payment gateway adapters and reconciliation

## Phase 5 — SaaS operations
- [ ] Plans, subscriptions and usage enforcement
- [ ] Team roles and permission management
- [ ] Super-admin operations
- [ ] Monitoring, backups and deployment hardening

## Release discipline
A feature is complete only after server-side authorization, tests, error states, and documentation are in place. Never present demo data or mock integrations as live customer data.
