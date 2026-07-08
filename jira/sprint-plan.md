# Nom Nom - Sprint Schedule (Sprints 1–12)

A structured 12-sprint release schedule taking Nom Nom from a blank repository to a production-ready food ordering platform.

## Sprint 1: Foundation & Authentication
- **Objective:** Establish the project codebase, database adapters, and Google/credentials authentication.
- **Scope:** EPIC-001, EPIC-002
- **Key Deliverables:** Next.js setup, Shadcn integration, Prisma+Neon connection, and login/register custom routes.

## Sprint 2: Testing Infrastructure
- **Objective:** Configure robust testing suites to support reliable feature additions.
- **Scope:** EPIC-003
- **Key Deliverables:** Vitest unit test integrations, component and server actions testing, integration API tests, and Playwright configurations.

## Sprint 3: Homepage & Application Shell
- **Objective:** Design the customer entry point and main layout elements.
- **Scope:** EPIC-004
- **Key Deliverables:** Main navbar, hero section, categories slider, and footer components.

## Sprint 4: Restaurant Discovery Catalog
- **Objective:** Implement the primary restaurant browsing layout with sorting and filtering options.
- **Scope:** EPIC-005
- **Key Deliverables:** Restaurant cards grid, filters drawer, sorting selectors, and infinite scroll pagination.

## Sprint 5: Restaurant Details & Menu Display
- **Objective:** Build the menu detail page for individual restaurants.
- **Scope:** EPIC-006
- **Key Deliverables:** Restaurant header, categories index navbar, and customizable item cards (Veg/Non-Veg).

## Sprint 6: Global Search Engine
- **Objective:** Allow users to search for dishes and restaurants instantaneously.
- **Scope:** EPIC-007
- **Key Deliverables:** Debounced autocomplete search inputs, recent searches lists, and cuisine query filtering.

## Sprint 7: User Profile & Addresses
- **Objective:** Let users manage their profile details and saved address locations.
- **Scope:** EPIC-008
- **Key Deliverables:** Account update forms, avatar uploads, and saved delivery address books (Home/Work CRUD).

## Sprint 8: Shopping Cart System
- **Objective:** Build a robust, local-storage persistent shopping cart.
- **Scope:** EPIC-009
- **Key Deliverables:** Zustand cart store, cross-restaurant check notifications, and checkout pricing calculations.

## Sprint 9: Checkout & Razorpay Payment Gateway
- **Objective:** Secure the checkout funnel and payment transactions.
- **Scope:** EPIC-010
- **Key Deliverables:** Checkout page, Razorpay client SDK integration, and webhook status listeners.

## Sprint 10: Orders Log & Status Tracking
- **Objective:** Display past purchases and visually track active deliveries.
- **Scope:** EPIC-011
- **Key Deliverables:** Order history screen, re-ordering, and order tracking stepper timelines.

## Sprint 11: Admin Control Panel
- **Objective:** Create tools for system administrators and restaurant partners.
- **Scope:** EPIC-012
- **Key Deliverables:** Admin panel base, restaurant profile manager, and menu items CRUD.

## Sprint 12: DevOps, Docker & Release Pipelines
- **Objective:** Package the application and establish CI/CD workflows for hosting.
- **Scope:** EPIC-013
- **Key Deliverables:** Docker container configurations, GitHub Actions pipelines, and Vercel/Neon deployment.