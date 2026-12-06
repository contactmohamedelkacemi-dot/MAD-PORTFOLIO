import { $, fmt, setStarted, started } from './dom.js';
// PRESS START gate: lobby hidden + inert + scroll locked until entry.
import { save, hadSave, levelInfo, unlock } from './core.js';
import { toast } from './terminal.js';
import { addLog, startLogAutoplay } from './sessionLog.js';
import { ensureAudio, playMusic } from './audio.js';
import { startWeatherFx } from './weather.js';
import { applyStats } from './status.js';
/* ---------- Gate: lobby hidden + inert + scroll locked until entry ---------- */
export let gatedEls=[$("topbar"),$("lobbyMain"),$("pageFooter"),$("musicDock")];
gatedEls.forEach(function(el){ if(el){ el.setAttribute("inert",""); el.setAttribute("aria-hidden","true"); } });
$("pressStart").addEventListener("click",function(){
  if(started) return; setStarted(true);
  document.body.classList.remove("gate-locked");
  gatedEls.forEach(function(el){ if(el){ el.removeAttribute("inert"); el.removeAttribute("aria-hidden"); } });
  $("gate").classList.add("hidden");
  var v=$("stormVideo"); if(v&&v.paused){ var vp=v.play(); if(vp&&vp.catch) vp.catch(function(){}); }
  ensureAudio(); playMusic();
  addLog("SYSTEM","Session started. Workspace loaded, storm feed live in the background.");
  addLog("MAD","Opening the project and picking up exactly where I left off.");
  var info=levelInfo(save.xp);
  addLog("SYSTEM","Saved progress loaded from this browser: LVL "+info.level+", "+fmt(save.xp)+" total XP.");
  toast("HIGHER YOUR LEVEL","Level starts at 1. Play, bank XP, climb — faster than before.","ok");
  if(hadSave&&(save.xp>0||Object.keys(save.ach).length>0)){
    addLog("SYSTEM","Welcome back. Your seat, your level and your unfinished business are exactly where you left them.");
    toast("WELCOME BACK","Saved progress restored — LVL "+info.level+", "+fmt(save.xp)+" total XP. Pick up where you left off.","ok");
  }
  unlock("enter","In the Lobby","First achievement: you showed up.");
  applyStats();
  startWeatherFx(); startLogAutoplay();
});
