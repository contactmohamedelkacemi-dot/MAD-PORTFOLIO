import { useEffect, useRef } from 'react';

// The artifact's behaviour engine, split into src/lib modules, is loaded
// after React has rendered the one-page lobby (modules bind to the rendered
// DOM by id, exactly as the original script did). Import order mirrors the
// original script order so behaviour is preserved.
const ENGINE_MODULES = [
  () => import('../lib/core.js'),
  () => import('../lib/troll.js'),
  () => import('../lib/terminal.js'),
  () => import('../lib/audio.js'),
  () => import('../lib/gate.js'),
  () => import('../lib/weather.js'),
  () => import('../lib/status.js'),
  () => import('../lib/shadow.js'),
  () => import('../lib/dailyBuff.js'),
  () => import('../lib/sessionLog.js'),
  () => import('../lib/arcade.js'),
  () => import('../lib/phoneGames.js'),
  () => import('../lib/games/stormProtocol.js'),
  () => import('../lib/games/debugRush.js'),
  () => import('../lib/games/codeBreaker.js'),
  () => import('../lib/games/lightningReflex.js'),
  () => import('../lib/games/shardSnake.js'),
  () => import('../lib/keyboard.js'),
  () => import('../lib/hackside.js'),
  () => import('../lib/traffic.js'),
  () => import('../lib/dark-games/passwordCracker.js'),
  () => import('../lib/dark-games/phishingOrReal.js'),
  () => import('../lib/dark-games/firewallDefender.js'),
  () => import('../lib/dark-games/terminalIntrusion.js'),
];

export default function useLobbyEngine() {
  const startedRef = useRef(false);
  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    // HACKSIDE must respond even if a later engine module is slow/fails:
    // bind a delegated fallback immediately (direct handler in hackside.js
    // also fires; open/close are guarded, so double-fire is harmless).
    document.addEventListener('click', async (e) => {
      const open = e.target.closest && e.target.closest('#openDarksideBtn');
      const close = e.target.closest && e.target.closest('#closeDarksideBtn');
      if (!open && !close) return;
      const hackside = await import('../lib/hackside.js');
      if (open) hackside.openDarkside(); else hackside.closeDarkside();
    });
    (async () => {
      let core;
      for (const load of ENGINE_MODULES) {
        const mod = await load();
        if (!core) core = mod;
      }
      const status = await import('../lib/status.js');
      const hackside = await import('../lib/hackside.js');
      const terminal = await import('../lib/dark-games/terminalIntrusion.js');
      // Initialise from the saved state (same final steps as the artifact).
      core.renderProgress();
      core.renderAchievements();
      core.renderGameTabs();
      status.setStatus(core.save.status, false);
      terminal.tmHud();
      hackside.darkRenderBests();
    })();
  }, []);
}
