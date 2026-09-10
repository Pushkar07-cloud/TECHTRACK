# RailETA — Dynamic Train ETA

React + TypeScript + Vite + plain CSS. Train data lives in
`src/data/mockTrains.ts`; nothing is connected to a live API yet.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Folder structure

```
src/
  main.tsx                 entry point
  App.tsx                   holds the active tab + selected train, renders one view at a time
  types.ts                  shared TabId type
  index.css                 design tokens (colors, type, spacing) + base styles
  data/
    mockTrains.ts            trains, per-train route timelines, route lookup helper
  components/
    Navbar.tsx / .css         tab navigation (Search / Live status / Route / Insights) + clock
    TrainSearch.tsx / .css     Search tab — filters trains by station or number
    TrainStatus.tsx / .css     Live status tab — departure board, click a row to select a train
    RouteTimeline.tsx / .css   Route tab — timeline for the selected train
    Insights.tsx / .css       Insights tab — editorial stats drawn from the tracked trains
    Footer.tsx  / .css        brand + tab shortcuts
```

## Notes

- No backend, no state management library, no client-side routing — the
  four tabs are plain React state in `App.tsx`.
- Swap the contents of `src/data/mockTrains.ts` for real API data later
  without needing to touch the components' markup.
