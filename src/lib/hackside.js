import { $, fmt, started } from './dom.js';
// HACKSIDE / DARKSIDE view switching + dark-game awards.
import { save, persist, gainXp, unlock, DARK_IDS, DARK_NAMES } from './core.js';
import { toast } from './terminal.js';
import { addLog } from './sessionLog.js';
import { G, pauseGameToggle } from './games/stormProtocol.js';
import { debugPause } from './games/debugRush.js';
import { breakerPause } from './games/codeBreaker.js';
import { reflexPause } from './games/lightningReflex.js';
import { snakePause } from './games/shardSnake.js';
import { startWorld, stopWorld } from './traffic.js';
import { pwdHud } from './dark-games/passwordCracker.js';
import { phHud, phStopTimer } from './dark-games/phishingOrReal.js';
import { fwHud, fwStopTimer } from './dark-games/firewallDefender.js';
import { tmHud, tmBoot } from './dark-games/terminalIntrusion.js';
/* ================================================================
   DARKSIDE / HACKSIDE — a separate terminal view: simulated world
   attack traffic + four educational dark games. Everything is
   simulated in-page: no real targets, no real data, no real
   exploit instructions — the point is defensive awareness: try the
   attacker's method safely, learn how you can be hacked, and how
   to stop it. XP flows into the same saved progress as the lobby.
   ================================================================ */
export let darkOpen=false, darkActive="pwd";
export function darkAward(id,score,wave,won){
  var g=save.dark[id]; if(!g) return;
  score=Math.max(0,Math.floor(score)); wave=Math.max(0,Math.floor(wave));
  if(score>g.best) g.best=score;
  if(wave>g.bestWave) g.bestWave=wave;
  if(won) g.wins=(g.wins||0)+1;
  persist(); darkRenderBests();
  var gain=Math.round(score/4)+wave*15; /* faster XP, same direction as arcade */
  if(gain>0){ gainXp(gain,"DARKSIDE — "+DARK_NAMES[id]+" banked +"+fmt(gain)+" XP."); addLog("GAME","DARKSIDE · "+DARK_NAMES[id]+" banked +"+fmt(gain)+" XP (score "+fmt(score)+")."); }
}
export function darkRenderBests(){
  var m={pwd:"pwdBest",phish:"phBest",fw:"fwBest",term:"tmBest"};
  DARK_IDS.forEach(function(id){ var el=$(m[id]); if(el) el.textContent=save.dark[id].best; });
}
window.__resetDarkBests=function(){ darkRenderBests(); pwdHud(); phHud(); fwHud(); tmHud(); };
export function pauseLobbyGames(){
  if(G.running&&!G.paused) pauseGameToggle();
  debugPause(true); breakerPause(true); reflexPause(true); snakePause(true);
}
export function openDarkside(){
  if(!started||darkOpen) return;
  darkOpen=true; pauseLobbyGames();
  document.body.classList.add("darkside-on");
  $("lobbyMain").style.display="none"; $("pageFooter").style.display="none";
  $("darksideView").hidden=false;
  window.scrollTo(0,0);
  unlock("dark_enter","Into the Darkside","Entered HACKSIDE — the simulated darkside terminal.");
  addLog("SYSTEM","DARKSIDE opened. Simulated traffic only — the map invents its attacks for education.");
  toast("DARKSIDE // ACCESS GRANTED","Simulated traffic and four dark games. Nothing here is real — that is the point.","warn","SYSTEM // DARKSIDE");
  darkRenderBests(); startWorld(); tmBoot();
}
export function closeDarkside(){
  if(!darkOpen) return;
  darkOpen=false; stopWorld(); phStopTimer(); fwStopTimer();
  document.body.classList.remove("darkside-on");
  $("darksideView").hidden=true;
  $("lobbyMain").style.display=""; $("pageFooter").style.display="";
  window.scrollTo(0,0);
  addLog("SYSTEM","Back in the lobby. The darkside keeps its simulated watch without you.");
}
$("openDarksideBtn").addEventListener("click",openDarkside);
$("closeDarksideBtn").addEventListener("click",closeDarkside);
export function setDarkGame(id){
  if(id===darkActive) return;
  phStopTimer(); fwStopTimer();
  darkActive=id;
  document.querySelectorAll("[data-dark-tab]").forEach(function(b){ b.classList.toggle("active", b.dataset.darkTab===id); });
  document.querySelectorAll("[data-dark-panel]").forEach(function(p){ p.classList.toggle("active", p.dataset.darkPanel===id); });
  addLog("GAME","DARKSIDE switched to "+DARK_NAMES[id]+".");
}
document.querySelectorAll("[data-dark-tab]").forEach(function(b){ b.addEventListener("click",function(){ setDarkGame(b.dataset.darkTab); }); });
