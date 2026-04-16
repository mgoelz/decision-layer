# Contributing

Thanks for your interest in DecisionLayer.

We want this project to stay useful, simple, and contributor-friendly. Before proposing large changes, read the product doctrine in [`docs/product-doctrine.md`](./docs/product-doctrine.md). It defines the core problem we are solving and the things we are deliberately not trying to become.

## Ground rules

- Keep the product focused on developer control before agent execution.
- Prefer simple, inspectable designs over clever abstractions.
- Avoid adding features that create more workflow than they remove.
- Default to repo-local and portable workflows.
- Document product-facing changes.

For product-facing ideas, also read [CONTRIBUTING_PRODUCT.md](./CONTRIBUTING_PRODUCT.md). It explains how to evaluate proposals against our product doctrine, first-principles approach, and simplicity standard.

## Good first contributions

- improve docs and examples
- refine the public guardrail schema
- add test fixtures for new spec bundle shapes
- improve extraction heuristics with clear before/after cases
- add adapters for common spec artifact naming conventions
- improve CLI ergonomics without increasing conceptual complexity

## Before opening a large PR

Open an issue first if your change affects:

- architecture
- public schemas
- repository layout
- contributor workflow
- governance
- roadmap priorities

## Development expectations

When code lands, it should come with:

- a clear motivation
- readable naming
- focused scope
- tests where behavior is being locked in
- docs updates when public behavior changes

## Commit style

Use short, descriptive commits. Conventional Commits are welcome but not required.

Examples:

- `feat(core): add readiness scoring skeleton`
- `docs: clarify non-goals in product doctrine`
- `test(core): add fixtures for plan-only bundles`

## Pull requests

A good PR should answer:

- What problem does this solve?
- Why is this the simplest way to solve it?
- What tradeoff did you choose?
- How should a reviewer validate it?

## Areas where we want opinions

We especially welcome contributions around:

- schema design
- sample spec bundles
- CLI workflow design
- IDE and agent integration ideas
- evaluation criteria for decision extraction quality

## Code of conduct

By participating in this project, you agree to follow our [Code of Conduct](./CODE_OF_CONDUCT.md).
