---
title: Prioritization
sidebar_position: 40
---

Every project has more to design than time or resources allow. **Prioritization** is the practice of deciding *what matters most, when* — so that early design and development work focuses on the highest-value pieces of the system.

In Orcastra, you can prioritize **objects**, **attributes**, **CTAs**, and **relationships** independently, giving you fine-grained control over your roadmap.

---

## Prioritizing Objects

An object's **phase** assignment indicates when it needs to be designed and built.

- **Phase 1** objects are central to the core user experience and must be ready first.
- **Phase 2** objects are usually post-launch enhancements.
- **Out of Scope** and **Needs Validation** items are intentionally deferred or still being researched.

A good heuristic: if your product couldn't function without this object, it belongs in Phase 1.

> **Tip:** Add objects to the canvas before prioritizing — seeing which objects are connected to many others will reveal which ones are architectural linchpins.

---

## Prioritizing Attributes

Not every attribute of an object is needed on day one. Use the **Phase Priority** field on each attribute to indicate when it's required.

Ask yourself:

- Is this attribute needed for the *core task* users come to perform?
- Would the product break or be misleading without it in Phase 1?
- Is it needed to populate a Phase 1 view type (e.g. a Card or Table Row)?

### Core vs Metadata in practice

A useful mental model: **Core Content** tends to be Phase I — it defines the object. **Metadata attributes** are often Phase II or III — they add depth, but the object works without them initially.

---

## Prioritizing CTAs

CTAs represent the actions users can take. Not all actions are equally urgent.

Assign a **Phase Priority** to each CTA based on:

- **Frequency** — How often will users need this action? High-frequency actions ship first.
- **Business criticality** — Is this action required to complete a key user journey?
- **Dependency** — Does another Phase 1 feature rely on this CTA existing?

The **CTA Matrix** is especially useful here — it shows CTAs against user roles, making it easy to spot which actions are essential for which users in which phase.

---

## Prioritizing Relationships

Relationships between objects should be prioritized in line with the objects they connect.

- If both objects are Phase 1, the relationship between them is also Phase 1.
- If one object is Phase 2 or deferred, the relationship may not be needed until then either.

Use the **System Model** to review your relationship map. Relationships that connect many objects (high connectivity) are likely foundational and should be validated early.

---

## The Flagging System

Any item — object, attribute, CTA, or relationship — can be **flagged** to mark it as needing attention. Use flags to surface items that are:

- Incomplete or lacking detail
- Contested or under discussion
- Blocked by an unresolved question

Flagged items appear visually highlighted so they stand out during reviews. Clear flags as the underlying issue is resolved.

---

## Working with Questions and Prioritization Together

Unresolved **Questions** are a common source of prioritization uncertainty. If you don't know whether an attribute is needed in Phase I because a business rule hasn't been confirmed, flag it and attach a question.

This creates a clear trail: *"We didn't prioritise this yet because we're waiting for an answer to Question X."* When the question is resolved, you can make a confident prioritization decision.
