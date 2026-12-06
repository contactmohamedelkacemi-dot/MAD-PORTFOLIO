import { $, fmt, reduced } from '../dom.js';
// Code Breaker engine — tap the big pads.
import { save, unlock, reportWave, awardRun, gainXp } from '../core.js';
import { toast } from '../terminal.js';
import { addLog } from '../sessionLog.js';
import { blip, ensureAudio } from '../audio.js';
import { registerLoss, mockLine } from '../troll.js';
import { activeGame } from '../arcade.js';
/* ================================================================
   CODE BREAKER — memory sequence, longer and faster every wave.
   ================================================================ */
export let B={running:false,paused:false,over:false,accepting:false,seq:[],input:0,wave:1,shields:3,score:0,best:save.games.breaker.best,playTimers:[]};
export function bHud(){
  $("bScore").textContent=B.score;
  $("bBest").textContent=Math.max(B.best,save.games.breaker.best);
  $("bWave").textContent=B.wave;
  $("bSeq").textContent=B.seq.length;
  var pips=$("bLives").children;
  for(var i=0;i<pips.length;i++) pips[i].className= i<B.shields ? "" : "off";
}
export function bStatus(html){ $("breakerStatus").innerHTML=html; }
export function bClearTimers(){ B.playTimers.forEach(function(t){ clearTimeout(t); }); B.playTimers=[]; }
export function bLater(fn,ms){ B.playTimers.push(setTimeout(fn,ms)); }
export function padEl(n){ return document.querySelector('.pad[data-pad="'+n+'"]'); }
export function lightPad(n,ms){
  var p=padEl(n); if(!p) return;
  p.classList.add("lit");
  blip(330+n*140,0.12,"triangle",0.05);
  setTimeout(function(){ p.classList.remove("lit"); }, ms||220);
}
export function breakerStart(){
  ensureAudio();
  $("breakerOverlay").classList.remove("show");
  bClearTimers();
  B.score=0; B.wave=1; B.shields=3; B.seq=[]; B.input=0; B.over=false;
  B.running=true; B.paused=false; B.accepting=false;
  $("breakerStartBtn").textContent="RESTART";
  $("breakerPauseBtn").disabled=false; $("breakerPauseBtn").textContent="PAUSE";
  bHud();
  addLog("GAME","Code Breaker started. Watch the pads.");
  unlock("game","First Run","Started a run in any arcade game.");
  breakerNextRound();
}
export function breakerNextRound(){
  B.seq.push(Math.floor(Math.random()*4));
  B.input=0; B.accepting=false;
  bHud();
  bStatus("Wave <strong>"+B.wave+"</strong> — watch the sequence ("+B.seq.length+" steps).");
  reportWave("breaker",B.wave);
  breakerPlaySeq();
}
export function breakerPlaySeq(){
  bClearTimers();
  var interval=Math.max(170,600-B.wave*9);
  var litMs=Math.max(120,interval*0.62);
  B.seq.forEach(function(n,i){
    bLater(function(){ if(B.running&&!B.paused) lightPad(n,litMs); }, 500+i*interval);
  });
  bLater(function(){
    if(!B.running||B.paused) return;
    B.accepting=true;
    bStatus("Your turn — repeat all <strong>"+B.seq.length+"</strong> steps.");
  }, 500+B.seq.length*interval+120);
}
export function breakerFinish(won){
  B.running=false; B.over=true; B.accepting=false; bClearTimers();
  if(B.score>B.best) B.best=B.score;
  $("breakerPauseBtn").disabled=true;
  bHud();
  var msg = won ? "Wave 100 sequence cleared. Final score: "+B.score+"." : "Final score: "+B.score+" · Wave reached: "+B.wave+". "+registerLoss("breaker");
  bStatus("<strong>"+(won?"SYSTEM BROKEN.":"SEQUENCE LOST.")+"</strong> "+msg);
  $("breakerOverlayTitle").innerHTML = won ? "SYSTEM <span>BROKEN</span>" : "SEQUENCE <span>LOST</span>";
  $("breakerOverlayText").textContent = msg;
  $("breakerOverlayBtn").textContent = won ? "GO AGAIN" : "TRY AGAIN";
  $("breakerOverlay").classList.add("show");
  addLog("GAME","Code Breaker "+(won?"cleared at wave 100":"over on wave "+B.wave)+". Final score "+B.score+".");
  awardRun("breaker",B.score,B.wave);
  blip(won?880:150,0.25,won?"triangle":"sawtooth",0.05);
}
export function breakerPause(silent){
  if(!B.running||B.paused) return;
  B.paused=true; B.accepting=false; bClearTimers();
  $("breakerPauseBtn").textContent="RESUME";
  if(!silent) bStatus("<strong>Paused.</strong> Press RESUME — the sequence replays from the top.");
}
export function breakerResume(){
  if(!B.running||!B.paused) return;
  B.paused=false; $("breakerPauseBtn").textContent="PAUSE";
  B.input=0; breakerPlaySeq();
}
document.querySelectorAll(".pad").forEach(function(p){
  p.addEventListener("click",function(){
    if(activeGame!=="breaker"||!B.running||B.paused||!B.accepting) return;
    var n=parseInt(p.dataset.pad,10);
    lightPad(n,160);
    if(n===B.seq[B.input]){
      B.input++;
      if(B.input>=B.seq.length){
        B.accepting=false;
        B.score+=B.wave*25+50;
        bHud();
        if(B.wave>=100){ breakerFinish(true); return; }
        B.wave++;
        bStatus("Sequence cleared. <strong>Wave "+B.wave+"</strong> incoming…");
        bLater(function(){ if(B.running&&!B.paused) breakerNextRound(); },900);
      }
    } else {
      B.shields--; B.input=0; bHud();
      blip(120,0.2,"sawtooth",0.06);
      if(B.shields<=0){ breakerFinish(false); return; }
      B.accepting=false;
      bStatus("Wrong pad — one shield down. Watch the sequence again.");
      addLog("GAME","Code Breaker: wrong pad on wave "+B.wave+". "+B.shields+" shield"+(B.shields===1?"":"s")+" left.");
      bLater(function(){ if(B.running&&!B.paused) breakerPlaySeq(); },900);
    }
  });
});
$("breakerStartBtn").addEventListener("click",breakerStart);
$("breakerOverlayBtn").addEventListener("click",breakerStart);
$("breakerRestartBtn").addEventListener("click",breakerStart);
$("breakerPauseBtn").addEventListener("click",function(){ if(B.paused) breakerResume(); else breakerPause(false); });
bHud();
