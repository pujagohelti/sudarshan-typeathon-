# Sudarshan Typeathon

A ZType-style falling-word typing game built with React, HTML, and CSS.

## Features
- Setup screen with Player Name / Username input, Timer selector (`60s`, `180s`, `300s`), and Difficulty selector (`Easy`, `Medium`, `High`).
- Full-timer gameplay with no early game over: rounds run until the countdown reaches `00:00`.
- Missed-word penalty system: words crossing the bottom boundary are removed with a brief red flash, floating `-5` indicator, `+1` missed word count, and `-5` score penalty.
- Live HUD displaying Player Name, Remaining Timer, Current Score, Words Typed, and Missed Words.
- Final Result screen with Base Score, Words Typed, Missed Words, Penalty Points, Final Net Score, WPM, and Accuracy (%).

## Run Locally
```bash
npm install
npm run dev
```

## Build for Deployment
```bash
npm run build
```
Deploy the generated `dist/` folder to Netlify, Vercel, or GitHub Pages.
