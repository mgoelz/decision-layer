# ADR 0001: Product principles

## Status

Accepted

## Context

The project could easily drift into generic documentation tooling or a broad workflow platform.

## Decision

We will optimize for developer control before AI agent execution.

We will keep the first product loop narrow:

- read a spec bundle
- extract a small number of reviewable decisions
- emit portable guardrails

## Consequences

This will likely delay broader integrations and visual layers, but it protects simplicity and product clarity.
