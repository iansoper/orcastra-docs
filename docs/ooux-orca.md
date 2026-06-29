---
title: OOUX & the ORCA Process
sidebar_position: 10
---

**Object-Oriented UX (OOUX)** is a design methodology created by Sophia Prater that helps teams design from the content out — starting with the *objects* users care about before diving into screens and interactions.

OOUX encourages alignment between design, engineering, product management, and business stakeholders by establishing a shared, structured language for the system being built.

---

## What Is OOUX?

Traditional UX design often starts with screens and user flows. OOUX flips this: it starts with the *nouns* of your product — the things users care about, create, own, and interact with.

By defining objects and their relationships first, you:

- Uncover hidden complexity early, before it shows up in development.
- Align your team around a shared content model.
- Design with a system mindset instead of screen-by-screen.
- Reduce rework caused by missing data requirements or misunderstood relationships.

---

## The ORCA Process

ORCA is the core workflow of OOUX, standing for **Objects → Relationships → CTAs → Attributes** — in that order.

### 1. Objects

Identify the core *nouns* in your system. Objects are the things users directly interact with, create, manage, or care about. Start here because everything else hangs off of your objects.

**Examples:** Article, User, Order, Project, Comment, Invoice

### 2. Relationships

Define how objects are connected to each other. Mapping relationships reveals the structure of your content model and surfaces edge cases early — before they become expensive design or development problems.

**Examples:** An Order *has many* Line Items. A User *belongs to* many Teams.

### 3. CTAs (Calls-to-Action)

Define the *verbs* in your system — the actions users can perform on objects. CTAs make the system actionable and help you think about permissions, workflows, and states.

**Examples:** Publish Article, Archive Order, Add Comment

### 4. Attributes

Define the data fields that describe each object. Distinguishing between *core* attributes (identity-defining) and *metadata* attributes (supporting detail) helps prioritize what to show and when.

**Examples:** Title, Author, Status (core) vs. Word Count, Tags, SEO Description (metadata)

---

## Learn More About OOUX

The best place to learn OOUX is directly from its creator, Sophia Prater, and her team at OOUX.com:

- **[ooux.com](https://ooux.com)** — the official OOUX resource hub with articles, tools, and templates.
- **[OOUX Strategy Courses](https://ooux.com/courses)** — in-depth online courses on applying OOUX and the ORCA process to real products.
- **[OOUX Blog](https://ooux.com/blog)** — articles on OOUX concepts, case studies, and practical techniques.

### Additional Resources

- **[Sophia Prater on LinkedIn](https://www.linkedin.com/in/sophiaprater/)** — updates, insights, and community discussion from the creator of OOUX.
- **[OOUX Practitioner Certification](https://ooux.com/certification)** — earn a credential demonstrating OOUX expertise.
- **[UX Booth: Object-Oriented UX](https://www.uxbooth.com/articles/object-oriented-ux/)** — introductory article on the OOUX approach.

---

## Orcastra and ORCA

Orcastra is built around the ORCA workflow. Each section of the app corresponds to a stage in the process:

| Section | ORCA Stage |
|---|---|
| **Objects** | Define and manage your object palette |
| **Relationships** | Map object connections in the System Model and Object Matrix |
| **CTAs** | Assign actions to objects and map them against user roles |
| **Attributes** | Define core and metadata fields for each object |

Work through the tabs in order to build a complete, well-structured content model for your product.
