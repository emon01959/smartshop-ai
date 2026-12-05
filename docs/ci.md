# Continuous integration

GitHub Actions runs dependency installation, Prisma client generation, and a Next.js production build on pushes to `main` and pull requests targeting `main`. The workflow intentionally does not enable pnpm's setup-node cache until a lockfile is committed.
