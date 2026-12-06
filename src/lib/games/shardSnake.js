import { $, fmt, reduced } from '../dom.js';
// Shard Snake engine — swipe on arena or on-screen D-pad on phone.
import { save, unlock, reportWave, awardRun, gainXp } from '../core.js';
import { toast } from '../terminal.js';
import { addLog } from '../sessionLog.js';
import { blip, ensureAudio } from '../audio.js';
import { registerLoss, mockLine } from '../troll.js';
import { fitCanvas } from '../canvas.js';
/* ================================================================
   SHARD SNAKE — classic snake, faster every wave.
   ================================================================ */
export let SC=$("snakeCanvas"), sctx=fitCanvas(SC,640,440);
export let CELL=20, COLS=32, ROWS=22;
export let S={running:false,paused:false,over:false,snake:[],dir:{x:1,y:0},nextDir:{x:1,y:0},shard:null,score:0,best:save.games.snake.best,eaten:0,wave:1,timer:null};
export function sHud(){
  $("sScore").textContent=S.score;
  $("sBest").textContent=Math.max(S.best,save.games.snake.best);
  $("sShards").textContent=S.eaten;
  $("sWave").textContent=S.wave;
  $("sLen").textContent=S.snake.length;
}
export function sShowOverlay(titleHtml,text,btnLabel){
  $("snakeOverlay").querySelector("h3").innerHTML=titleHtml;
  $("snakeOverlayText").textContent=text;
  $("snakeOverlayBtn").textContent=btnLabel;
  $("snakeOverlay").classList.add("show");
}
export function sHideOverlay(){ $("snakeOverlay").classList.remove("show"); }
export function snakePlaceShard(){
  while(true){
    var c={x:Math.floor(Math.random()*COLS),y:Math.floor(Math.random()*ROWS)};
    var hit=false;
    for(var i=0;i<S.snake.length;i++) if(S.snake[i].x===c.x&&S.snake[i].y===c.y){ hit=true; break; }
    if(!hit){ S.shard=c; return; }
  }
}
export function snakeDraw(){
  var SW=COLS*CELL, SH=ROWS*CELL;
  sctx.clearRect(0,0,SW,SH);
  var grad=sctx.createRadialGradient(SW/2,SH*0.36,60,SW/2,SH/2,Math.max(SW,SH)*0.75);
  grad.addColorStop(0,"#141419"); grad.addColorStop(1,"#070708");
  sctx.fillStyle=grad; sctx.fillRect(0,0,SW,SH);
  sctx.strokeStyle="rgba(255,214,10,0.05)"; sctx.lineWidth=1; sctx.beginPath();
  for(var gx=0;gx<=SW;gx+=CELL){ sctx.moveTo(gx,0); sctx.lineTo(gx,SH); }
  for(var gy=0;gy<=SH;gy+=CELL){ sctx.moveTo(0,gy); sctx.lineTo(SW,gy); }
  sctx.stroke();
  if(S.shard){
    sctx.save(); sctx.translate(S.shard.x*CELL+CELL/2,S.shard.y*CELL+CELL/2);
    sctx.fillStyle="#123a44"; sctx.strokeStyle="#67e8f9"; sctx.lineWidth=1.8;
    sctx.beginPath(); sctx.moveTo(0,-8); sctx.lineTo(8,0); sctx.lineTo(0,8); sctx.lineTo(-8,0); sctx.closePath(); sctx.fill(); sctx.stroke();
    sctx.restore();
  }
  S.snake.forEach(function(seg,i){
    sctx.fillStyle= i===0 ? "#ffd60a" : "rgba(255,214,10,"+(0.92-i*0.03)+")";
    sctx.fillRect(seg.x*CELL+2,seg.y*CELL+2,CELL-4,CELL-4);
    if(i===0){ sctx.fillStyle="#111"; sctx.fillRect(seg.x*CELL+8,seg.y*CELL+8,4,4); }
  });
}
export function snakeDelay(){ return Math.max(52,168-S.wave*1.7); }
export function snakeSchedule(){
  clearTimeout(S.timer);
  if(!S.running||S.paused) return;
  S.timer=setTimeout(snakeTick,snakeDelay());
}
export function snakeTick(){
  if(!S.running||S.paused) return;
  S.dir=S.nextDir;
  var head={x:S.snake[0].x+S.dir.x, y:S.snake[0].y+S.dir.y};
  if(head.x<0||head.y<0||head.x>=COLS||head.y>=ROWS){ snakeFinish(false,"Wall impact."); return; }
  for(var i=0;i<S.snake.length-1;i++){ if(S.snake[i].x===head.x&&S.snake[i].y===head.y){ snakeFinish(false,"You ran into your own tail."); return; } }
  S.snake.unshift(head);
  if(S.shard&&head.x===S.shard.x&&head.y===S.shard.y){
    S.eaten++; S.score+=10+Math.floor(S.wave/2);
    blip(560+S.wave*4,0.06,"sine",0.05);
    var nw=Math.min(100,1+Math.floor(S.eaten/4));
    if(nw!==S.wave){ S.wave=nw; reportWave("snake",nw); addLog("GAME","Shard Snake wave "+nw+" — speed up."); if(nw>=100){ snakeDraw(); snakeFinish(true); return; } }
    snakePlaceShard();
  } else {
    S.snake.pop();
  }
  sHud(); snakeDraw(); snakeSchedule();
}
export function snakeStart(){
  ensureAudio();
  clearTimeout(S.timer);
  var cy=Math.floor(ROWS/2); S.snake=[{x:8,y:cy},{x:7,y:cy},{x:6,y:cy},{x:5,y:cy}];
  S.dir={x:1,y:0}; S.nextDir={x:1,y:0};
  S.score=0; S.eaten=0; S.wave=1; S.over=false;
  S.running=true; S.paused=false;
  snakePlaceShard();
  sHideOverlay();
  $("snakeStartBtn").textContent="RESTART";
  $("snakePauseBtn").disabled=false; $("snakePauseBtn").textContent="PAUSE";
  sHud(); snakeDraw();
  addLog("GAME","Shard Snake started. Eat, grow, do not bite yourself.");
  unlock("game","First Run","Started a run in any arcade game.");
  snakeSchedule();
}
export function snakeFinish(won,reason){
  S.running=false; S.over=true; clearTimeout(S.timer);
  if(S.score>S.best) S.best=S.score;
  $("snakePauseBtn").disabled=true;
  sHud();
  if(won) sShowOverlay("SNAKE <span>ASCENDANT</span>","Wave 100 reached — the snake outran its own speed curve. Final score: "+S.score+" · Shards eaten: "+S.eaten+".","RUN IT AGAIN");
  else sShowOverlay("RUN <span>OVER</span>",(reason||"Crash.")+" Final score: "+S.score+" · Shards eaten: "+S.eaten+" · Wave reached: "+S.wave+". "+registerLoss("snake"),"TRY AGAIN");
  addLog("GAME","Shard Snake "+(won?"cleared at wave 100":"over on wave "+S.wave)+". Final score "+S.score+".");
  awardRun("snake",S.score,S.wave);
  blip(won?880:140,0.25,won?"triangle":"sawtooth",0.05);
}
export function snakePause(silent){
  if(!S.running||S.paused) return;
  S.paused=true; clearTimeout(S.timer);
  $("snakePauseBtn").textContent="RESUME";
  if(!silent) sShowOverlay("PAUSED","Shard Snake is paused. The shard is not going anywhere.","RESUME");
}
export function snakeResume(){
  if(!S.running||!S.paused) return;
  S.paused=false; $("snakePauseBtn").textContent="PAUSE"; sHideOverlay(); snakeSchedule();
}
export function snakeSetDir(x,y){
  if(!S.running||S.paused) return;
  if(S.dir.x===-x&&S.dir.y===-y) return;   /* no reversing into the tail */
  if(S.nextDir.x===x&&S.nextDir.y===y) return;
  S.nextDir={x:x,y:y};
}
$("snakeStartBtn").addEventListener("click",snakeStart);
$("snakeRestartBtn").addEventListener("click",snakeStart);
$("snakeOverlayBtn").addEventListener("click",function(){ if(S.paused) snakeResume(); else snakeStart(); });
$("snakePauseBtn").addEventListener("click",function(){ if(S.paused) snakeResume(); else snakePause(false); });
document.querySelectorAll("[data-dir]").forEach(function(b){
  b.addEventListener("click",function(){
    var d=b.dataset.dir;
    if(d==="up")snakeSetDir(0,-1); else if(d==="down")snakeSetDir(0,1);
    else if(d==="left")snakeSetDir(-1,0); else snakeSetDir(1,0);
  });
});
export let swipeStart=null;
SC.addEventListener("touchstart",function(e){ e.preventDefault(); if(e.touches[0]) swipeStart={x:e.touches[0].clientX,y:e.touches[0].clientY}; },{passive:true});
SC.addEventListener("touchend",function(e){ e.preventDefault();
  if(!swipeStart||!e.changedTouches[0]) return;
  var dx=e.changedTouches[0].clientX-swipeStart.x, dy=e.changedTouches[0].clientY-swipeStart.y;
  if(Math.max(Math.abs(dx),Math.abs(dy))<24){ swipeStart=null; return; }
  if(Math.abs(dx)>Math.abs(dy)) snakeSetDir(dx>0?1:-1,0); else snakeSetDir(0,dy>0?1:-1);
  swipeStart=null;
},{passive:false});
export function snakeFitArena(){
  var phone=document.body.classList.contains("phone-in-game");
  var aspect=phone?window.innerWidth/Math.max(1,window.innerHeight):32/22;
  COLS=Math.max(12,Math.round(Math.sqrt(704*aspect))); ROWS=Math.max(12,Math.round(704/COLS));
  sctx=fitCanvas(SC,COLS*CELL,ROWS*CELL);
  S.snake.forEach(function(seg){ seg.x=Math.min(seg.x,COLS-1); seg.y=Math.min(seg.y,ROWS-1); });
  if(S.shard){ S.shard.x=Math.min(S.shard.x,COLS-1); S.shard.y=Math.min(S.shard.y,ROWS-1); }
  snakeDraw();
}
window.addEventListener("resize",snakeFitArena,{passive:true});
document.addEventListener("fullscreenchange",function(){ setTimeout(snakeFitArena,60); });
S.snake=[{x:8,y:11},{x:7,y:11},{x:6,y:11},{x:5,y:11}]; S.shard={x:20,y:11};
snakeDraw(); sHud();
