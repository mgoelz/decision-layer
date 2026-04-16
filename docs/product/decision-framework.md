# Decision Framework

Use this checklist before adding a feature, integration, workflow, abstraction, or visual surface.

## The core filter

A proposal should survive all four questions below.

### 1. Does it reduce overload?

Does this help the developer avoid reading or processing more than necessary before implementation starts?

Good signs:
- compresses a large input into a smaller actionable output
- removes irrelevant detail from the critical path
- reduces switching between tools or views

### 2. Does it surface a hidden implementation decision?

Does this make an important choice, dependency, ambiguity, or risk more explicit?

Good signs:
- reveals a technical decision buried in prose
- highlights something the agent will otherwise infer silently
- turns vague text into a clear choice or constraint

### 3. Does it improve control before agent action?

Does this help the developer make or approve a decision before code is generated or changed?

Good signs:
- improves the preflight review
- sharpens the readiness verdict
- strengthens the handoff artifact
- prevents silent drift or unapproved assumptions

### 4. Is it simple enough for a stressed developer?

Can a developer understand the value and use the feature quickly, without learning a new workflow?

Good signs:
- understandable in one sentence
- useful in under 30 seconds
- no extra configuration unless truly necessary
- minimal UI and conceptual overhead

If the answer is "no" to any of these questions, the proposal is likely not ready.

## The second filter

If a proposal passes the core filter, ask these next questions.

### Is this core or optional?

Core proposals improve:
- decision extraction
- ambiguity detection
- assumption prediction
- readiness evaluation
- guardrail generation
- nearby usage

Optional proposals include:
- advanced visualizations
- collaboration workflows
- analytics layers
- broad platform reach
- framework-specific polish

Default to postponing optional proposals.

### Does this belong in MVP?

MVP work should:
- strengthen the core loop
- reduce friction in the core user journey
- improve output quality in obvious ways

It should not:
- introduce a new product surface without strong need
- add broad infrastructure before proof of demand
- create maintenance burden out of proportion to user value

### What is the simplest acceptable version?

Before building the full idea, define the smallest shippable version.

Examples:
- a plain text decision list before a graph view
- one integration before three
- one durable output artifact before multiple formats
- repo-local config before cloud settings

### What should we cut to preserve simplicity?

Every proposal should include at least one thing we are explicitly not doing.

If we cannot say what we are cutting, the scope is probably too vague.

## Proposal template

Use this format in issues, discussions, and pull requests for product-facing changes.

### Problem
What user problem are we solving?

### User moment
At what exact moment in the workflow does this matter?

### Hidden decision or risk
What becomes explicit that was previously buried or implicit?

### Proposed change
What are we adding or changing?

### Why this is simple
Why is this the smallest useful version?

### What we are not doing
What are we deliberately cutting or postponing?

### How this affects the core loop
How does this improve clarity before delegation?
