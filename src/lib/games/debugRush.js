import { $, fmt, reduced } from '../dom.js';
// Debug Rush engine — tap bug tiles (big phone targets via responsive.css).
import { save, unlock, reportWave, awardRun, gainXp } from '../core.js';
import { toast } from '../terminal.js';
import { addLog } from '../sessionLog.js';
import { blip, ensureAudio } from '../audio.js';
import { registerLoss, mockLine } from '../troll.js';
/* ================================================================
   DEBUG RUSH — squash moving bug tiles, never touch clean code.
   ================================================================ */
export let D={running:false,paused:false,over:false,score:0,best:save.games.debug.best,wave:1,lastWave:1,shields:3,squashed:0,ents:[],spawnT:0,time:0,lastTs:0,raf:0};
export let dArena=$("debugArena");
export let BUG_LABELS=["ERR 500","NaN","null.ref","segfault","undefined","404","stack overflow","race cond.","memory leak","syntax err"];
export let CLEAN_LABELS=["OK 200","fn()","{ }","pass","clean build","✓ tests","lint ok","merged"];
export function dHud(){
  $("dScore").textContent=D.score;
  $("dBest").textContent=Math.max(D.best,save.games.debug.best);
  $("dSquashed").textContent=D.squashed;
  $("dWave").textContent=D.wave;
  var pips=$("dLives").children;
  for(var i=0;i<pips.length;i++) pips[i].className= i<D.shields ? "" : "off";
}
export function dShowOverlay(titleHtml,text,btnLabel){
  $("debugOverlay").querySelector("h3").innerHTML=titleHtml;
  $("debugOverlayText").textContent=text;
  $("debugOverlayBtn").textContent=btnLabel;
  $("debugOverlay").classList.add("show");
}
export function dHideOverlay(){ $("debugOverlay").classList.remove("show"); }
export function debugReset(){
  D.score=0; D.wave=1; D.lastWave=1; D.shields=3; D.squashed=0; D.time=0; D.spawnT=0.3;
  D.ents.forEach(function(e){ if(e.el.parentNode) e.el.remove(); });
  D.ents=[];
}
export function debugStart(){
  ensureAudio();
  debugReset(); D.running=true; D.paused=false; D.over=false; D.lastTs=0;
  dHideOverlay();
  $("debugStartBtn").textContent="RESTART";
  $("debugPauseBtn").disabled=false; $("debugPauseBtn").textContent="PAUSE";
  dHud();
  addLog("GAME","Debug Rush started. The bugs are already moving.");
  unlock("game","First Run","Started a run in any arcade game.");
  cancelAnimationFrame(D.raf); D.raf=requestAnimationFrame(debugLoop);
}
export function debugFinish(won){
  D.running=false; D.over=true;
  if(D.score>D.best) D.best=D.score;
  $("debugPauseBtn").disabled=true;
  dHud();
  if(won) dShowOverlay("CODEBASE <span>CLEAN</span>","Wave 100 cleared — every bug squashed, no clean code harmed at the finish. Final score: "+D.score+" · Bugs squashed: "+D.squashed+".","RUN IT AGAIN");
  else dShowOverlay("INFESTED","The bugs overran the codebase. Final score: "+D.score+" · Bugs squashed: "+D.squashed+" · Wave reached: "+D.wave+". "+registerLoss("debug"),"TRY AGAIN");
  addLog("GAME","Debug Rush "+(won?"cleared at wave 100":"over on wave "+D.wave)+". Final score "+D.score+".");
  awardRun("debug",D.score,D.wave);
  blip(won?880:150,0.25,won?"triangle":"sawtooth",0.05);
}
export function debugPause(silent){
  if(!D.running||D.paused) return;
  D.paused=true; $("debugPauseBtn").textContent="RESUME";
  if(!silent) dShowOverlay("PAUSED","Debug Rush is paused. The bugs are frozen mid-crawl.","RESUME");
}
export function debugResume(){
  if(!D.running||!D.paused) return;
  D.paused=false; D.lastTs=0; $("debugPauseBtn").textContent="PAUSE"; dHideOverlay();
}
export function debugHurt(reason){
  D.shields--; dHud();
  blip(130,0.18,"sawtooth",0.05);
  addLog("GAME","Debug Rush: "+reason+" "+D.shields+" shield"+(D.shields===1?"":"s")+" left.");
  if(D.shields<=0) debugFinish(false);
}
export function debugSpawn(){
  var isBug=Math.random()>0.24;
  var el=document.createElement("button");
  el.type="button";
  el.className="ent "+(isBug?"bug":"clean");
  el.textContent= isBug ? BUG_LABELS[Math.floor(Math.random()*BUG_LABELS.length)] : CLEAN_LABELS[Math.floor(Math.random()*CLEAN_LABELS.length)];
  el.setAttribute("aria-label", isBug?"Bug tile — squash it":"Clean code tile — do not touch");
  var h=dArena.clientHeight||340;
  var ent={el:el,kind:isBug?"bug":"clean",x:-64,y:8+Math.random()*Math.max(40,h-70),vx:(55+D.wave*5.5+Math.random()*45)*(1+D.time*0.008)*(Math.random()<0.5?1:1)};
  el.style.transform="translate("+ent.x+"px,"+ent.y+"px)";
  (function(e){
    el.addEventListener("pointerdown",function(ev){
      ev.preventDefault();
      if(!D.running||D.paused) return;
      var idx=D.ents.indexOf(e); if(idx<0) return;
      D.ents.splice(idx,1); e.el.remove();
      if(e.kind==="bug"){
        D.squashed++; D.score+=15+Math.floor(D.wave/2);
        blip(500+Math.random()*200,0.05,"square",0.04);
        var nw=Math.min(100,1+Math.floor(D.squashed/7));
        if(nw!==D.wave){ D.wave=nw; reportWave("debug",nw); addLog("GAME","Debug Rush wave "+nw+" — faster, denser."); if(nw>=100){ debugFinish(true); return; } }
        dHud();
      } else {
        debugHurt("Clean code squashed by mistake.");
      }
    });
  })(ent);
  dArena.appendChild(el);
  D.ents.push(ent);
}
export function debugLoop(ts){
  if(!D.running) return;
  D.raf=requestAnimationFrame(debugLoop);
  if(D.paused) return;
  if(!D.lastTs) D.lastTs=ts;
  var dt=Math.min(0.04,(ts-D.lastTs)/1000); D.lastTs=ts;
  D.time+=dt;
  D.spawnT-=dt;
  if(D.spawnT<=0){ debugSpawn(); D.spawnT=Math.max(0.26,0.95-D.wave*0.009)*(0.65+Math.random()*0.7)/(1+D.time*0.006); }
  var w=dArena.clientWidth||640;
  for(var i=D.ents.length-1;i>=0;i--){
    var e=D.ents[i]; e.x+=e.vx*dt;
    e.el.style.transform="translate("+e.x+"px,"+e.y+"px)";
    if(e.x>w+6){
      D.ents.splice(i,1); e.el.remove();
      if(e.kind==="bug"&&D.running){ debugHurt("A bug escaped the arena."); if(!D.running) return; }
    }
  }
}
$("debugStartBtn").addEventListener("click",debugStart);
$("debugRestartBtn").addEventListener("click",debugStart);
$("debugOverlayBtn").addEventListener("click",function(){ if(D.paused) debugResume(); else debugStart(); });
$("debugPauseBtn").addEventListener("click",function(){ if(D.paused) debugResume(); else debugPause(false); });
dHud();
