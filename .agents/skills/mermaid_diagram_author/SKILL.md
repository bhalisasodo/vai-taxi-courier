---
name: mermaid_diagram_author
description: Author syntax-error-free Mermaid.js diagrams for technical documentation, architectural reviews, and roadmaps.
---

# Mermaid Diagram Author

Use this skill when embedding Mermaid charts in Markdown artifacts or documentation, particularly for visual system graphs and roadmaps.

## Best Practices and Rules

1. **Always Quote Node Labels**
   - Mermaid considers brackets `()`, `[]`, slashes `/`, and even some spaces as special characters. Unquoted labels containing these characters will cause a direct "Parse error on line X".
   - **Incorrect**: `Browser[Browser / PWA\n(Offline UI)]`
   - **Correct**: `Browser["Browser / PWA\n(Offline UI)"]`
   - You MUST wrap custom label text inside double quotes `""` to prevent syntax breakages.

2. **Flowcharts & Architecture (`flowchart TD` or `LR`)**
   - Use `[("Database Name")]` for database cylinder shapes.
   - Use `["Node Name"]` for standard rectangle shapes.
   - Use `subgraph "Category Name"` to visually group related services or architecture domains together.

3. **Roadmaps (`gantt`)**
   - Use Gantt charts to visualize implementation phases visually. Ensure you set a logical `dateFormat` and `axisFormat`.
   - Organize items with `section` and link dependencies appropriately (e.g. `after a1`).

4. **Debugging**
   - If a Mermaid diagram fails to render for the user with an error such as `Failed to render Mermaid diagram: Parse error on line X`, immediately view the raw file and cross-reference line X. 
   - Apply the quoting rules using the `replace_file_content` tool to resolve parsing strictness.
