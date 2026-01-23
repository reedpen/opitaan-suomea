# 🌲 Project Specification: SisuLearn
**Version:** 1.0.0  
**Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Supabase (PostgreSQL), Framer Motion.

## 1. Vision & Branding
SisuLearn is a free Finnish language learning tool focused on grammar and spaced repetition.

- **Tone:** Encouraging, nature-inspired, "Sisu" (grit/resilience).
- **Design:** "Nordic Forest" Palette.
    - **Primary:** `#1B4332` (Pine Green)
    - **Secondary:** `#B7E4C7` (Sage Green)
    - **Background:** `#F8F9FA` (Soft Gray/White)
    - **Accent:** `#D9480F` (Burnt Orange for Streaks/Alerts)
- **UI Architecture:** A Duolingo-style vertical "Learning Path" with interactive nodes.

## 2. Technical Architecture

### Database Schema (Supabase/PostgreSQL)
Ensure Row Level Security (RLS) is enabled for all tables.

| Table | Column | Type | Description |
| :--- | :--- | :--- | :--- |
| **profiles** | id | uuid | Primary Key (references auth.users) |
| | streak_count | int | Number of consecutive days active |
| | last_active_at | timestamptz | Last time a lesson was completed |
| | minutes_spent | int | Cumulative study time in minutes |
| **nodes** | id | uuid | Primary Key |
| | order_index | int | Sequence in the learning path |
| | title | text | Lesson name (e.g., "The Partitive Case") |
| | content_md | text | Markdown content for the theory lesson |
| **srs_items** | id | uuid | Primary Key |
| | user_id | uuid | References profiles.id |
| | front | text | Prompt (English/Concept) |
| | back | text | Target (Finnish) |
| | interval | int | Days until next review |
| | ease_factor | float | SM-2 multiplier (default 2.5) |
| | next_review | timestamptz | Scheduled review time |

### Spaced Repetition Logic (SM-2 Modified)
- **Success:** `interval = current_interval * ease_factor`
- **Fail:** `interval = 1` (Reset to next day)

## 3. Core Functional Requirements

### A. Landing Page
- Explains the "Sisu" method.
- Provides a clear "Log In / Sign Up" call to action.

### B. User Dashboard & Learning Path
- Displays the user's current streak and total time spent.
- Renders a vertical list of nodes. Locked nodes are grayscale; the current node is highlighted.

### C. Lesson Flow
1. **Theory View:** Read grammar principle (Markdown).
2. **Practice View:** 5-10 interactive drills (Input/Matching).
3. **Completion:** Update streak, log time, and unlock the next node.

### D. Daily Review System
- A prioritized session for items where `next_review <= now()`.
- Primarily grammar-focused, utilizing vocab for context.

## 4. Initial Agentic Tasks for Antigravity
1. **Initialization:** Scaffold Next.js project with Tailwind CSS and TypeScript.
2. **Themes:** Create a global CSS variables file using the Nordic Forest hex codes.
3. **Database Setup:** Use the Supabase MCP to create the tables defined in Section 2.
4. **Core Logic:** Create a `lib/srs.ts` utility to handle interval calculations.
5. **Components:** Build a reusable `Node.tsx` component for the learning path.