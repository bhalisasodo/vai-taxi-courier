---
name: pdf_implementation_parser
description: Extract technical specifications, architecture patterns, and phasing details from a given PDF document and formulate a comprehensive Implementation Plan.
---

# PDF Implementation Parser

Use this skill when you are asked to generate an implementation plan based on a PDF document (e.g., technical design documents, app specifications).

## Workflow

1. **Read the Target Document**
   - Use the `view_file` tool on the target PDF. 
   - The tool will automatically use OCR to extract text from the document.
   - Read the OCR text carefully to grasp the system's core features, user roles, technical requirements, phase/roll-out schedule, and existing ecosystem context.

2. **Structure the Implementation Plan**
   - Create a clean Markdown document outlining the plan. Use the following structures:
     - **System Overview & Architecture:** Explain the core concept and what the tech stack needs to be.
     - **Priority Features:** Bullet points highlighting MVP features.
     - **Implementation Phasing:** A progressive roadmap (e.g., MVP/Pilot Phase, Expansion Phase, Scale Phase).
     - **Integrations and Ecosystem Flow:** How this system connects to other apps in the suite.

3. **Incorporate Visual Design Diagrams (Crucial)**
   - Use Mermaid syntax within the markdown to visualize data flows, app life cycles, and roadmaps.
   - For ecosystem relationships: Use `flowchart TD` or `flowchart LR`.
   - For temporal rollout planning: Use `gantt` charts.
   - For life cycle processes / handoffs: Use `sequenceDiagram`.

4. **Detailed Roadmap Expansion (If Requested)**
   - Break down high-level phases into specific 1-2 week actionable sprints.
   - Prioritize infrastructure setup, MVP feature sets, and backend cloud sync first.

5. **Deliver the Output**
   - Save the plan as a Markdown artifact using the `write_to_file` tool, ensuring it writes to the proper conversation artifact directory, and point the user to it.
