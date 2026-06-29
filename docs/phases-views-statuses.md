---
title: Phases, View Types & Statuses
sidebar_position: 30
---

## Phases

**Phases** let you organize your design work into **delivery milestones** — typically mapping to development sprints, product releases, or project stages.

By default, a project starts with four phases:

- **Phase 1** — MVP, critical to launch
- **Phase 2** — ASAP post-launch
- **Out of Scope** — nice to have, but not currently planned
- **Needs Validation** — concept needs more research

You can rename, add, or remove phases under **Project Settings** to match your team's own delivery language (e.g. "Alpha", "Beta", "GA", or "Sprint 1", "Sprint 2").

### Assigning phases

Every object, attribute, and CTA can be assigned a **phase priority** — the earliest phase in which it needs to be designed and built. This makes it easy to filter or sort your work by delivery milestone and have informed conversations with engineering about what's needed when.

---

## View Types

A **View Type** describes the way an object is *visually represented* in the user interface. Defining view types for an object answers the question: *In what contexts does a user encounter this thing, and how much information do they see?*

The default view types are:

| View Type | Description |
|---|---|
| **Mini Card** | A compact card with a small set of key details. Common in dense lists or sidebars. |
| **Card** | A standard card with the most important attributes visible at a glance. |
| **Table Row** | A single row in a table or spreadsheet-style view. |
| **Side Panel** | A detailed view that slides in alongside the current page, showing more context without a full navigation change. |
| **Details** | A full-page or modal deep-dive into a single object instance, exposing all attributes and actions. |

You can customize the list of view types in **Project Settings** to match the actual UI patterns used in your product (e.g. add a "Chip" type for inline tags and badges).

### Why this matters

Defining view types early helps you think through which attributes and CTAs are needed in each context. An object shown as a **Mini Card** only needs a few key fields; shown as a **Details** page, it needs every attribute. This informs prioritisation and prevents over- or under-designing individual views.

---

## Statuses

**Statuses** represent the **lifecycle states** an individual instance of an object can move through.

**Examples for an Article:** Draft → In Review → Published → Archived

**Examples for an Order:** Pending → Processing → Shipped → Delivered → Cancelled

### Why statuses matter in design

Statuses affect:

- **Which attributes are visible or editable** — a Published Article might hide the draft notes field.
- **Which CTAs are available** — you can only *Publish* a Draft, not a Published article.
- **Which user roles can take action** — editors may be able to move to In Review; only admins can Publish.

Mapping statuses early surfaces rules and edge cases that need to be designed — before they become surprises in development.

### Defining statuses

Each object can have its own list of statuses defined in the **Object Properties** panel. Use clear, past-tense or noun-form labels that match the language your team (and users) already use.
