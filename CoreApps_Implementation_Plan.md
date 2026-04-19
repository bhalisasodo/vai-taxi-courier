# Vai Taxi Courier Services - Core Operational Apps Implementation Plan

## 1. System Ecosystem Overview

The Core Operational Apps ecosystem consists of nine interconnected applications that share a single central cloud database. Every action taken in one app has downstream effects on at least one other app.

```mermaid
flowchart TD
    CentralDB[("Central Cloud\nPostgreSQL")]

    subgraph "Operational Core (Blue)"
      PMS["Parcel Management System\nPMS"]
      Tracking["Customer Tracking App"]
      DriverApp["Driver / Taxi Operator App"]
    end

    subgraph "Management & Coordination (Green)"
      Dispatch["Dispatch & Route Management"]
      AdminDash["Admin & Reporting Dashboard"]
      SMS["SMS / Notification Gateway"]
    end

    subgraph "Support & Commercial (Purple/Orange)"
      Inventory["Inventory & Storage System"]
      Franchise["Franchise Management System"]
      Business["Business Client Portal"]
    end

    PMS <--> CentralDB
    Tracking <--> CentralDB
    DriverApp <--> CentralDB
    Dispatch <--> CentralDB
    AdminDash <--> CentralDB
    SMS <--> CentralDB
    Inventory <--> CentralDB
    Franchise <--> CentralDB
    Business <--> CentralDB
```

## 2. Parcel Lifecycle App Responsibility

```mermaid
sequenceDiagram
    participant PMS as PMS (Drop-off)
    participant SMS as SMS Gateway
    participant Dispatch as Dispatch App
    participant Driver as Driver App
    participant PMS_Dest as PMS (Destination)
    
    PMS->>PMS: 1. Drop-Off
    PMS->>PMS: 2. Log & Price (Weigh, tracking #)
    PMS->>SMS: 3. Receipt & SMS Confirmation
    Dispatch->>Driver: 4. Dispatch (Assign & manifest)
    Driver->>Driver: 5. In Transit (Confirm pickup)
    PMS_Dest->>SMS: 6. Arrival (Confirm arrival, SMS sent)
    PMS_Dest->>PMS_Dest: 7. Collected (Status finalised)
```

## 3. Implementation Phasing Summary

The ecosystem will be built in three phases aligned with business growth. Phase 1 delivers enough to run the pilot. Phase 2 enables multi-office scale. Phase 3 opens commercial and franchise channels.

```mermaid
gantt
    title Core Apps Implementation Roadmap
    dateFormat  YYYY-MM-DD
    axisFormat  Month %m
    
    section Phase 1 (Pilot)
    PMS (MVP)                   :a1, 2026-04-01, 90d
    Dispatch (Basic)            :a2, 2026-04-01, 90d
    SMS Gateway (Arrival Only)  :a3, 2026-04-01, 90d
    Customer Tracking (Web)     :a4, 2026-04-01, 90d

    section Phase 2 (Scale)
    Driver App                  :b1, after a1, 90d
    Admin Dashboard (Full)      :b2, after a1, 90d
    Inventory System            :b3, after a1, 90d
    SMS Gateway (Full Suite)    :b4, after a1, 90d

    section Phase 3 (Growth)
    Business Client Portal      :c1, after b1, 180d
    Franchise System            :c2, after b1, 180d
    Customer Tracking (Mobile)  :c3, after b1, 180d
```

### Phase 1 — MVP (Months 1–3): Pilot Ready
**Priority: Critical**
- **Parcel Management System (PMS)**: The core operational backbone handling logging, pricing, receipts, dispatch, arrival, and collection at rank offices. Must be offline-capable.
- **Dispatch (Basic)**: Route schedule management.
- **SMS Gateway (arrival only)**: Notify recipients when a parcel is ready for collection.
- **Customer Tracking (Web)**: Allow customers to track parcels via a public-facing web page.

### Phase 2 — Expansion (Months 4–6): Multi-Office Scale
**Priority: High**
- **Driver App**: Mobile app for taxi drivers to digitize the physical manifesto and track handover.
- **Admin Dashboard (Full)**: Comprehensive aggregated executive views for all metrics, statuses, and revenue.
- **Inventory System**: Manage the physical storage of uncollected parcels at rank offices.
- **SMS Gateway (Full Suite)**: Extend notifications to cover logging, dispatch, and collection confirmations.

### Phase 3 — Growth (Months 7–12): Commercialization
**Priority: Commercial**
- **Business Client Portal**: Self-service portal for SMEs to book bulk shipments and download invoices.
- **Franchise System**: Admin control panel for onboarding new rank offices and pushing configuration.
- **Customer Tracking (Mobile App)**: Dedicated native mobile app for customer tracking.

## 4. Development Velocity Notes
- By acting as an AI-native studio, the total development hours can be compressed to 200–300 hours (from an industry standard of 600–900).
- This yields a faster pilot launch and lower costs for the core Phase 1 foundation.
