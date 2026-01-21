# Product Notes — Kareem Task Manager

## Purpose

This document contains product requirements, UX specifications, domain knowledge, and product decisions for this project. It serves as the **single source of truth** for what the product should do and how it should behave.

AI coding agents should reference this document for product requirements, UX flows, and domain context before implementing features.

---

## Product Vision

Kareem is an AI assistant embedded within PharmaForce that helps users **operate, maintain, and improve 340B programs**.

This project explores an evolution of Kareem from:
- a primarily conversational assistant to:
- a **task-aware, action-oriented collaborator**

The core idea:
> Kareem does background analysis, identifies work that needs to be done, and collaborates with users to complete it.

This prototype focuses on **how that collaboration feels**, not how it is technically implemented.

---

## Mental Model

Users should feel that:
- Kareem is *working on their behalf* even when they are not present
- Conversations are lightweight and exploratory
- Tasks are structured, purposeful, and progress-driven

This distinction is central:
- **Chats = thinking, explaining, exploring**
- **Tasks = doing, tracking, completing**

This distinction may evolve, but the idea of **different interaction modes** is fundamental.

---

## Interaction Philosophy

When generating UI, logic, or suggestions, prioritize:

1. **Clarity over cleverness**
2. **Product intuition over technical purity**
3. **Consistency with PharmaForce's existing enterprise UI feel**
4. **Reducing cognitive load for operational users**

Avoid patterns that feel:
- overly "developer-tool" oriented
- novelty-driven
- consumer-chatbot-like

This is an operational product, not a demo toy.

---

## Relationship to PharmaForce

This experience should feel like a **natural extension** of PharmaForce, not a separate product.

High-level principles:
- Visual language should align with PharmaForce conventions
- Tone should match enterprise healthcare operations
- Terminology should reflect real 340B workflows

Exact branding details, layout choices, and components may change over time.

---

## Design System & Styling

This repository maintains a **living stylesheet reference** (`stylesheet.md`) that defines design tokens, base components, and styling patterns aligned with PharmaForce's visual language.

**When designing or modifying UI elements:**

1. **Always reference `stylesheet.md` first** before creating new styles
2. Use existing design tokens (colors, spacing, typography, etc.) from the stylesheet
3. Prefer existing component classes over creating new ones
4. Maintain consistency with the established patterns and naming conventions

**When making styling changes or additions:**

1. **Update `stylesheet.md`** when:
   - Adding new design tokens (colors, spacing, etc.)
   - Creating new reusable component classes
   - Modifying existing component patterns
   - Introducing new interaction states or variants

2. Keep the stylesheet "living" by:
   - Adding new tokens/components as they emerge
   - Avoiding hard-coupling to specific layouts or screens
   - Documenting the purpose and usage of new additions
   - Maintaining the existing organizational structure

The stylesheet serves as the **single source of truth** for visual design decisions.

---

## Scope of This Prototype

This repository is primarily concerned with:
- UI structure
- Layout behavior
- Interaction states
- Visual hierarchy
- Conceptual workflows

It is **not** intended to:
- Implement backend services
- Connect to real data
- Define APIs
- Enforce security models
- Optimize performance
- Be production-ready

Agents should resist the urge to "productionize" unless explicitly asked.

---

## State & Behavior

The UI is expected to support **multiple interaction states**.

At a conceptual level:
- Users can converse with Kareem freely
- Users can also work through structured items Kareem has identified

How these states are implemented (routing, toggles, panels, etc.) is **intentionally flexible** and may change.

Agents should:
- Preserve the *idea* of distinct interaction contexts
- Avoid hard-coding assumptions about how many states exist or how they are triggered

---

## Content & Domain Awareness

Examples, placeholder text, and mock data should reflect:
- 340B program operations
- Claims and replenishment workflows
- Policy interpretation
- Audit readiness
- Variance analysis
- Covered entity and contract pharmacy dynamics

Avoid generic chatbot examples unrelated to healthcare operations.

---

## UX Specifications

### Center Panel Header Behavior

The center panel header (`content-header`) displays details about the currently selected chat conversation or task, rather than generic mode labels.

**Chats Mode**: When a chat is selected in the left sidebar, the header shows:
- **Title**: The chat's title (e.g., "Explain replenishment variance")
- **Subtitle**: The chat's meta information (e.g., "Yesterday", "2 days ago")
- **Badge**: "Active" status indicator

**Tasks Mode**: When a task is selected in the left sidebar, the header shows:
- **Title**: The task's title (e.g., "Review non-replenishable claims (7 days)")
- **Subtitle**: The task's full meta information (e.g., "Queued • High priority")
- **Badge**: The task status extracted from the meta (e.g., "Queued")

The header updates dynamically when:
- The user switches between Chats and Tasks modes
- The user selects a different chat or task in the left sidebar
- A new chat or task is created

If no chat or task is selected (edge case), the header falls back to displaying generic mode-specific text.

---

## How AI Coding Agents Should Contribute

Agents working in this repository are expected to:
- **Reference `product_notes.md` for product requirements** before implementing features
- **Reference `stylesheet.md` for design patterns** before creating UI elements
- Propose improvements thoughtfully
- Ask clarifying questions before major shifts
- Keep changes reversible
- Favor incremental refinement over sweeping rewrites
- **Update `product_notes.md` when UX or product requirements change**
- **Update `stylesheet.md` when design patterns or tokens change**

When uncertain:
- Prefer making the UI *more understandable*
- Prefer reducing friction
- Prefer exposing intent clearly to users

---

## Evolution Over Time

This document is expected to change.

As the product matures, this document may:
- Add new sections
- Remove outdated assumptions
- Shift terminology
- Refine the mental model

AI agents should treat updates to this file as **authoritative context going forward**.

---

## Guiding Question

When making any change, ask:

> "Does this make it easier for a PharmaForce user to understand what Kareem is doing and how to work with it?"

If the answer is yes, the change is likely aligned.
