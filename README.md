# FitLog — Workout Library & Daily Planner

#live: https://fit-log-lac-six.vercel.app/

A dark, no-nonsense gym companion built with Next.js App Router. Browse a curated library of strength exercises, lock up to five lifts into your daily workout plan, save workouts for later, and track your session metrics in real time.

## Technologies Used

- **Next.js (App Router)** — Routing, Server Components, and dynamic detail pages
- **React & Context API** — Global state management for Today's Plan and Saved workouts
- **TypeScript** — Type safety across components and API data
- **Tailwind CSS & DaisyUI** — Responsive dark-mode UI styling
- **Lucide React** — Icons across navigation, cards, and action buttons
- **React Hot Toast** — Instant toast notifications for user actions

## Key Features

1. **Interactive Workout Library** — Browse 12 strength exercises in a responsive grid displaying muscle group tags, equipment, duration, calories burned, and ratings.
2. **Detailed Exercise Breakdown** — Dedicated workout detail pages featuring key specs (sets, reps, difficulty, equipment) and step-by-step instructions.
3. **Daily Plan & Saved Lists** — Add up to 5 lifts to Today's Plan or bookmark exercises for later, with live navbar badge counters and duplicate protection.
4. **Live Metrics & Sorting** — Real-time calculation of total exercises, minutes, and calories on the My Plan page, plus sorting by duration, calories, or rating.
5. **Completion Tracking & Notifications** — Mark planned lifts as done, remove exercises, and receive immediate toast feedback, backed by a custom 404 page and loading states.