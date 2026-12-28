# Chemistry Made Easy — Organic Chemistry Naming Coach

> **Stop memorising organic chemistry names. Learn how to build them.**

An interactive, frontend-only organic chemistry learning platform built with React 19, TypeScript, Vite, Tailwind CSS, GSAP + ScrollTrigger, Lenis, and a deterministic IUPAC nomenclature rules engine.

## Features

- **Public Marketing Site (`/`) & Demo Pricing (`/pricing`)**
  - Interactive animated hero molecule (`2-methylbutan-1-ol`)
  - GSAP + ScrollTrigger storytelling (respects `prefers-reduced-motion`)
  - Interactive 4-part Naming Blueprint (`2-methylbutan-1-ol`) synced to atom highlights
  - Editable central pricing config (`src/data/pricing.ts`) with a documented Paystack integration boundary (`src/lib/paystack.ts`) — **no live billing**
- **Student Learning Dashboard (`/learn`)**
  - Local simulated authentication (`DemoAuthModal` + `localStorage`)
  - Streak, XP, mastery level, weekly goal, visual learning path, daily challenge, and recent activity feed
- **11 Structured Lessons (`/learn/lessons` & `/learn/lessons/:slug`)**
  - Full curriculum from Introduction to Polyfunctional Priority Rules with objectives, worked examples, guided activities, knowledge checks, and persistent **Why?** explanations
- **Interactive IUPAC Naming Engine (`/learn/naming-engine`)**
  - Deterministic rules-based engine (`src/features/nomenclature/engine/iupacEngine.ts`)
  - Interactive SVG molecule canvas with atom click inspection, single/double/triple/aromatic bonds, zoom/reset, and reverse-numbering comparison
  - Explicit out-of-scope handling for advanced bridged polycyclic systems (`bicyclo[2.2.1]heptane`)
- **Visual Isomer Explorer (`/learn/isomers`)**
  - All 5 isomer categories: Chain, Position, Functional Group, Geometrical (`cis`/`trans` & `E`/`Z`), and Optical (`R`/`S` enantiomers with wedges & dashes)
- **Practice Drills (`/learn/practice`) & Timed Exam Simulator (`/learn/exams`)**
  - **Original exam-style practice questions** clearly labeled (not reproduced official past papers) aligned to JAMB/UTME, WAEC, NECO, and IJMB syllabuses
  - Countdown timer, mark-for-review flags, topic breakdown, suggested lessons, and local Mistake Notebook
- **Progress, Mastery & Badges (`/learn/progress` & `/learn/profile`)**
  - Persisted locally in `localStorage` behind a modular `LearningRepository` interface (`src/lib/storage.ts`) ready for future backend replacement

## Commands

```bash
npm install
npm run dev       # Start local dev server
npm run test      # Run automated IUPAC & assessment tests
npm run lint      # Run oxlint
npm run build     # Type-check & build for production
```

## Future Backend Integration Points

- **Persistence / Auth:** Swap `localStorageRepository` in `src/lib/storage.ts` for an authenticated API repository.
- **Billing:** Wire `src/lib/paystack.ts` to server-side Paystack initialize + webhook verification endpoints.
- **Verified Past Papers:** Append licensed question sets alongside `QUESTIONS_DATA` in `src/data/questionsData.ts` with `sourceType: 'verified_past_paper'`.
