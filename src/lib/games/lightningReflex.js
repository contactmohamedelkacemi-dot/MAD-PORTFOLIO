import { $, fmt, reduced } from '../dom.js';
// Lightning Reflex engine — big tap stage.
import { save, unlock, reportWave, awardRun, gainXp } from '../core.js';
import { toast } from '../terminal.js';
import { addLog } from '../sessionLog.js';
import { blip, ensureAudio } from '../audio.js';
import { registerLoss, mockLine } from '../troll.js';
import { activeGame } from '../arcade.js';
/* ================================================================
   LIGHTNING REFLEX — strike on the flash, never on a fake-out.
   ================================================================ */
export let R={running:false,paused:false,over:false,state:"idle",score:0,best:save.games.reflex.best,wave:1,success:0,shields:3,t0:0,timers:[],fakeActive:false,lastRt:0};
export function rTarget(){ return Math.max(160,430-R.wave*4); }
export function rHud(){
  $("rScore").textContent=R.score;
  $("rBest").textContent=Math.max(R.best,save.games.reflex.best);
  $("rWave").textContent=R.wave;
  $("rTarget").textContent=rTarget()+"ms";
  $("rLast").textContent= R.lastRt? R.lastRt+"ms" : "—";
  var pips=$("rLives").children;
  for(var i=0;i<pips.length;i++) pips[i].className= i<R.shields ? "" : "off";
}
export function rClearTimers(){ R.timers.forEach(function(t){ clearTimeout(t); }); R.timers=[]; }
export function rLater(fn,ms){ R.timers.push(setTimeout(fn,ms)); }
export function rStage(cls,big,sub){
  var st=$("reflexStage");
  st.className="reflex-stage"+(cls?" "+cls:"");
  $("reflexBig").textContent=big;
  $("reflexSub").textContent=sub;
}
export function reflexStart(){
  ensureAudio();
  rClearTimers();
  R.score=0; R.wave=1; R.success=0; R.shields=3; R.lastRt=0; R.over=false;
  R.running=true; R.paused=false;
  $("reflexStartBtn").textContent="RESTART";
  $("reflexPauseBtn").disabled=false; $("reflexPauseBtn").textContent="PAUSE";
  rHud();
  addLog("GAME","Lightning Reflex started. Hands steady — the fake-outs are real.");
  unlock("game","First Run","Started a run in any arcade game.");
  reflexWait();
}
export function reflexWait(){
  if(!R.running||R.paused) return;
  R.state="wait"; R.fakeActive=false;
  rStage("wait","WAIT FOR IT…","Stay on red. Do not tap — and if it flashes HOLD, that is a trap.");
  var delay=1300+Math.random()*2300;
  /* fake-outs: amber HOLD flashes before the real signal */
  var fakes=Math.random()<0.75?1:0; if(R.wave>=4&&Math.random()<0.4) fakes=2;
  for(var i=0;i<fakes;i++){
    (function(){
      var ft=400+Math.random()*Math.max(300,delay-800);
      rLater(function(){
        if(R.state!=="wait"||R.paused) return;
        R.fakeActive=true;
        rStage("fake","HOLD…","Fake-out. Striking now costs a shield.");
        rLater(function(){
          if(R.state==="wait"&&R.fakeActive){ R.fakeActive=false; rStage("wait","WAIT FOR IT…","Stay on red. The real flash is still coming."); }
        },380);
      },ft);
    })();
  }
  rLater(function(){
    if(R.state!=="wait"||R.paused) return;
    R.fakeActive=false; R.state="go"; R.t0=performance.now();
    rStage("go","STRIKE!","Tap — target is "+rTarget()+"ms or faster.");
    blip(980,0.1,"square",0.05);
    rLater(function(){
      if(R.state==="go"){ reflexFault("Too slow — the flash faded before you struck."); }
    }, rTarget()+450);
  },delay);
}
export function reflexFault(msg){
  if(!R.running) return;
  rClearTimers();
  R.shields--; R.lastRt=0; rHud();
  blip(120,0.2,"sawtooth",0.06);
  addLog("GAME","Lightning Reflex: "+msg+" "+R.shields+" shield"+(R.shields===1?"":"s")+" left.");
  if(R.shields<=0){ reflexFinish(false); return; }
  R.state="fault";
  rStage("fault","SHIELD DOWN",msg+" Next round in a moment…");
  rLater(function(){ reflexWait(); },1300);
}
export function reflexFinish(won){
  R.running=false; R.over=true; R.state="idle"; rClearTimers();
  if(R.score>R.best) R.best=R.score;
  $("reflexPauseBtn").disabled=true;
  rHud();
  if(won) rStage("result","REFLEXES: INHUMAN","Wave 100 cleared at a "+rTarget()+"ms target. Final score: "+R.score+". Press START to defend the title.");
  else rStage("fault","STRUCK OUT","Final score: "+R.score+" · Wave reached: "+R.wave+" · Clean strikes: "+R.success+". "+registerLoss("reflex")+" Press START to run it back.");
  addLog("GAME","Lightning Reflex "+(won?"cleared at wave 100":"over on wave "+R.wave)+". Final score "+R.score+".");
  awardRun("reflex",R.score,R.wave);
  blip(won?880:150,0.25,won?"triangle":"sawtooth",0.05);
}
export function reflexPause(silent){
  if(!R.running||R.paused) return;
  R.paused=true; rClearTimers();
  $("reflexPauseBtn").textContent="RESUME";
  if(!silent) rStage("","PAUSED","Lightning Reflex is paused. Press RESUME — a fresh round starts, no penalty.");
}
export function reflexResume(){
  if(!R.running||!R.paused) return;
  R.paused=false; $("reflexPauseBtn").textContent="PAUSE";
  reflexWait();
}
export function reflexStrike(){
  if(activeGame!=="reflex"||!R.running||R.paused) return;
  if(R.state==="go"){
    var rt=Math.round(performance.now()-R.t0);
    R.lastRt=rt;
    rClearTimers();
    if(rt<=rTarget()){
      R.success++;
      var pts=Math.max(15,Math.round((rTarget()-rt)/2)+30);
      R.score+=pts;
      var nw=Math.min(100,1+Math.floor(R.success/3));
      var waveUp= nw!==R.wave;
      if(waveUp){ R.wave=nw; reportWave("reflex",nw); }
      rHud();
      blip(760,0.08,"square",0.05);
      if(R.wave>=100&&R.success>=297){ reflexFinish(true); return; }
      R.state="result";
      rStage("result",rt+"ms — CLEAN STRIKE","+"+pts+" points."+(waveUp?" Wave "+R.wave+" — the target tightens to "+rTarget()+"ms.":"")+" Next flash incoming…");
      rLater(function(){ reflexWait(); },1000);
    } else {
      reflexFault("Reaction "+rt+"ms — the target was "+rTarget()+"ms.");
    }
  } else if(R.state==="wait"){
    reflexFault(R.fakeActive?"You struck a HOLD fake-out.":"False start — you tapped before the flash.");
  }
}
$("reflexStage").addEventListener("pointerdown",function(e){ e.preventDefault(); reflexStrike(); });
$("reflexStage").addEventListener("keydown",function(e){ if(e.key===" "||e.key==="Enter"){ e.preventDefault(); reflexStrike(); } });
$("reflexStartBtn").addEventListener("click",reflexStart);
$("reflexRestartBtn").addEventListener("click",reflexStart);
$("reflexPauseBtn").addEventListener("click",function(){ if(R.paused) reflexResume(); else reflexPause(false); });
rHud();
