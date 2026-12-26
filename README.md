# RailETA — Dynamic Train ETA

A clean, responsive **Indian Railways train tracking UI** built with **React**, **TypeScript**, **Vite**, and custom CSS.

**Live Demo:** [techtrack-prototype.vercel.app](https://techtrack-prototype.vercel.app)

> **Note:** Train schedules, delays, and route timelines currently use structured mock data in `src/data/mockTrains.ts` — no live backend or railway API is connected yet.

---

## Features

- **Train Search** — Filter trains by station code, name, or train number and select an active train.
- **Live Status Board** — Tabular departure board showing status (`on-time`, `delayed`, `boarding`); click any row to inspect its route.
- **Route Timeline** — Station-by-station progression and schedule timeline for the selected train.
- **Insights** — Summary metrics and visual stats derived from the tracked train dataset.
- **Live Clock & Zero Bloat** — Lightweight 4-tab layout managed with plain React state (no Redux, router, or UI framework overhead).

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite
- **Styling:** Plain CSS with custom design tokens (`src/index.css`)

---

## Getting Started

```bash
git clone https://github.com/Pushkar07-cloud/raileta.git
cd raileta
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```text
src/
├── main.tsx                     # App entry point
├── App.tsx                      # Tab state & selected train
├── types.ts                     # Shared TabId type
├── index.css                    # Design tokens & base styles
├── data/
│   └── mockTrains.ts            # Mock trains, route timelines & lookup helpers
└── components/
    ├── Navbar.tsx / .css        # Navigation tabs + live clock
    ├── TrainSearch.tsx / .css   # Station / train number search
    ├── TrainStatus.tsx / .css   # Departure / status board
    ├── RouteTimeline.tsx / .css # Selected train route view
    ├── Insights.tsx / .css      # Derived stats view
    └── Footer.tsx / .css        # Brand & tab shortcuts
```

---

## Roadmap

- Connect `src/data/mockTrains.ts` interfaces to a live Indian Railways running-status API without changing component markup.
- Add client-side URL syncing for shareable train status links.
