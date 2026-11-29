<div align="center">

<img src="./assets/logo.svg" alt="Vitalis Health Logo" width="100%" />

<br/><br/>

![Next.js](https://img.shields.io/badge/Next.js-14.2-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-81%25-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Prisma](https://img.shields.io/badge/Prisma-5.22-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind%20CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

**[Launch Live Web App](https://vinayakshingare-ops.github.io/agentic_nayak/)**

</div>

---

## Overview

**Vitalis Health (`agentic_nayak`)** is an AI-powered personalized health, nutrition, and daily wellness companion built with **Next.js 14**, **TypeScript**, **Prisma**, and **Recharts**. It combines personalized biometric calculations (Mifflin-St Jeor TDEE/BMR & BMI gauges) with dynamic 7-day meal planning, habit tracking, grocery lists, and an interactive AI Health Assistant.

### Core Modules & Features

- **Personalized Biometric Engine**: Calculates BMR, TDEE, and BMI targets from user onboarding and profile metrics (`src/app/onboarding`, `src/app/profile`).
- **7-Day Dynamic Meal Planner & Grocery Generator**: Generates structured meal plans with interactive swaps and auto-synced grocery checklists (`src/app/diet`, `src/app/grocery`).
- **Daily Wellness & Habit Tracking**: Tracks hydration, weight trends, steps, sleep, and exercise logs via Recharts visualizations (`src/app/tracking`, `src/app/progress`, `src/app/exercise`).
- **AI Health Assistant**: Conversational guidance view integrated with user goals (`src/app/assistant`).

---

## System Architecture Diagram

```mermaid
flowchart LR
    UI["Next.js App Router UI\n(dashboard · diet · exercise · assistant · tracking)"] --> API["Next.js API Layer\n(src/app/api/*)"]
    UI --> Charts["Data Visualization\n(Recharts + Lucide Icons)"]
    API --> ORM["Prisma Client\n(src/lib/*)"]
    ORM --> DB[("Database Layer\n(User · Habits · Meal Plans)")]
```

## User Journey Sequence Diagram

```mermaid
sequenceDiagram
    participant U as User
    participant App as Vitalis Web App
    participant API as Next.js API + Prisma
    U->>App: Complete Onboarding (Age, Height, Weight, Goal)
    App->>App: Compute Mifflin-St Jeor BMR/TDEE & BMI
    App->>API: Persist Profile & Preferences
    API-->>App: Dashboard Ready
    U->>App: Log Water / Weight / Meals / Exercise
    App->>API: Update Tracking Metrics
    API-->>U: Live Progress Charts & AI Guidance
```

---

## Project Structure

```text
agentic_nayak/
├── assets/
│   └── logo.svg
├── src/
│   ├── app/
│   │   ├── api/            # Backend API endpoints
│   │   ├── assistant/      # AI Health Assistant page
│   │   ├── auth/           # Authentication views
│   │   ├── dashboard/      # Overview metrics dashboard
│   │   ├── diet/           # 7-day meal planner
│   │   ├── exercise/       # Workout & activity views
│   │   ├── grocery/        # Dynamic grocery checklist
│   │   ├── onboarding/     # Biometric setup flow
│   │   ├── profile/        # User profile & targets
│   │   ├── progress/       # Charts & progress trends
│   │   ├── settings/       # App preferences
│   │   └── tracking/       # Daily water/sleep/steps logs
│   ├── components/         # Reusable layout & UI primitives
│   ├── lib/                # Helper utilities & DB access
│   └── types/              # Shared TypeScript definitions
├── public/
├── next.config.mjs
├── package.json
└── README.md
```

---

## Running Locally

```bash
# 1. Clone the repository
git clone https://github.com/vinayakshingare-ops/agentic_nayak.git
cd agentic_nayak

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open http://localhost:3000 in your browser
```

---

## Reference Links

- [Live Deployment (GitHub Pages)](https://vinayakshingare-ops.github.io/agentic_nayak/)
- [Next.js App Router Documentation](https://nextjs.org/docs/app)
- [Prisma ORM Documentation](https://www.prisma.io/docs)
- [Recharts Visualization Library](https://recharts.org/)
- [Mifflin-St Jeor BMR Equation Reference](https://reference.medscape.com/calculator/846/mifflin-st-jeor-equation)

---

## Author

**Vinayak Shingare** — 3rd Year BCA @ MIT ACSC, Alandi, Pune  
[GitHub](https://github.com/vinayakshingare-ops) · [LinkedIn](https://www.linkedin.com/in/vinayak-shingare-25b922339)
