---
name: sprint_checklist_manager
description: Audit the current sprint checklist status and systematically execute outstanding tasks for the Vai Taxi Courier PMS and related apps.
---

# Sprint Checklist Manager

Use this skill when the user asks to "continue the sprint", "check where we are", or "complete the checklist". It provides a systematic process to identify what is done and what is next, then execute the next open task.

## Audit Workflow

1. **Locate Artifacts** — Check the `CoreApps_Implementation_Plan.md` and `PMS_Roadmap.md` (in the brain artifacts from prior conversations) to understand the phasing.

2. **Scan the Codebase** — Inspect `pms/src/` to determine what files and features actually exist:
   - `pages/` — which pages are full implementations vs `<ComingSoon />` stubs?
   - `components/` — are all shell components in place?
   - `utils/db.js` — what stores, indexes, and CRUD functions are present?
   - `utils/pricing.js` — are all pricing tiers, statuses, and helpers present?
   - `context/` — are all providers implemented?

3. **Map to Sprint Tasks** — Cross-reference the roadmap phases:

   | Sprint | Topic | Key Deliverables |
   |--------|-------|-----------------|
   | 1–2 | Core Foundation | React PWA, IndexedDB, SyncStatus |
   | 3–4 | Logging & Pricing | New Parcel form, auto-pricing, tracking # gen |
   | 5–6 | Hardware & Receipts | WebUSB ESC/POS thermal print, QR code on receipt |
   | 7–8 | Dispatch, Arrival, Collection | Dispatch page, Arrival confirmation, Collection, RBAC |
   | 9–10 | Cloud Sync & MVP Polish | Backend API, sync layer, revenue reports |

4. **Report Status** — Create a markdown checklist artifact summarizing:
   - ✅ Done items
   - 🚧 In Progress items
   - ⬜ Not started items
   - 🎯 The **single next sprint** to execute

5. **Execute the Next Sprint** — Immediately begin implementing the next outstanding item without waiting for user confirmation, unless it involves external services (APIs, hardware) that require credentials or physical setup.

## Execution Rules

- **Never re-implement completed code.** Read the existing file first before writing anything.
- **Sprint 5–6 (Thermal Printing):** Use the browser's `window.print()` + CSS `@media print` as a PWA-safe fallback when WebUSB is not available. Generate QR codes using the `qrcode` npm library (lightweight, no canvas needed).
- **Sprint 7–8 (Dispatch/Arrival/Collection):** These are new pages added to `App.jsx`'s route tree, replacing `<ComingSoon />` stubs. Use `changeStatus()` from `ParcelContext`.
- **Sprint 9–10 (Cloud Sync):** This requires backend scaffolding. Defer until explicitly requested or until Sprint 7–8 is complete.

## Delivery

After completing a sprint task:
1. Run `npm run dev` in the `pms/` directory to verify no build errors.
2. Open the browser and perform a smoke test of the new feature.
3. Update the sprint status artifact.
