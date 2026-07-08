# Nom Nom - Product Road Map (Epics)

This roadmap outlines the 15 core architectural Epics planned for the Nom Nom food ordering platform.

## EPIC-001: Project Setup & Architecture
- **Description:** Establish Next.js 16 base boilerplate, directory structures, path mappings, Shadcn UI setup, and connection adapters for Neon PostgreSQL.
- **Estimated Points:** 16 SP

## EPIC-002: Secure Authentication & Authorization
- **Description:** Set up Auth.js (NextAuth v5), Google OAuth login, Credentials login with Bcrypt password hashing, and Edge-safe middleware protection.
- **Estimated Points:** 16 SP

## EPIC-003: Testing Infrastructure & Automation
- **Description:** Set up Vitest, React Testing Library, Playwright E2E suites, integration endpoints testing, and coverage reports.
- **Estimated Points:** 18 SP

## EPIC-004: Homepage & Shell Layout
- **Description:** Design responsive navigation, hero sections, category carousels, restaurant list cards, dark mode toggle, and footer links.
- **Estimated Points:** 10 SP

## EPIC-005: Restaurant Discovery & Listings
- **Description:** Implement database catalog listings, client-side sorting (Rating, Price, ETA), category parameters filtration, and scroll observers.
- **Estimated Points:** 13 SP

## EPIC-006: Restaurant Details & Menu
- **Description:** Create the restaurant landing profiles, dynamic sticky category menus, menu cards with veg/non-veg tags, and add-to-cart buttons.
- **Estimated Points:** 11 SP

## EPIC-007: Global Search & Filtering
- **Description:** Develop real-time client debounced query inputs, combined database autocomplete endpoints, and local search history widgets.
- **Estimated Points:** 8 SP

## EPIC-008: User Profile & Address Management
- **Description:** Construct customer profile edit forms, avatar uploads, and address books (CRUD modals mapping Home/Work coordinates).
- **Estimated Points:** 6 SP

## EPIC-009: Cart Management
- **Description:** Maintain persistent state cart across pages via Zustand, handle restaurant mismatch alerts, and calculate checkout price tallies.
- **Estimated Points:** 11 SP

## EPIC-010: Checkout & Payment Gateway
- **Description:** Design checkout review steps, integrate Razorpay SDK loader, handle secure server-side order transactions, and webhook alerts.
- **Estimated Points:** 15 SP

## EPIC-011: Order History & Tracking
- **Description:** Construct past order history logs, re-order buttons, invoices, and visual order status timeline steppers.
- **Estimated Points:** 8 SP

## EPIC-012: Admin Dashboard
- **Description:** Create administration analytics panels, data tables for restaurant CRUD, and menu managers.
- **Estimated Points:** 15 SP

## EPIC-013: DevOps, Containerization & CI/CD
- **Description:** Dockerize Next.js, configure Docker Compose files, write GitHub Actions validation check triggers, and publish environments.
- **Estimated Points:** 8 SP

## EPIC-014: Performance & Optimization (Backlog)
- **Description:** Configure dynamic image sizing, Incremental Static Regeneration, font optimizations, and caching using Redis.
- **Estimated Points:** 8 SP

## EPIC-015: Advanced / V2 Features (Backlog)
- **Description:** Integrate Google Maps, setup WebSockets live delivery tracking, PWA optimizations, and AI recommendations.
- **Estimated Points:** 13 SP