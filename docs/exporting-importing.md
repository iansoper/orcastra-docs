---
title: Exporting & Importing
sidebar_position: 60
---

Orcastra lets you export your project data in several formats for sharing, archiving, analysis, or use in other tools. You can also re-import a JSON export to restore or duplicate a project.

---

## Export Formats

### JSON — Full Project Export

**File:** `project-name-YYYY-MM-DD.json`

The JSON export is the most complete export format. It captures your entire project state — all objects, attributes, CTAs, relationships, user roles, canvas positions, and project settings — in a structured JSON file.

Use the JSON export to:

- **Back up a project** before making major changes.
- **Duplicate a project** — export it and then re-import it under a new name.
- **Transfer a project** between accounts or environments.
- **Inspect your data** — the JSON file is human-readable and can be opened in any text editor.

> The JSON export is the only format that can be re-imported back into Orcastra.

### Excel Workbook (.xlsx)

**File:** `project-name-YYYY-MM-DD.xlsx`

The Excel export produces a single `.xlsx` workbook with separate worksheets for each data type:

- **Objects** — all objects with their metadata, subtypes, and view types.
- **Core Content** — all Core Content with phase, status, and notes.
- **Metadata Attributes** — all metadata attributes with phase, status, and notes.
- **CTAs** — all CTAs with their host object, phase, status, and notes.
- **Relationships** — all relationships with cardinality and labels.
- **User Roles** — all user roles with notes and phase.

Use the Excel export for stakeholder reviews, documentation, or further analysis in a spreadsheet tool.

### CSV (ZIP of CSVs)

**File:** `project-name-YYYY-MM-DD-csv.zip`

The CSV export produces a `.zip` file containing one `.csv` file per data type (the same sheets as the Excel export). This format is useful when you need to:

- Import data into another tool that accepts CSV.
- Process the data programmatically.
- Share individual data types without a full spreadsheet tool.

### PRD Markdown

**File:** `project-name-YYYY-MM-DD-prd.md`

The PRD export generates a **Product Requirements Document** as an AI-enriched Markdown file. It includes all objects, attributes, CTAs, relationships, and user roles in a structured format with embedded Mermaid diagrams.

Use the PRD export to:

- Hand off a complete product model to an AI coding assistant for scaffolding.
- Share a structured, human-readable spec with engineers and stakeholders.
- Embed in project documentation or a team wiki.

### Mermaid Diagram (.zip)

**File:** `project-name-YYYY-MM-DD-mermaid.zip`

The Mermaid export downloads a ZIP containing three `.mmd` diagram files:

- **`object-map.mmd`** — classDiagram with nested items.
- **`system-model.mmd`** — graph of relationship edges and subtype links.
- **`cta-matrix.mmd`** — graph of role-to-object CTA assignments.

Files are valid [Mermaid](https://mermaid.js.org/) syntax and can be imported directly into FigJam or embedded in markdown-based documentation tools.

### JSON Schema

**File:** `project-name-YYYY-MM-DD.schema.json`

Generates a [JSON Schema](https://json-schema.org/) representation of your object model. Each object becomes a schema definition with properties derived from its attributes. Useful for developers who want a starting point for API or data model validation.

### Zod Schema

**File:** `project-name-YYYY-MM-DD.zod.ts`

Generates a [Zod](https://zod.dev/) schema file (TypeScript) based on your object model. Each object becomes a Zod schema with properties matching your attribute definitions. This is particularly useful for TypeScript projects.

---

## Re-importing a Project from JSON

The JSON export can be imported back into Orcastra to restore or duplicate a project.

**To import a JSON file:**

1. Open the **Project Manager** (the project name dropdown at the top of the sidebar).
2. Click **Import from JSON**.
3. Select your `.json` export file.
4. The project will be imported and added to your project list.

> Only files exported from Orcastra in JSON format can be re-imported. Zod Schema format is not the project data, so it cannot be imported back as a project. Other export formats (Excel, CSV, Mermaid, etc.) cannot be re-imported.

---

## Accessing Exports

All export options are available in the **Project Manager** dropdown at the top of the sidebar, under the **Export** menu.
