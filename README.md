# US100 CFD Command Desk

A desktop-only, single-page "command desk" for Nasdaq 100 CFD (US100 / NAS100 / USTEC) risk and lot sizing — built with React (via CDN, no build step needed), animated USA/Nasdaq-themed UI, and a live-feeling ticker tape.

## Why this is different from the futures (NQ/MNQ) version
CFDs don't have a fixed exchange contract size like futures do. Every broker sets its own **$ per point per 1.00 lot** for Nasdaq 100 CFDs — commonly:
- **$1 per point** (many retail CFD brokers, "standard" account)
- **$0.10 per point** ("mini"/cent-style accounts)
- **$10 per point** (some MT5 default contract sizes)

Because this varies, the calculator lets you pick a common preset or type your **exact contract value** from your broker's contract specifications (MT5: Market Watch → right-click symbol → Specification → look for "Contract size" or "Tick value").

**Lot size formula used:**
```
Lots = (Capital × Risk%) ÷ (Stop Distance in points × $ per point per lot)
```

## Features
- One-page desktop dashboard — Setup / Results / Journal all visible at once, no tabs, no scrolling on a normal desktop screen
- Animated ticker tape, glowing hero number, gradient background, fade-in panels
- Custom or preset $/point value (adapts to any broker's CFD contract size)
- Long/Short toggle, custom or preset risk %
- Multi R:R snapshot table (1:1 → 1:4)
- Fees per round-turn
- Trade journal (win/loss/breakeven tagging, actual P/L entry, export to JSON)
- Live performance stats + animated equity curve
- Daily Risk Guard (max daily loss $ or %, max trades/day) with a live stop-trading banner
- Installable PWA, works offline after first load

## Important: this needs one online load first
This version uses React and Babel loaded from a CDN (unpkg.com) so there's no build step — you can edit `js/app.js` directly and refresh. That means:
1. The **first time** you open the deployed page, your device needs an internet connection so the browser can download React/Babel once.
2. After that first load, the service worker caches those scripts (and everything else), so it keeps working fully offline.

If you'd rather have zero-dependency, guaranteed-offline-from-the-very-first-open behavior (like the gold calculator), say the word and it can be rebuilt in plain vanilla JS instead of React — trade-off is losing some of the more advanced React-driven animations.

## Desktop only, by design
Below 1100px width, the app shows a "Desktop Only" message instead of a squeezed layout — this was built specifically so every panel fits on one screen without scrolling on a normal monitor.

## Deploy to GitHub Pages
Upload this whole folder's contents (keep `css/`, `js/`, `icons/` structure) to your repo — ideally its own subfolder if you're adding it alongside your other calculators — enable Pages, open once online, then use offline as normal.
