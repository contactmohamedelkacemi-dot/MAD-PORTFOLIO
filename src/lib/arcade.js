// Arcade tab switching (pauses whatever was running).
import { GAME_NAMES } from './core.js';
import { addLog } from './sessionLog.js';
import { G, hud, pauseGameToggle } from './games/stormProtocol.js';
import { D, dHud, debugPause } from './games/debugRush.js';
import { B, bHud, breakerPause } from './games/codeBreaker.js';
import { R, rHud, reflexPause } from './games/lightningReflex.js';
import { S, sHud, snakePause } from './games/shardSnake.js';
/* ---------- Arcade tab switching (pauses whatever was running) ---------- */
export let activeGame="storm";
export function setActiveGame(id){
  if(id===activeGame) return;
  if(activeGame==="storm"&&G.running&&!G.paused) pauseGameToggle();
  if(activeGame==="debug") debugPause(true);
  if(activeGame==="breaker") breakerPause(true);
  if(activeGame==="reflex") reflexPause(true);
  if(activeGame==="snake") snakePause(true);
  activeGame=id;
  document.querySelectorAll("[data-game-tab]").forEach(function(b){ b.classList.toggle("active", b.dataset.gameTab===id); });
  document.querySelectorAll("[data-game-panel]").forEach(function(p){ p.classList.toggle("active", p.dataset.gamePanel===id); });
  addLog("GAME","Arcade switched to "+GAME_NAMES[id]+".");
}
document.querySelectorAll("[data-game-tab]").forEach(function(b){
  b.addEventListener("click",function(){ setActiveGame(b.dataset.gameTab); });
});
window.__resetGameBests=function(){
  G.best=0; hud();
  D.best=0; dHud(); B.best=0; bHud(); R.best=0; rHud(); S.best=0; sHud();
};
