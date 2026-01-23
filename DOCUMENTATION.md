# 📘 SisuLearn Technical Documentation

This document provides a comprehensive overview of the technical architecture, data models, and core components of the SisuLearn application.

## 🏗️ Architecture Overview

SisuLearn is a full-stack web application built with the **T3 Stack** philosophy in mind, utilizing modern web technologies for performance and scalability.

- **Frontend:** Next.js 15 (App Router) with React Server Components.
- **Backend/Database:** Supabase (PostgreSQL) for data persistence and authentication.
- **Styling:** Tailwind CSS for utility-first styling, combined with Framer Motion for animations.
- **State Management:** React Hooks (`useState`, `useEffect`) for local component state.

## 📂 Directory Structure

```
src/
├── app/                 # Next.js App Router pages and layouts
│   ├── auth/            # Authentication routes (login, callback)
│   ├── dashboard/       # User dashboard (protected)
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Landing page
├── components/          # Reusable UI components
│   ├── lesson/          # Lesson-specific components (Runner, Drills)
│   └── ui/              # Generic UI elements (buttons, cards)
├── lib/                 # Core business logic and data
│   ├── data/            # Static lesson data (JSON)
│   └── srs.ts           # Spaced Repetition System logic
├── utils/               # Utility functions
│   └── supabase/        # Supabase client/server initialization
└── proxy.ts             # Next.js Proxy (Middleware) for auth protection
```

## 💾 Data Models

### Database Schema (Supabase)

1.  **`profiles`**
    - `id` (UUID): Primary Key, links to `auth.users`.
    - `streak_count` (int): Current daily streak.
    - `minutes_spent` (int): Total study time.

2.  **`nodes`**
    - `id` (UUID): Unique identifier for a learning node.
    - `title` (text): Display title (e.g., "Vowel Harmony").
    - `content` (jsonb): Reference to lesson content or embedded data.

3.  **`srs_items`**
    - `id` (UUID): Unique identifier.
    - `user_id` (UUID): Owner of the item.
    - `front` (text): Question/Prompt.
    - `back` (text): Answer.
    - `interval` (int): Days until next review.
    - `ease_factor` (float): SM-2 multiplier.
    - `next_review` (timestamptz): Scheduled review date.

### Lesson Data Structure (JSON)

Lessons are structured as JSON files to allow for flexibility and easy content updates.

```json
{
  "id": "lesson-1",
  "title": "Lesson Title",
  "theory": "Markdown content...",
  "examples": [
    { "original": "...", "transformed": "...", "explanation": "..." }
  ],
  "drills": [
    {
      "id": "drill-1",
      "type": "multiple-choice",
      "question": "...",
      "options": ["A", "B"],
      "correctAnswer": "A",
      "explanation": "..."
    }
  ]
}
```

## 🧩 Key Components

### `LessonRunner`
The heart of the learning experience. It manages the state machine for a lesson session:
1.  **Intro:** Displays the `TheoryScreen` with markdown content.
2.  **Drill:** Activates the `DrillEngine` for interactive practice.
3.  **Outro:** Shows the `SuccessScreen` with score and XP summary.

### `DrillEngine` & `DrillCard`
- **DrillEngine:** Orchestrates the flow of questions, tracking the current index and user score.
- **DrillCard:** Renders a specific question. Currently supports "multiple-choice" with immediate visual feedback (Green for correct, Red for incorrect).

## 🧠 Spaced Repetition System (SRS)

We use a modified **SM-2 Algorithm** to schedule reviews.
- **Logic:** Located in `src/lib/srs.ts`.
- **Flow:**
    - Correct answer -> Interval increases (multiplied by `ease_factor`).
    - Incorrect answer -> Interval resets to 1 day.
    - `ease_factor` adjusts based on performance.

## 🎨 Design System

**"Nordic Forest" Palette:**
- **Primary:** `#1B4332` (Pine Green) - Used for headers, primary buttons, and active states.
- **Secondary:** `#B7E4C7` (Sage Green) - Used for success states, accents, and hover effects.
- **Accent:** `#D9480F` (Burnt Orange) - Used for alerts, highlights, and XP badges.
- **Background:** `#F8F9FA` (Soft White) - Provides a clean, distraction-free reading surface.

## 🔐 Authentication

Authentication is handled via **Supabase Auth**.
- **Middleware (`src/proxy.ts`):** Intercepts requests to protected routes (like `/dashboard`) and refreshes the session.
- **Client:** `createClient` utility in `src/utils/supabase/client.ts` allows components to access the current user.
