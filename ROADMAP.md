# MAD://LOBBY — Roadmap

## Current state

- Exact artifact converted to React + Vite JSX: one page assembled from
  component files (`src/App.jsx`), behaviour split into `src/lib/` modules,
  content in `src/data/`, assets in `public/assets/`.
- Phone games: all 9 games phone-first at 360–390px with touch controls
  (drag, tap, swipe, D-pad, command chips), sticky thumb controls, no
  scroll-while-playing, pause on tab hidden.
- Storm Protocol input fix: direct 1:1 pointer tracking (no trailing),
  pre-rendered background, no shadowBlur, DPR cap 1.5, competing effects
  paused while playing.

## Next steps (only if Mad asks)

- Deploy `dist/` and link from Discord.
- Convert engine modules to idiomatic React state/hooks game by game.
- New games, quests, achievements, or Hackside scenarios.
- PWA/offline install support.
