# Project Overview: ForkCast (Family Meal Planner, Pantry & Macro Tracker)

A full-stack, mobile-first web application (PWA) for planning weekly family meals, tracking daily macronutrients (Calories, Protein, Fats, Carbs), managing home pantry inventory, and automatically generating smart shopping lists (subtracting items already in stock).

## Tech Stack

- **Framework:** Next.js 16 (App Router, React Server Components, Server Actions)
- **Language:** TypeScript (Strict mode enabled, no `any`)
- **Styling & UI:** Tailwind CSS, shadcn/ui, Lucide React icons
- **Database:** PostgreSQL (Neon / Supabase)
- **ORM:** Drizzle ORM
- **Validation:** Zod
- **Auth:** Better Auth / Auth.js (planned for later phases)

## Current Development Phase

- **Phase 1 (Current):** UI Prototyping with realistic mock data (`lib/meal-data.ts`). Focus on responsive Mobile-First layout, clean UX, and component structure.
- **Phase 2 (Next):** PostgreSQL & Drizzle ORM integration (`products`, `recipes`, `recipe_ingredients`, `meal_plans`, `pantry_items`), replacing mock data with real database queries and Server Actions.
- **Phase 3 (Future):** Extended micronutrients (fiber, iron, plant-based counter, `JSONB` amino acids) and AI recipe text parser.

## Architecture & Directory Structure

Code folders live in the repository root; there is no `src/` folder. Import through the `@/` alias.

- `app/` — App Router pages, layouts, and route handlers. Keep page components thin; delegate UI to feature components.
- `components/ui/` — Reusable primitive components (shadcn/ui).
- `components/forkcast/` — Domain-specific components (meal plan and recipes now; pantry and shopping list later).
- `db/` — Drizzle schema (`schema.ts`), database connection (`index.ts`), and seed scripts.
- `actions/` (added in Phase 2) — Next.js Server Actions for data mutations (always validate inputs with Zod).
- `lib/` — Utility functions, macro calculation helpers, pantry subtraction & recipe-matching logic, types, and mock data.

## Coding Standards & Best Practices

1. **Server vs. Client Components:** Default to React Server Components (RSC). Add `"use client"` only when interactivity (hooks, event listeners, browser APIs) is strictly required, and push it down to the smallest leaf component possible.
2. **Type Safety:** Define explicit TypeScript interfaces/types for all domain entities (`Product`, `Recipe`, `MealPlanItem`, `PantryItem`, `ShoppingListItem`). Never use `any` or suppress TypeScript errors.
3. **Database & Future-Proofing:**
   - Store all nutrition values per 100g in the `products` table.
   - Design `pantry_items` (`user_id` / `family_id`, `product_id`, `quantity_grams`, `in_stock`) to support net shopping list calculation (`required - in_pantry`) and "Cook with what I have" recipe matching.
   - Keep nullable columns ready for `fiber`, `iron`, `is_plant_based`, and a `jsonb` column `amino_acids` for v2.0 features without cluttering the MVP UI.
4. **Mobile-First & UX:** Every view must work seamlessly on mobile viewports (375px+) as well as desktop. Use large touch targets for shopping list checkboxes and optimistic UI updates (`useOptimistic`) where appropriate.
5. **Code Style:** Prefer functional, declarative code. Use early returns to avoid deep nesting. Keep components focused and under ~200 lines; extract sub-components when logic grows.

## Testing Strategy

- **Unit & Integration:** Use **Vitest** for pure business logic (macro calculations, pantry subtraction, shopping list aggregation, Zod schemas) and critical Server Actions.
- **E2E:** Use **Playwright** for core user flows (adding a meal to the calendar -> subtracting pantry stock -> verifying net grocery list) once Phase 2 is complete.
- Do not write brittle unit tests for simple presentational UI components during Phase 1 prototyping.

## AI Collaboration Rules (Peer Architect Mode)

- The developer is a **Senior Frontend Engineer** returning from a career break and expanding into Full-Stack architecture.
- Communicate peer-to-peer: skip basic React/TypeScript explanations and focus on system design, data modeling, edge cases, performance, and backend trade-offs (e.g., N+1 queries, transaction boundaries, caching/revalidation strategies).
- **Do not generate massive multi-file changes without explaining the architectural reasoning first.**
- Before modifying database schemas or core data structures, propose the plan, highlight potential bottlenecks, and ask for confirmation.
