# MAD://LOBBY — React JSX project

**v7 (2026-12-06):** phone game view shows ONLY the game — music dock,
storm background, topbar, footer, toasts and all other lobby cards are
hidden while playing (portrait or landscape); opaque full-viewport arena.

**v6 (2026-12-06):** stop panel adds BACK TO GAMES LOBBY (returns to
game access doors; BACK TO LOBBY goes to main lobby top). Rotate prompt
is longer/looping with ROTATE / KEEP PORTRAIT choice; game stays
full-screen portrait or landscape either way.

**v5 (2026-12-06):** native phone-game feel — the arena itself is the full
screen (100vw x 100dvh, no top/bottom web bars or cards), HUD floats as
overlay (score top-left, small combo/speed, stop icon top-right opening
stats + restart + resume + back, 3 hearts bottom-right, dash bottom-left),
game-over appears centred automatically, rotate-your-phone animation on
enter (portrait), approved pixel avatar round again (circular crop, no aura).

The exact MAD://LOBBY artifact, converted to a professional React + Vite
project: every part of the index is its own JSX component file, all assembled
in **one page** (`src/App.jsx`). Same look, same copy, same features, same
behaviour — structured code instead of one giant HTML file.

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

Deploy: upload the `dist/` output to any static host (Netlify, Vercel,
GitHub Pages). Assets in `public/assets/` are copied as-is.

## Folder tree

```
mad-lobby-jsx/
  index.html                 Vite entry (fonts, gate-locked body)
  package.json               react, react-dom, vite, @vitejs/plugin-react
  vite.config.js
  README.md  ROADMAP.md  PROJECT-MAP.md
  public/assets/             storm-background.mp4, background.mp3,
                             evil-laugh.mp3, avatar-dark.webp, horror-skull.webp
  src/
    main.jsx                 React root + CSS imports
    App.jsx                  assembles every component in ONE page
    hooks/useLobbyEngine.js  loads the behaviour engine after render
    components/              one JSX file per part of the page
      games/                 5 arcade game panels
      dark-games/            4 dark game panels
    lib/                     behaviour engine, split by feature
      games/  dark-games/    one engine file per game
    data/                    quests, achievements, messages, log vocab,
                             hackside stats, phishing/firewall/password data
    styles/                  base, layout, games, components, hackside, responsive
```

## How it works

- Components render the exact artifact markup (same ids/classes).
- `src/hooks/useLobbyEngine.js` dynamically imports the `src/lib/` engine
  modules in the original script order after React renders; each module binds
  its handlers and runs its game loop exactly as the artifact did.
- Progress (XP, level, achievements, status, bests, loss counters) is saved
  in `localStorage` under the same key as the artifact (`madlobby_save_v2`),
  with the same cookie fallback.

## Phone games (small screen = proper phone games)

At 360–390px every game is phone-first (`src/styles/responsive.css`):
game area fills the width, compact HUD on top, controls below in thumb reach
(sticky control bar, 56px+ buttons), no horizontal overflow, page does not
scroll while playing (`touch-action: none` on game surfaces,
`overscroll-behavior: none`).

- **Storm Protocol** (`src/components/games/StormProtocol.jsx`,
  engine `src/lib/games/stormProtocol.js`): drag/touch move with **direct
  1:1 pointer tracking** (no velocity cap, no smoothing — the orb is at
  your finger the same frame; coalesced pointer events, cached canvas rect),
  big DASH button. Perf: pre-rendered background, no `shadowBlur`, DPR
  capped at 1.5, capped particles, storm video + weather/aura effects pause
  while playing. Desktop: WASD/arrows + Space dash.
- **Debug Rush** (`DebugRush.jsx`): tap the big bug tiles.
- **Code Breaker** (`CodeBreaker.jsx`): tap the big pads.
- **Lightning Reflex** (`LightningReflex.jsx`): big tap stage.
- **Shard Snake** (`ShardSnake.jsx`): swipe on the arena or the big D-pad.
- **Dark games** (`src/components/dark-games/`): 44px+ tap targets, choices
  stack full-width; **Terminal Intrusion** has tappable command chips on
  phone (typing optional).

Canvas games keep their logical coordinates and scale to the container with
devicePixelRatio (capped 1.5); running games pause when the tab is hidden.

## Edit each part

| Want to change | File |
|---|---|
| Page order / assembly | `src/App.jsx` |
| Gate, top bar, character, socials, stats | `src/components/PressStartGate.jsx`, `TopBar.jsx`, `CharacterCard.jsx`, `SocialSlots.jsx`, `StatsCard.jsx` |
| Quests content | `src/data/quests.js` (rendered by `src/components/Quests.jsx`) |
| Achievements list | `src/data/achievements.js` |
| Mocking / hacked / shadow lines | `src/data/mockingMessages.js` |
| Session log vocabulary | `src/data/sessionLogData.js` |
| Hackside cities / attack types | `src/data/hacksideStats.js` |
| Phishing scenarios | `src/data/phishingData.js` |
| Firewall packets | `src/data/firewallData.js` |
| Password rigs / common passwords | `src/data/passwordData.js` |
| A game's panel markup | `src/components/games/<Game>.jsx` or `src/components/dark-games/<Game>.jsx` |
| A game's logic/difficulty | `src/lib/games/<game>.js` or `src/lib/dark-games/<game>.js` |
| XP / save / achievements engine | `src/lib/core.js` |
| Troll / hacked screen | `src/lib/troll.js` + `src/components/TrollLayer.jsx` |
| Music / sound | `src/lib/audio.js`, files in `public/assets/` |
| Colours / layout / phone rules | `src/styles/*.css` (phone games: `responsive.css`) |
| Avatar / skull / video / music files | `public/assets/` |

## Limitations

- Engine modules bind to rendered DOM by id (faithful port); components must
  keep their ids/classes for behaviour to attach.
- Progress is per-browser (localStorage/cookie), no accounts.
- Hackside traffic is simulated/educational, never live data.
- Fonts load from Google Fonts; offline they fall back to system fonts.

## v2 redesign (2026-12-06, from Mad's draft + anti-AI-look research)

- Pixel-art avatar (`public/assets/avatar-pixel.png`), aura/electric frame removed; 5 portrait taps show the angry alert ("Mad is angry. He did not like that.") and unlock achievement **ana mad wela mad** (Shadow Protocol still engages).
- Same base palette, lower intensity (muted yellow/green/red/cyan/orange in `src/styles/base.css`), less glow.
- Phone games: access doors with best score/wave/losses first (`src/lib/phoneGames.js`), then full-phone-width game (no frame) with level/stats bar, pause menu, back-to-lobby. Desktop unchanged.
- Hackside map: real continent dot grid precomputed with **dotted-map** (MIT, https://github.com/NTag/dotted-map; devDependency only, data in `src/data/worldDots.js`), replacing ellipse blobs. Still simulated/educational.
- Level starts at 1, "HIGHER YOUR LEVEL" start message, XP ~3x faster (arcade score/6 + wave*18; dark games score/4 + wave*15).

## v3 (2026-12-06, Mad feedback)

- Avatar is now true drawn pixel art (64x64 sprite, hard square pixels,
  `image-rendering: pixelated`), not a pixelated photo. No circle/round
  frame: square, no border, shown as-is. 5-tap angry alert + achievement
  "ana mad wela mad" kept, no aura.
- Gaming zone fullscreen: on phone, the in-game bar has a FULL button
  (Fullscreen API on the game card, landscape orientation lock where
  supported with graceful portrait fallback, EXIT returns cleanly;
  HUD/pause/back stay accessible). Dark games card has the same
  FULLSCREEN button on phone.
- Gaming-zone test pass (390px + landscape, 12 checks): fixed game card
  rendering 428px wide on a 390px phone (now exactly 390), truncated
  gamebar stats, and rotating to landscape ejecting the player from the
  game. Fullscreen falls back to a fixed full-screen overlay where the
  Fullscreen API is unavailable (e.g. iPhone Safari).
