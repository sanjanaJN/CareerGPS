# CareerGPS

> *"Not another roadmap generator. A career navigator that keeps recalculating your route."*

## Project Overview & Problem Solved

Students don't fail because they lack resources. They fail because they lack direction. CareerGPS assesses a student's real skill level, finds the gap to their target role, builds a roadmap that fits their weekly hours, and re-plans it as they progress.

CareerGPS replaces static, one-size-fits-all checklists with a 9-step GPS navigation loop built for Indian tech students: set your origin, lock a realistic destination, calibrate your actual skill baseline with a quick quiz, visualize your gap on a radar chart, follow a week-by-week metro-map route, build resume-ready projects, track weekly check-ins, **recalculate your remaining weeks when life happens**, and practice mock interviews weighted toward your weak areas.

## Key Features

1. **Origin Onboarding + Demo Profile**: Captures degree, year, interests, current skills (chips + custom add), career goal (or "Not sure"), weekly hours slider, and target timeline slider—plus a one-click **Load demo student** button.
2. **AI Career Explorer + Side-by-Side Comparison**: Recommends top 3 roles with match %, reasoning, India salary ranges (`LPA`), demand level, difficulty, and time-to-ready, plus a **Compare two careers** matrix.
3. **Calibrated Skill Assessment**: Combines 1–5 self-ratings with an AI-generated 5-question MCQ diagnostic quiz on the 3 highest-priority skills, automatically adjusting inflated or understated ratings.
4. **Skill Gap Analysis + "What If" Simulator**: Classifies every skill as `HAVE`, `PARTIAL`, or `MISSING`, renders an SVG radar chart (Student vs. Target Role), computes a Role Readiness Score, and lets students simulate how learning specific skills boosts readiness.
5. **Metro-Map Personalised Roadmap + PDF Export**: Generates a week-by-week plan sized to the student's weekly hours, rendered as a vertical metro line with stations, milestones, free resources, a **"YOU ARE HERE"** pin, and print-ready PDF export.
6. **Portfolio Project Recommendations**: 4 role-aligned projects from Beginner to Advanced with tech stacks, core features, and copyable resume bullets.
7. **Live Progress Dashboard**: Checkable weekly tasks, per-week and overall progress bars, study streak counter, live readiness score updates, and a weekly check-in log.
8. **Adaptive Re-Plan ("Recalculate Route")**: Sends completed tasks, missed tasks, and the student's weekly check-in note to Gemini to rebuild only the remaining weeks, highlighting **Added / Removed / Moved** items in a **What changed** diff panel.
9. **Targeted Interview Prep & Mock Mode**: Generates interview questions weighted toward weak skills and evaluates typed mock answers with a `/10` score, strengths, improvements, and an improved sample answer.
10. **Zero-Crash Offline Fallback**: If `GEMINI_API_KEY` is missing or the API call fails, the backend validates and falls back cleanly to built-in role templates (`AI/ML Engineer`, `Full Stack Developer`, `Data Scientist`) and displays an `Offline sample` badge.

## Tech Stack Used

- **Frontend**: React 18, Vite, custom warm editorial / neo-brutalist CSS (`Fraunces` + `DM Sans`), pure SVG Radar Chart
- **Backend**: Node.js, Express, `cors`, `dotenv`
- **AI**: Google Gemini API (`@google/generative-ai`, `gemini-2.0-flash`) with strict JSON prompting, fence-stripping, schema validation, 1x automatic retry, and deterministic offline fallbacks
- **Storage**: Browser `localStorage` (`careergps_state_v1`) — zero database setup required
- **Dev Runner**: Root `concurrently` setup running Express (`/server`) and Vite (`/client`) together

## How to Run the Project

### 1. Prerequisites
- Node.js v18+ (tested on Node v24.19.0) and npm

### 2. Configure Environment Variables
Copy `.env.example` to `.env` in the project root and add your Google Gemini API key:

```bash
cp .env.example .env
```

Edit `.env`:
```env
GEMINI_API_KEY=your_actual_gemini_api_key
PORT=3001
```
*(Note: CareerGPS still runs end-to-end without a key using its built-in offline sample mode.)*

### 3. Install All Dependencies (Single Command)
From the root `CareerGPS` folder:

```bash
npm run install:all
```

### 4. Start Client & Server Together
```bash
npm run dev
```

- Frontend (Vite): `http://localhost:5173`
- Backend (Express): `http://localhost:3001` (proxied automatically via `/api`)

## AI Tools Used & Their Contribution

- **Google Gemini API (`gemini-2.0-flash`)** on the Node/Express server powers all dynamic intelligence:
  - Top-3 career path matching with Indian market salary & demand context
  - 5-question skill-calibration diagnostic quizzes
  - Skill gap classification & readiness scoring
  - Hour-constrained weekly roadmaps with free learning resources
  - Adaptive route recalculation & structured diffing (`added` / `removed` / `moved`)
  - Portfolio project ideas & resume bullets
  - Weak-skill-weighted interview questions and `/10` mock interview answer evaluation
- **AI Coding Assistant**: Used during hackathon development for scaffolding the full-stack architecture, schema validators, offline fallback templates, and responsive neo-brutalist UI components.

## Demo Video

- [Watch CareerGPS Demo on Google Drive](https://drive.google.com/file/d/1sexVFeKoIaUaLVaDZnIrY3ZNqzaHnIa1/view?usp=sharing)

## Live Demo

Runs locally — see **How to Run the Project** section above. Clone the repo, run `npm run install:all` and `npm run dev`, then open `http://localhost:5173`.

## Screenshots

**Step 1 — Set Your Origin (Onboarding)**
![Onboarding screen showing student profile form with skill chips and weekly hours slider](screenshots/onboarding.jpg)

**Step 2 — Top 3 Career Destinations (AI Career Explorer)**
![Career Explorer showing AI/ML Engineer at 96% match, Data Scientist at 94%, Full Stack Developer at 68% with India salary ranges](screenshots/career-explorer.jpg)

**Step 4 — Skill Gap Radar Chart & Role Readiness Score**
![Skill Gap Analysis showing radar chart comparing student vs target role, 30% readiness, HAVE/PARTIAL/MISSING classification and "What If" simulator](screenshots/skill-gap.jpg)
