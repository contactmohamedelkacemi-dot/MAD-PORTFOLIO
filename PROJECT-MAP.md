# MAD://LOBBY — Project Map

One page assembled in `src/App.jsx`. Every part of the original index is its
own component file; behaviour lives in matching `src/lib/` modules.

## Components (`src/components/`)

| File | What it is |
|---|---|
| `StormBackground.jsx` | Storm video + shade/grain, weather canvas, flash, music element |
| `TerminalMessages.jsx` | Toast container for terminal-style messages |
| `PressStartGate.jsx` | Opaque PRESS START gate |
| `TopBar.jsx` | Brand, server pill, HACKSIDE button (red skull + alert), BACKGROUND control |
| `CharacterCard.jsx` | Circular aura avatar, status selector, XP bar, reset button |
| `SocialSlots.jsx` | Inventory social slots (Instagram @madd__prv) |
| `StatsCard.jsx` | Stats that follow the selected status |
| `Arcade.jsx` | Arcade shell + tabs, assembles the 5 games |
| `games/StormProtocol.jsx` | Storm Protocol panel (HUD, canvas, DASH) |
| `games/DebugRush.jsx` | Debug Rush panel |
| `games/CodeBreaker.jsx` | Code Breaker pads panel |
| `games/LightningReflex.jsx` | Lightning Reflex stage panel |
| `games/ShardSnake.jsx` | Shard Snake panel + D-pad |
| `Achievements.jsx` | Achievements button card + modal |
| `DailyBuff.jsx` | Daily modifier card |
| `Quests.jsx` | Quest log (renders `src/data/quests.js`) |
| `SessionLog.jsx` | Coding session log card |
| `Hackside.jsx` | DARKSIDE view: simulated traffic map/feed + dark game tabs |
| `dark-games/PasswordCracker.jsx` | Password Cracker panel |
| `dark-games/PhishingOrReal.jsx` | Phishing or Real panel |
| `dark-games/FirewallDefender.jsx` | Firewall Defender panel |
| `dark-games/TerminalIntrusion.jsx` | Terminal Intrusion panel + phone command chips |
| `Footer.jsx` | Page footer |
| `MusicDock.jsx` | Round music play/pause button |
| `ResetModal.jsx` | Reset-progress confirmation |
| `ShadowProtocol.jsx` | Centre-screen Shadow Protocol warning |
| `TrollLayer.jsx` | Fake hacked screen (skull, code columns) |

## Engine (`src/lib/`)

| File | What it does |
|---|---|
| `dom.js` | `$`, `fmt`, reduced-motion, started flag |
| `core.js` | Persistence, XP/level, achievements, run awards, reset |
| `terminal.js` | Terminal-style toasts |
| `troll.js` | Mocking lines, evil laugh, fake hacked screen + alarm |
| `audio.js` | Music + WebAudio blips |
| `gate.js` | PRESS START entry flow |
| `weather.js` | Storm/rain/night overlay + BACKGROUND control |
| `status.js` | Status/stats, quest tabs, inventory clicks |
| `shadow.js` | Shadow Protocol 5-tap secret |
| `dailyBuff.js` | Ping + daily modifier |
| `sessionLog.js` | Combinatorial session log deck + autoplay |
| `arcade.js` | Arcade tab switching |
| `keyboard.js` | Shared keyboard + media fallbacks + pause-on-hidden |
| `aura.js` | Portrait aura canvas FX |
| `canvas.js` | DPR-capped canvas sizing (max 1.5) |
| `games/stormProtocol.js` | Storm engine: **direct 1:1 pointer tracking** (coalesced events, cached rect, same-frame position), pre-rendered background, no shadowBlur, capped particles, pauses video/weather/aura while playing |
| `games/debugRush.js` | Debug Rush engine (tap tiles) |
| `games/codeBreaker.js` | Code Breaker engine (tap pads) |
| `games/lightningReflex.js` | Lightning Reflex engine (tap stage) |
| `games/shardSnake.js` | Shard Snake engine (swipe + D-pad) |
| `hackside.js` | DARKSIDE switching + dark awards |
| `traffic.js` | Simulated world attack traffic |
| `dark-games/passwordCracker.js` | Password Cracker engine |
| `dark-games/phishingOrReal.js` | Phishing or Real engine |
| `dark-games/firewallDefender.js` | Firewall Defender engine |
| `dark-games/terminalIntrusion.js` | Terminal Intrusion engine + chip taps |

## Data (`src/data/`) and styles (`src/styles/`)

`quests.js`, `achievements.js`, `mockingMessages.js`, `sessionLogData.js`,
`profile.js` (status stats/moods), `dailyBuffs.js`, `hacksideStats.js`,
`phishingData.js`, `firewallData.js`, `passwordData.js`.
Styles: `base.css`, `layout.css`, `games.css`, `components.css`,
`hackside.css`, `responsive.css` (phone layout + phone games).

| `src/lib/phoneGames.js` | Phone access doors + full-width in-game bar/pause menu (<=640px) |
| `src/data/worldDots.js` | Precomputed dotted-map (MIT) continent dot grid for Hackside |
| `public/assets/avatar-pixel.png` | Pixel-art portrait (no aura) |
