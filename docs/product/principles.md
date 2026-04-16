# Product Principles

These principles are the durable rules for DecisionLayer. When tradeoffs are unclear, use these as the default decision framework.

## 1. Clarity before delegation

Our job is to help developers understand what matters before an AI agent starts coding.

We optimize for the moment right before implementation begins. If a feature does not improve clarity or control at that moment, it is probably not core.

## 2. Decision-first, not summary-first

We are not building a better markdown summary tool.

We turn prose into:
- decisions
- constraints
- ambiguities
- risks
- approvals

Summaries are only useful when they make decisions easier.

## 3. Simplicity wins

The product must stay simple for users and for contributors.

That means:
- show the minimum needed for action
- prefer one clear workflow over multiple modes
- avoid features that create more process than they remove
- cut visual or technical complexity unless it clearly improves control

A stressed developer should be able to understand the output in under 30 seconds.

## 4. Nearby by default

DecisionLayer should live close to where developers already work:
- near the spec artifacts
- near the review loop
- near the agent handoff

Separate dashboards are weaker than nearby workflows. Distance reduces usage.

## 5. Output must shape behavior

Insight alone is not enough.

The output must influence what the agent does next. That is why durable artifacts such as `agent-guardrails.yaml` matter.

If a feature informs but does not influence action, treat it with skepticism.

## 6. Action beats completeness

We do not need to surface every detail in a spec. We need to surface the details that matter for safe implementation.

Completeness is not the goal. Trust and control are the goal.

## 7. Predict the agent, not just the document

A spec is only risky when an agent acts on it.

We should always ask:
- What will the agent probably assume?
- What hidden choice will it make by default?
- What could go wrong if the human does nothing?

## 8. Preserve developer authorship

DecisionLayer should help developers remain the owner of key implementation decisions.

We do not replace judgment. We support it.

## 9. Prefer portable foundations

Use simple, repo-friendly, inspectable building blocks where possible.

Avoid designs that lock the product too tightly to one framework, one IDE, or one workflow before the core loop is proven.

## 10. Non-goals matter

We should be explicit about what we are not building.

Strong non-goals protect simplicity, reduce roadmap drift, and help contributors focus on the real problem.
