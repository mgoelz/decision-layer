# Contributing to the Product Direction

This file exists to help contributors propose features, integrations, and design changes without drifting away from the core mission.

Before opening a product-facing issue or pull request, read:

- [`docs/product/principles.md`](./docs/product/principles.md)
- [`docs/product/first-principles.md`](./docs/product/first-principles.md)
- [`docs/product/decision-framework.md`](./docs/product/decision-framework.md)
- [`docs/product-doctrine.md`](./docs/product-doctrine.md)

## What we are trying to achieve

DecisionLayer helps developers stay in control of AI-driven implementation by turning large specs into a small set of reviewable decisions, risks, and constraints before an agent starts coding.

## What strong contributions usually do

Strong product contributions usually improve one or more of these areas:
- extracting better implementation decisions
- surfacing ambiguities earlier
- predicting likely risky agent assumptions
- improving the readiness verdict
- strengthening the guardrail output
- reducing friction at the human-to-agent handoff

## What weak contributions often do

Weak product contributions often:
- add a lot of UI without improving decision quality
- create a separate workflow developers must remember to open
- broaden the scope into generic documentation or project management
- add integrations that do not improve the core loop
- optimize for novelty rather than trust and control

## How to frame a product proposal

When proposing a feature, answer these questions clearly:

1. What exact user moment are we improving?
2. What hidden decision, ambiguity, or risk becomes explicit?
3. How does this help before agent action, not after?
4. Why is this the simplest useful version?
5. What are we deliberately not building yet?

## Preferred proposal shape

Use this template in issues or PR descriptions.

### Summary
One or two sentences.

### Problem
What user pain are we addressing?

### User moment
Where in the workflow does it matter?

### Proposal
What are we adding or changing?

### Why this aligns with the doctrine
Which principle does it support?

### Simplicity check
Why is this simple enough to justify?

### Non-goals
What are we not doing in this proposal?

### Validation
How should we know whether this helped?

## A final rule

If a proposal makes the product more impressive but less obvious, be very careful.

We are trying to build a trusted control layer, not a feature museum.
