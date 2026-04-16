# Architecture Draft

This repository starts with a simple architecture on purpose.

## Design goals

- keep the core portable
- keep output artifacts stable
- let integrations stay thin
- avoid framework lock-in

## Proposed layers

### 1. Bundle discovery

Find the files that likely form a spec bundle.

Examples:

- `requirements.md`
- `spec.md`
- `design.md`
- `plan.md`
- `tasks.md`
- constitution or rules files

### 2. Normalization

Map raw files into a small internal model:

- intent
- constraints
- decisions
- ambiguities
- task groups
- risk signals

### 3. Analysis

Rank the few things a developer must review before implementation starts.

### 4. Output

Generate:

- human-readable decision preflight
- machine-readable `agent-guardrails`

### 5. Surfaces

Expose the core through:

- CLI first
- nearby integrations later

## Boundary rule

Core logic must not depend on a specific IDE or agent vendor.
