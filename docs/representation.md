---
title: Representation
sidebar_position: 50
---

**Representation** answers the question: *How is this object shown to users in the interface?*

The same object can appear in many different contexts — sometimes as a tiny badge, sometimes as a full details page. Defining how an object is represented in each context is a core part of UX design, and Orcastra helps you capture that thinking directly on the object.

---

## Object View Types

A **View Type** is a named representation pattern — a specific way an object is displayed in the UI. For each view type you assign to an object, you are saying: *"There is a place in this product where users see this object in this format."*

You assign view types to an object in the **Object Properties** panel.

### Default view types

| View Type | Typical Use |
| --- | --- |
| **Mini Card** | Dense lists, sidebars, search results. A small preview with a few key fields. |
| **Card** | Grid or board views, feeds. Shows the most important attributes at a glance. |
| **Table Row** | Tabular or spreadsheet-style lists. One row per instance, with columns for each attribute. |
| **Side Panel** | Contextual detail without leaving the current page. Used when users need more information before acting. |
| **Details** | Full-page or modal deep-dive. All attributes visible; all CTAs available. |

View types are configurable in **Project Settings** — rename them or add new ones to match the actual patterns in your product.

---

## Why Representation Drives Attribute Prioritization

The view types you assign to an object directly inform which attributes matter most.

A practical exercise:

1. List the view types for an object (e.g. Article: Mini Card, Card, Details).
2. For each view type, ask: *What attributes would appear in this representation?*
3. Any attribute needed in a Phase I view type should itself be Phase I.

This prevents a common design mistake: adding attributes to an object without considering where they actually appear in the UI — and ending up with a bloated data model that no screen ever fully uses.

---

## Representation and Object Subtypes

An object's **subtype** also shapes how it is represented:

- **Local objects** (e.g. Line Item inside an Order) are almost always shown *within* the host object's representation — they rarely appear standalone.
- **Extension objects** (e.g. Premium Article) often share most of their representation with the base object, but with additional fields or different CTAs.
- **Tree objects** (e.g. a Category) typically have a recursive or nested representation pattern — a node that can contain other nodes of the same type.

Thinking about representation alongside subtype helps you spot when a "simple" object is actually structurally complex.

---

## The Object Map and Representation

In the **Object Map**, each canvas object card shows you which attributes and CTAs have been assigned to it. As you add attributes and choose view types, the card gives you a live preview of the object's content model.

Use the Object Map to:

- Ensure every Phase I attribute has been placed on its host object.
- Spot objects that have too many or too few attributes for their intended view types.
- Identify CTAs that belong on an object but haven't been assigned yet.
