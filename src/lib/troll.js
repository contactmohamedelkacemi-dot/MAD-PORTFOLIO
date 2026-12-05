import { $, reduced, started } from './dom.js';
// Troll layer: mocking lines, evil laugh, fake hacked screen.
import { save, persist, GAME_NAMES } from './core.js';
import { MOCK_LINES, HACK_LINES } from '../data/mockingMessages.js';
import { toast } from './terminal.js';
import { addLog } from './sessionLog.js';
import { actx } from './audio.js';
/* ================================================================
   DEFEAT MOCKERY + FAKE "HACKED" SCREEN
   Every game over in any game shows one of Mad's approved mocking
   lines (rotating, never twice in a row) in the game-over area and
   in the Session Log. Losses are counted PER GAME and persisted;
   whenever a game's own loss count hits a multiple of 3, the fake
   hacked screen takes over for exactly 10 seconds: red overlay,
   a large cracked skull with glowing eyes, scrolling code columns,
   a layered emergency alarm (siren sweep + harsh beeps + pulsing
   sub tone, through a compressor) that plays for the full 10 seconds
   even if the music is muted, and ten flashes (one per second),
   each with a different alert line. The counter is
   cumulative per game — it is NOT reset when the screen triggers,
   and only the reset-progress button clears it.
   ================================================================ */
export let lastMockIdx=-1;
export function mockLine(){
  var i;
  do{ i=Math.floor(Math.random()*MOCK_LINES.length); }while(i===lastMockIdx&&MOCK_LINES.length>1);
  lastMockIdx=i;
  return MOCK_LINES[i];
}
/* ---------- Evil laugh — a REAL recording, quiet, under the music ----------
   Not synthesized: "Villain Laugh - Spooky" by el_boss on Freesound,
   released CC0 (public domain), downloaded and stored locally as
   /assets/evil-laugh.mp3 (trimmed to 3.8s with a fade-out) — never
   hotlinked, so it works offline like everything else in the lobby.
   One shared audio element plays it softly so it sits UNDER the
   music: volume 0.16 on a normal game over, 0.07 under the hacked
   screen's alarm. It can never stack: while a laugh is playing, or
   within 1.2s of the clip ending, new calls are dropped. It plays
   even if the music is paused — it is a game sound, not music —
   but never before the player has entered the lobby. */
export let laughAudio=null, laughBusyUntil=0;
export function evilLaugh(quiet){
  if(!started) return;
  var nowMs=Date.now();
  if(nowMs<laughBusyUntil) return;
  try{
    if(!laughAudio){
      laughAudio=new Audio("/assets/evil-laugh.mp3");
      laughAudio.preload="auto";
    }
    if(!laughAudio.paused&&!laughAudio.ended) return;
    laughAudio.volume= quiet ? 0.07 : 0.16;
    try{ laughAudio.currentTime=0; }catch(e){}
    var p=laughAudio.play();
    if(p&&p.catch) p.catch(function(){});
    laughBusyUntil=nowMs+3800+1200;
  }catch(e){}
}
export function registerLoss(gameId){
  var g=save.games[gameId]; if(!g) return mockLine();
  g.losses=(g.losses||0)+1; persist();
  evilLaugh(false);
  var line=mockLine();
  toast(line,GAME_NAMES[gameId]+" — defeat #"+g.losses+" logged permanently. Every third defeat in a game wakes the red screen.","bad","SYSTEM // DEFEAT LOGGED");
  addLog("GAME",line+" ("+GAME_NAMES[gameId]+" defeat #"+g.losses+" — the count is permanent.)");
  if(g.losses%3===0){
    addLog("SYSTEM","Defeat #"+g.losses+" in "+GAME_NAMES[gameId]+" — a multiple of three. Something red is about to happen.");
    setTimeout(function(){ openHack(gameId); },1700);
  }
  return line;
}

/* ---------- Fake hacked screen ---------- */
export let hackOpen=false, hackTimers=[], hackAudio=null;
export function hackLater(fn,ms){ hackTimers.push(setTimeout(fn,ms)); }
export function stopHackTimers(){
  hackTimers.forEach(function(t){ clearTimeout(t); }); hackTimers=[];
  hackAlarmStop();
}
/* The alarm is deliberately INDEPENDENT of the music toggle: Mad wants
   it heard even when the background music is paused/muted. Three layers
   run through one master gain + compressor (strong but capped, no
   clipping): (1) a sawtooth siren sweeping 620→1240Hz and back every
   ~1.6s, (2) harsh square-wave beeps in a 3-beep burst pattern through
   a light waveshaper for grit, (3) a 52Hz sine sub pulsing ~1.1Hz so
   it thumps rather than hums. It plays the full 10 seconds of the
   screen and stops cleanly — on auto-dismiss, on manual close, and
   via its own 10s safety stop inside stopHackTimers/hackLater. */
export function hackAlarmStart(){
  hackAlarmStop();
  if(!actx) return;
  try{
    if(actx.state==="suspended") actx.resume();
    var t=actx.currentTime;
    var master=actx.createGain(); master.gain.setValueAtTime(0.0001,t);
    master.gain.exponentialRampToValueAtTime(0.20,t+0.08); /* fast attack, capped level */
    var comp=actx.createDynamicsCompressor();
    comp.threshold.value=-18; comp.knee.value=18; comp.ratio.value=10;
    comp.attack.value=0.003; comp.release.value=0.24;
    master.connect(comp); comp.connect(actx.destination);
    var nodes={master:master,comp:comp,oscs:[],timers:[]};
    function shaper(amount){
      var ws=actx.createWaveShaper(), curve=new Float32Array(256), i, x;
      for(i=0;i<256;i++){ x=i/128-1; curve[i]=Math.tanh(amount*x); }
      ws.curve=curve; return ws;
    }
    /* Layer 1 — siren sweep */
    var siren=actx.createOscillator(), sirenGain=actx.createGain(), sirenDist=shaper(1.6);
    siren.type="sawtooth"; siren.frequency.setValueAtTime(620,t); sirenGain.gain.value=0.10;
    siren.connect(sirenDist); sirenDist.connect(sirenGain); sirenGain.connect(master); siren.start();
    nodes.oscs.push(siren);
    var sweepUp=true;
    var doSweep=function(){
      if(!hackAudio) return;
      try{
        var now=actx.currentTime;
        siren.frequency.cancelScheduledValues(now);
        siren.frequency.setValueAtTime(sweepUp?620:1240,now);
        siren.frequency.linearRampToValueAtTime(sweepUp?1240:620,now+0.8);
        sweepUp=!sweepUp;
      }catch(e){}
    };
    doSweep();
    nodes.timers.push(setInterval(doSweep,800));
    /* Layer 2 — harsh beep bursts: on/on/on/off pattern, 180ms steps */
    var beep=actx.createOscillator(), beepGain=actx.createGain(), beepDist=shaper(3.2);
    beep.type="square"; beep.frequency.value=988; beepGain.gain.value=0;
    beep.connect(beepDist); beepDist.connect(beepGain); beepGain.connect(master); beep.start();
    nodes.oscs.push(beep);
    var beepStep=0, beepPattern=[1,0,1,0,1,0,0,0,0,0];
    nodes.timers.push(setInterval(function(){
      if(!hackAudio) return;
      try{
        var on=beepPattern[beepStep%beepPattern.length]; beepStep++;
        var now=actx.currentTime;
        beepGain.gain.cancelScheduledValues(now);
        beepGain.gain.setTargetAtTime(on?0.075:0.0001,now,0.012);
        beep.frequency.setValueAtTime(beepStep%4<2?988:784,now);
      }catch(e){}
    },180));
    /* Layer 3 — low pulsing sub */
    var sub=actx.createOscillator(), subGain=actx.createGain();
    sub.type="sine"; sub.frequency.value=52; subGain.gain.value=0.16;
    var lfo=actx.createOscillator(), lfoGain=actx.createGain();
    lfo.type="sine"; lfo.frequency.value=1.1; lfoGain.gain.value=0.11;
    lfo.connect(lfoGain); lfoGain.connect(subGain.gain);
    sub.connect(subGain); subGain.connect(master); sub.start(); lfo.start();
    nodes.oscs.push(sub); nodes.oscs.push(lfo);
    hackAudio=nodes;
    hackLater(function(){ hackAlarmStop(); },10000);
  }catch(e){ hackAudio=null; }
}
export function hackAlarmStop(){
  var nodes=hackAudio; hackAudio=null;
  if(!nodes) return;
  nodes.timers.forEach(function(id){ clearInterval(id); });
  try{
    var now=actx?actx.currentTime:0;
    if(actx&&nodes.master){ nodes.master.gain.cancelScheduledValues(now); nodes.master.gain.setTargetAtTime(0.0001,now,0.03); }
  }catch(e){}
  var stopAt=(actx?actx.currentTime:0)+0.09; /* let the 80ms fade land before teardown — no click */
  nodes.oscs.forEach(function(o){ try{ o.stop(stopAt); }catch(e){ try{ o.stop(); }catch(e2){} } try{ o.disconnect(); }catch(e){} });
  try{ nodes.master.disconnect(); }catch(e){}
  try{ nodes.comp.disconnect(); }catch(e){}
}
export function openHack(gameId){
  if(hackOpen||!started) return;
  hackOpen=true;
  var g=save.games[gameId];
  var losses=g?(g.losses||0):0;
  var code="root@lobby:~$ sudo improve_gameplay\nERROR: skill module not found\n0x3F7A segfault (core dumped)\nwhile(alive){ try_again(); }\nACCESS DENIED: talent.locked\nrm -rf ./excuses/*\nTRACE: defeat logged in "+GAME_NAMES[gameId]+"\nsudo make_me_better: permission denied\nKERNEL PANIC: confidence overflow\n";
  var fill=function(el){ var t=""; for(var i=0;i<16;i++) t+=code; if(el) el.textContent=t; };
  fill($("hackColL")); fill($("hackColR"));
  var pool=HACK_LINES.slice(), msgs=[];
  for(var i=0;i<10;i++){ msgs.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]); }
  var scr=$("hackScreen");
  scr.hidden=false;
  document.body.style.overflow="hidden";
  addLog("SYSTEM","FAKE BREACH: "+GAME_NAMES[gameId]+" defeat #"+losses+" triggered the hacked screen. Nothing is actually hacked — the lobby is just laughing.");
  evilLaugh(true);
  hackAlarmStart();
  if(reduced){
    $("hackMsg").textContent="All ten alerts, shown together — no flashing in reduced-motion mode. This screen clears itself in 10 seconds:";
    var list=$("hackList"); list.hidden=false; list.innerHTML="";
    msgs.forEach(function(m){ var d=document.createElement("div"); d.textContent=m; list.appendChild(d); });
    $("hackCount").textContent=GAME_NAMES[gameId].toUpperCase()+" DEFEATS: "+losses+" · 10 ALERTS · THIS SCREEN IS FAKE";
    hackLater(function(){ if(hackOpen) closeHack(); },10000);
  } else {
    $("hackList").hidden=true;
    /* Exactly 10 seconds on screen: one flash per second (a safe ~1Hz
       rate), a different message with each flash, cycling all ten
       approved lines in shuffled order, auto-dismiss at 10 seconds. */
    var step=0;
    var showStep=function(){
      if(!hackOpen) return;
      $("hackMsg").textContent=msgs[step];
      $("hackCount").textContent=GAME_NAMES[gameId].toUpperCase()+" DEFEATS: "+losses+" · ALERT "+(step+1)+" / 10 · THIS SCREEN IS FAKE";
      scr.classList.add("flash-on");
      hackLater(function(){ scr.classList.remove("flash-on"); },460);
      step++;
      if(step<msgs.length) hackLater(showStep,1000);
      else hackLater(function(){ if(hackOpen) closeHack(); },1000);
    };
    showStep();
  }
  var b=$("hackCloseBtn"); if(b) b.focus();
}
export function closeHack(){
  if(!hackOpen) return;
  hackOpen=false; stopHackTimers();
  var scr=$("hackScreen");
  scr.classList.remove("flash-on");
  scr.hidden=true;
  document.body.style.overflow="";
  addLog("SYSTEM","Fake hack dismissed. The defeat counters keep counting — every third defeat in a game brings this screen back.");
}
$("hackCloseBtn").addEventListener("click",closeHack);
document.addEventListener("keydown",function(e){ if(e.key==="Escape") closeHack(); });
