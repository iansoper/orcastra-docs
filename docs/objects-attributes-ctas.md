---
title: Objects, Attributes, CTAs, Relationships & Questions
sidebar_position: 20
---

ORCA stands for **Objects, Relationships, CTAs, and Attributes** — the four building blocks of a well-structured UX design. Work through each in order to build a complete picture of your system.

---

## Objects

An **Object** is a core *noun* in your system — something a user directly interacts with, creates, manages, or cares about. Think of objects as the "things" your product revolves around.

**Examples:** Article, User, Order, Project, Comment, Invoice

### How to define a good Object

- It has its own data (attributes) and actions (CTAs).
- It can exist on its own — not just as a property of something else.
- Users have a meaningful relationship with it (they view it, edit it, own it, share it).

### Object Subtypes

Sometimes an object has a special structural role in your system:

| Subtype | Meaning |
|---|---|
| **Local** | Only exists in the context of one host object (e.g. a Line Item inside an Order). |
| **Junction** | Resolves a many-to-many relationship between two other objects (e.g. an Enrollment connecting a Student and a Course). |
| **Extension** | A specialised variant that extends a base object (e.g. a Premium Article extending Article). |
| **Tree** | A node in a parent-child hierarchy (e.g. a Category that can contain sub-categories). |

---

## Attributes

**Attributes** are the data fields that describe an object. They answer the question: *What do we know about this thing?*

There are two kinds:

### Core Content

Core Content includes the **essential, identity-defining** fields of an object. These are the attributes that make one instance of the object different from another. If you were showing a compact list of objects, these are the fields you'd include.

**Examples for an Article:** Title, Author, Published Date, Status

### Metadata Attributes

Metadata attributes provide **contextual, supporting detail** — important for the full picture but not always shown in every view.

**Examples for an Article:** Word Count, Tags, Last Edited By, SEO Description

---

## CTAs (Call-to-Action)

A **CTA** is any **action** a user can perform on an object. They represent the verbs in your system.

**Examples for an Article:** Publish, Archive, Edit, Share, Add Comment

### Host Object

Each CTA belongs to a **host object** — the object it directly acts upon. A CTA without a host is "unassigned" and should eventually be connected to an object.

### CTA Views

The CTAs section includes three complementary views:

- **CTA List** — manage CTAs by host object and move unassigned CTAs into objects.
- **Roles** — maintain the shared user-role list used for permission planning.
- **CTA Matrix** — map CTAs against user roles to show *who can do what*.

Use the Roles and Matrix views together to expose permission gaps and design decisions early.

---

## Relationships

A **Relationship** describes how two objects are connected. Defining relationships clarifies the structure of your content model and helps identify edge cases early.

**Examples:**
- An Order **has many** Line Items
- A User **belongs to** many Teams
- An Article **can have** one Featured Image

### Cardinality

| Value | Meaning |
|---|---|
| **1** | Exactly one |
| **0 or 1** | Zero or one (optional) |
| **1 to many** | One to many (at least one required) |
| **0 to many** | Zero to many (optional list) |

### System Model

The **System Model** is a visual map of all your objects and their relationships. Use it to spot missing connections and validate that your model is coherent.

### Object Matrix

The **Object Matrix** shows nested-object relationships in a grid, making it easy to review how objects reference each other across the whole system.

---

## Questions

During design, you will inevitably encounter **unknowns** — data requirements you're unsure about, business rules that need clarification, or edge cases that haven't been decided yet.

Use **Questions** to capture these directly on the object, attribute, CTA, or relationship they relate to. Each question has a **status**:

- **Open** — still needs an answer.
- **Resolved** — answered and documented.

Any question can also be **flagged** independently of its status, to mark it as urgent or needing immediate attention.

Keeping questions attached to the thing they relate to (rather than a separate doc) means context is never lost as the project evolves.

The **Questions view** collects all open and resolved questions across your project in one place, grouped by object. You can add a question to any object directly from its group card without opening the properties panel. Flagged questions are surfaced prominently on the **Dashboard**.

See [Questions](./questions), [Dashboard](./dashboard), and [Global Filters](./filters) for the full workflow.
