import { $ } from './dom.js';
// SHADOW PROTOCOL: five portrait taps, centre-screen terminal warning.
import { unlock } from './core.js';
import { SHADOW_WARNINGS } from '../data/mockingMessages.js';
import { addLog } from './sessionLog.js';
import { blip } from './audio.js';
/* ---------- Avatar secret ---------- */
/* ---------- Portrait secret: SHADOW PROTOCOL ----------
   Five taps on the portrait trigger a ~20s timed shadow mode:
   the electric frame around the portrait goes into overdrive, the
   title becomes SHADOW CODER, the storm intensifies, and a big
   centre-screen warning (highest z-index, dimmed backdrop) mocks
   whoever tapped five times — it holds ~4 seconds, then fades out
   by itself while shadow mode continues, and never blocks the page.
   The same line also lands in the Session Log. A persisted secret
   achievement unlocks. A 60s cooldown after it ends stops spam. */
let avatarTaps=0;
export let shadowActive=false, shadowUntil=0, shadowTimer=null, shadowWarnTimers=[], shadowWarnIdx=0;
export function hideShadowOverlay(){
  shadowWarnTimers.forEach(function(t){ clearTimeout(t); }); shadowWarnTimers=[];
  var ov=$("shadowOverlay"); if(!ov) return;
  ov.classList.remove("fading"); ov.hidden=true;
}
export function showShadowOverlay(){
  var ov=$("shadowOverlay"); if(!ov) return;
  hideShadowOverlay();
  ov.hidden=false; ov.classList.remove("fading");
  /* Big and readable for ~4s, then fades over .45s and is removed from
     layout — shadow mode keeps running underneath either way. */
  shadowWarnTimers.push(setTimeout(function(){ ov.classList.add("fading"); },4000));
  shadowWarnTimers.push(setTimeout(function(){ ov.classList.remove("fading"); ov.hidden=true; },4500));
}
export function endShadow(){
  if(!shadowActive) return;
  shadowActive=false;
  if(shadowTimer){ clearTimeout(shadowTimer); shadowTimer=null; }
  hideShadowOverlay();
  document.body.classList.remove("shadow-mode");
  $("charClass").textContent="CLASS: NIGHT CODER";
  shadowUntil=Date.now()+60000;
  $("tapHint").innerHTML='Shadow Protocol is recharging — the portrait needs a minute.';
  addLog("SYSTEM","SHADOW PROTOCOL disengaged. The lobby returns to normal — mostly.");
  setTimeout(function(){ if(!shadowActive) $("tapHint").innerHTML='Tap the portrait &times; <span id="tapCount">0</span>/5 — something is hidden here'; },60000);
}
export function startShadow(){
  shadowActive=true; avatarTaps=0;
  document.body.classList.add("shadow-mode");
  $("charClass").textContent="CLASS: SHADOW CODER";
  $("tapHint").textContent="SHADOW PROTOCOL ACTIVE — enjoy the dark. It will not last.";
  shadowWarnIdx=Math.floor(Math.random()*SHADOW_WARNINGS.length);
  $("shadowWarningText").textContent="Mad is angry. He did not like that. Five taps was five too many.";
  showShadowOverlay();
  unlock("secret","Shadow Protocol","Triggered the hidden SHADOW PROTOCOL from the portrait.");
  unlock("mad_mad","ana mad wela mad","Mad got angry — he did not like the five taps.");
  addLog("SYSTEM","Five taps registered on the portrait. Something underneath just woke up.");
  addLog("SYSTEM",SHADOW_WARNINGS[shadowWarnIdx]);
  setTimeout(function(){ if(shadowActive) addLog("ARC","SHADOW PROTOCOL engaged: lights down, storm up, coder unchanged — only darker."); },900);
  setTimeout(function(){ if(shadowActive) addLog("MAD","Shadow mode notes: the hood was already up. Now the lobby matches."); },2200);
  setTimeout(function(){ if(shadowActive) addLog("CAT","The black cat watched the electric frame around the portrait surge, then looked at me. Even she is impressed."); },3600);
  blip(196,0.3,"sawtooth",0.05); setTimeout(function(){ blip(392,0.25,"triangle",0.05); },160);
  shadowTimer=setTimeout(endShadow,20000);
}
$("avatarBtn").addEventListener("click",function(){
  if(shadowActive) return;
  if(Date.now()<shadowUntil){
    avatarTaps=0;
    addLog("SYSTEM","The portrait is still recharging. Shadow Protocol does not do encores on demand.");
    return;
  }
  avatarTaps++;
  var tc=$("tapCount"); if(tc) tc.textContent=Math.min(avatarTaps,5);
  if(avatarTaps===3) addLog("SYSTEM","The portrait reacted to that. Two more taps, maybe.");
  if(avatarTaps>=5) startShadow();
});
