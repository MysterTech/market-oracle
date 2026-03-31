# Market Oracle

High-fidelity Next.js prototype for a portfolio-centric Indian market intelligence product.

## Stack

- Next.js
- React
- TypeScript
- Playwright capture tests

## Commands

```bash
pnpm install
pnpm dev
pnpm build
pnpm test:e2e
```

## Prototype Scope

- India-only mock portfolio and signal universe
- Feed-first Oracle Stack
- Morning Brief
- Signal Interrupts
- Impact Lens with causal graph

## Testing Notes

`pnpm test:e2e` captures:

- desktop Oracle Feed
- mobile Oracle Feed
- desktop Impact Lens

Artifacts are written to `test-results/`.
