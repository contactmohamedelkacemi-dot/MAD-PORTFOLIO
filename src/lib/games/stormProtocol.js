import { $, fmt, reduced } from '../dom.js';
// Storm Protocol engine — ported faithfully; drag/touch move + DASH button on phone.
import { save, unlock, reportWave, awardRun, gainXp } from '../core.js';
import { toast } from '../terminal.js';
import { addLog } from '../sessionLog.js';
import { blip, ensureAudio } from '../audio.js';
import { registerLoss, mockLine } from '../troll.js';
import { activeGame } from '../arcade.js';
import { fitCanvas } from '../canvas.js';
/* ================================================================
   STORM PROTOCOL — offline canvas mini-game.
   Dodge telegraphed lightning, collect code shards, build combo.
   Speed keeps increasing with survival time AND wave.
   ================================================================ */
export let gc=$("gameCanvas"), gtx=fitCanvas(gc,640,440);
export let GW=640, GH=440;
export let G={running:false,paused:false,over:false,score:0,best:save.games.storm.best,streak:0,mult:1,comboT:0,lives:3,wave:1,time:0,speedMul:1,lastWave:1,
  px:GW/2,py:GH-70,pvx:0,pvy:0,faceX:0,faceY:-1,invuln:0,dashT:0,dashCd:0,
  freezeT:0,x2T:0,bonusXp:0,
  shards:[],strikes:[],parts:[],spawnT:0,strikeT:1.6,lastTs:0,raf:0,shake:0,hudT:0};
export let keys={}, pointer={active:false,x:0,y:0};
window.__stormGame=G;

export function hud(){
  $("hudScore").textContent=G.score;
  $("hudBest").textContent=Math.max(G.best,save.games.storm.best);
  $("hudCombo").innerHTML="&times;"+G.mult;
  $("hudWave").textContent=G.wave;
  $("hudSpeed").innerHTML="&times;"+G.speedMul.toFixed(1);
  $("hudFreeze").textContent= G.freezeT>0 ? G.freezeT.toFixed(1)+"s" : "—";
  $("hudFreeze").style.color= G.freezeT>0 ? "var(--green)" : "";
  $("hudBoost").innerHTML= G.x2T>0 ? "&times;2 · "+G.x2T.toFixed(1)+"s" : "—";
  $("hudBoost").style.color= G.x2T>0 ? "var(--orange)" : "";
  var pips=$("hudLives").children;
  for(var i=0;i<pips.length;i++) pips[i].className= i<G.lives ? "" : "off";
  var db=$("dashBtn");
  if(G.running&&!G.paused&&G.dashCd>0){ db.classList.add("cooling"); db.textContent="DASH "+G.dashCd.toFixed(1)+"s"; }
  else { db.classList.remove("cooling"); db.textContent="DASH"; }
}
export function showOverlay(titleHtml,text,btnLabel){
  $("gameOverlay").querySelector("h3").innerHTML=titleHtml;
  $("overlayText").textContent=text;
  var b=$("overlayBtn"); b.textContent=btnLabel;
  $("gameOverlay").classList.add("show");
}
export function hideOverlay(){ $("gameOverlay").classList.remove("show"); }
export function resetGame(){
  G.score=0; G.streak=0; G.mult=1; G.comboT=0; G.lives=3; G.wave=1; G.lastWave=1; G.time=0; G.speedMul=1;
  G.px=GW/2; G.py=GH-70; G.pvx=0; G.pvy=0; G.invuln=0; G.dashT=0; G.dashCd=0;
  G.freezeT=0; G.x2T=0; G.bonusXp=0;
  G.shards=[]; G.strikes=[]; G.parts=[]; G.spawnT=0; G.strikeT=1.8; G.shake=0;
}
export function startGame(){
  ensureAudio();
  document.body.classList.add("storm-playing");
  var _v=$("stormVideo"); if(_v&&!_v.paused) _v.pause();
  resetGame(); G.running=true; G.paused=false; G.over=false; G.lastTs=0;
  hideOverlay();
  $("gameStartBtn").textContent="RESTART";
  $("gamePauseBtn").disabled=false; $("gamePauseBtn").textContent="PAUSE";
  $("dashBtn").disabled=false;
  hud();
  addLog("GAME","Storm Protocol started. Three shield charges, one storm, no excuses.");
  unlock("game","First Run","Started a Storm Protocol run.");
  cancelAnimationFrame(G.raf); G.raf=requestAnimationFrame(gameLoop);
}
export function finishStormRun(won){
  G.running=false; G.over=true;
  document.body.classList.remove("storm-playing");
  var _v=$("stormVideo"); if(_v&&_v.paused){ var _p=_v.play(); if(_p&&_p.catch) _p.catch(function(){}); }
  G.freezeT=0; G.x2T=0;
  if(G.score>G.best) G.best=G.score;
  $("gamePauseBtn").disabled=true; $("dashBtn").disabled=true;
  hud();
  if(won){
    showOverlay("STORM <span>CLEARED</span>","Wave 100 reached — you outran the fastest storm this lobby can generate. Final score: "+G.score+" · Best: "+G.best+". Storm Protocol is beaten.","RUN IT AGAIN");
    addLog("GAME","Storm Protocol CLEARED at wave 100. Final score "+G.score+".");
  } else {
    showOverlay("GAME <span>OVER</span>","The storm got through your shield. Final score: "+G.score+" · Best: "+G.best+" · Wave reached: "+G.wave+". "+registerLoss("storm"),"RUN IT BACK");
    addLog("GAME","Run over. Final score "+G.score+" on wave "+G.wave+". Best is now "+G.best+".");
  }
  if(G.score>=300) unlock("score300","Storm Survivor","Scored 300 or more in Storm Protocol.");
  if(G.bonusXp>0){ var bx=G.bonusXp; G.bonusXp=0; gainXp(bx,"Gold shards banked +"+fmt(bx)+" bonus XP on top of the run."); addLog("GAME","Gold shard bonus banked: +"+fmt(bx)+" XP."); }
  awardRun("storm",G.score,G.wave);
  blip(won?880:160,0.25,won?"triangle":"sawtooth",0.05);
}
export function endGame(){ finishStormRun(false); }
export function pauseGameToggle(){
  if(!G.running) return;
  G.paused=!G.paused;
  $("gamePauseBtn").textContent= G.paused ? "RESUME" : "PAUSE";
  if(G.paused){ document.body.classList.remove("storm-playing"); var _v=$("stormVideo"); if(_v&&_v.paused){ var _p=_v.play(); if(_p&&_p.catch) _p.catch(function(){}); } showOverlay("PAUSED","Storm Protocol is paused. The storm waits — it is polite like that.","RESUME"); }
  else { hideOverlay(); G.lastTs=0; document.body.classList.add("storm-playing"); var _v=$("stormVideo"); if(_v&&!_v.paused) _v.pause(); }
}
export function tryDash(){
  if(activeGame!=="storm"||!G.running||G.paused||G.dashCd>0) return;
  var dx=G.faceX, dy=G.faceY;
  if(dx===0&&dy===0) dy=-1;
  G.pvx=dx*640; G.pvy=dy*640; G.dashT=0.16; G.dashCd=2.4;
  blip(660,0.07,"square",0.04);
}
export function damage(){
  if(G.invuln>0||G.dashT>0) return;
  G.lives--; G.streak=0; G.mult=1; G.comboT=0; G.invuln=1.4;
  if(!reduced) G.shake=7;
  blip(120,0.2,"sawtooth",0.06);
  addLog("GAME","Shield hit by lightning. "+G.lives+" charge"+(G.lives===1?"":"s")+" remaining. Combo reset.");
  hud();
  if(G.lives<=0) endGame();
}
export let SHARD_STYLE={
  blue:{fill:"#123a44",line:"#67e8f9",glyph:"+",part:"#67e8f9"},
  gold:{fill:"#3a2f05",line:"#ffd60a",glyph:"★",part:"#ffd60a"},
  green:{fill:"#0a2e1a",line:"#3ddc84",glyph:"II",part:"#3ddc84"},
  orange:{fill:"#33200a",line:"#ffb020",glyph:"×2",part:"#ffb020"}
};
export function collect(sh){
  G.streak++; G.comboT=3;
  G.mult=1+Math.min(7,Math.floor(G.streak/3));
  var boost= G.x2T>0 ? 2 : 1;
  var type=sh.type||"blue";
  var col=SHARD_STYLE[type].part;
  if(type==="gold"){
    G.score+=60*G.mult*boost;
    G.bonusXp+=20*boost;
    addLog("GAME","Gold shard collected — big score, and +"+(20*boost)+" bonus XP banked for the end of the run.");
    blip(880,0.1,"triangle",0.06);
  } else if(type==="green"){
    G.score+=5*G.mult*boost;
    G.freezeT=Math.max(G.freezeT,6);
    addLog("GAME","Green shard collected — lightning frozen for 6 seconds. Telegraphed strikes are paused too.");
    blip(440,0.12,"sine",0.06);
  } else if(type==="orange"){
    G.score+=5*G.mult*boost;
    G.x2T=Math.max(G.x2T,10);
    addLog("GAME","Orange shard collected — ×2 score and XP for 10 seconds.");
    blip(720,0.1,"square",0.05);
  } else {
    G.score+=10*G.mult*boost;
    blip(520+G.mult*60,0.06,"sine",0.05);
  }
  for(var i=0;i<5;i++) G.parts.push({x:sh.x,y:sh.y,vx:(Math.random()-0.5)*130,vy:(Math.random()-0.5)*130,t:0.35,c:col});
  hud();
}
export function spawnShard(){
  /* Balanced rarity: ~80% blue, ~8% gold, ~6% green, ~6% orange. */
  var roll=Math.random();
  var type= roll<0.80 ? "blue" : (roll<0.88 ? "gold" : (roll<0.94 ? "green" : "orange"));
  G.shards.push({x:18+Math.random()*(GW-36),y:-14,r:9,vy:(75+Math.random()*55+G.wave*7)*G.speedMul,rot:Math.random()*3,type:type});
}
export function spawnStrike(){
  var near=Math.random()<0.55;
  var x= near ? G.px+(Math.random()-0.5)*170 : 30+Math.random()*(GW-60);
  x=Math.max(24,Math.min(GW-24,x));
  G.strikes.push({x:x,w:36,phase:"warn",t:Math.max(0.32,(0.9-G.wave*0.045)/Math.pow(G.speedMul,0.6))});
}
export function gameLoop(ts){
  if(!G.running) return;
  G.raf=requestAnimationFrame(gameLoop);
  if(G.paused){ drawGame(); return; }
  if(!G.lastTs) G.lastTs=ts;
  var dt=Math.min(0.033,(ts-G.lastTs)/1000); G.lastTs=ts;
  G.time+=dt; G.wave=Math.min(100,1+Math.floor(G.time/15));
  /* Speed never stops rising: +7% per wave and a steady +0.6%/s of survival. */
  G.speedMul=1+(G.wave-1)*0.07+G.time*0.006;
  if(G.wave!==G.lastWave){
    G.lastWave=G.wave; reportWave("storm",G.wave);
    addLog("GAME","Storm Protocol wave "+G.wave+" — speed now ×"+G.speedMul.toFixed(1)+".");
    if(G.wave>=100){ finishStormRun(true); drawGame(); return; }
  }
  if(G.invuln>0)G.invuln-=dt; if(G.dashCd>0)G.dashCd-=dt; if(G.dashT>0)G.dashT-=dt;
  if(G.freezeT>0)G.freezeT-=dt; if(G.x2T>0)G.x2T-=dt;
  if(G.comboT>0){ G.comboT-=dt; if(G.comboT<=0){ G.streak=0; G.mult=1; } }
  if(G.shake>0)G.shake=Math.max(0,G.shake-dt*26);
  var dx=0,dy=0;
  if(activeGame==="storm"){
    if(keys["arrowleft"]||keys["a"])dx-=1; if(keys["arrowright"]||keys["d"])dx+=1;
    if(keys["arrowup"]||keys["w"])dy-=1; if(keys["arrowdown"]||keys["s"])dy+=1;
  }
  var speed=225*Math.min(1.6,0.85+G.speedMul*0.15);
  if(dx||dy){ var m=Math.hypot(dx,dy); dx/=m; dy/=m; G.faceX=dx; G.faceY=dy;
    G.pvx+=(dx*speed-G.pvx)*Math.min(1,dt*10); G.pvy+=(dy*speed-G.pvy)*Math.min(1,dt*10);
  } else if(pointer.active&&activeGame==="storm"&&G.dashT<=0){
    /* Direct 1:1 tracking: the orb IS at the pointer this frame.
       No velocity cap, no lerp/smoothing — it never trails the hand. */
    var nx=Math.max(14,Math.min(GW-14,pointer.x)), ny=Math.max(14,Math.min(GH-14,pointer.y));
    var mvx=nx-G.px, mvy=ny-G.py, md=Math.hypot(mvx,mvy);
    if(md>1){ G.faceX=mvx/md; G.faceY=mvy/md; }
    G.pvx=dt>0?mvx/dt:0; G.pvy=dt>0?mvy/dt:0;
    G.px=nx; G.py=ny;
  } else {
    if(G.dashT<=0&&!(dx||dy)){ G.pvx*=Math.pow(0.0001,dt); G.pvy*=Math.pow(0.0001,dt); }
    G.px+=G.pvx*dt; G.py+=G.pvy*dt;
  }
  G.px=Math.max(14,Math.min(GW-14,G.px)); G.py=Math.max(14,Math.min(GH-14,G.py));
  if(G.dashT>0&&G.parts.length<90&&Math.random()<0.4) G.parts.push({x:G.px,y:G.py,vx:0,vy:0,t:0.22,c:"#ffd60a"});
  G.spawnT-=dt; if(G.spawnT<=0){ spawnShard(); G.spawnT=Math.max(0.3,0.85-G.wave*0.05)*(0.7+Math.random()*0.6)/Math.pow(G.speedMul,0.5); }
  if(G.freezeT<=0){ G.strikeT-=dt; if(G.strikeT<=0){ spawnStrike(); if(G.wave>=3&&Math.random()<0.4) spawnStrike(); G.strikeT=Math.max(0.7,2.1-G.wave*0.14)*(0.75+Math.random()*0.5)/Math.pow(G.speedMul,0.55); } }
  for(var i=G.shards.length-1;i>=0;i--){ var sh=G.shards[i]; sh.y+=sh.vy*dt; sh.rot+=dt*2;
    if(Math.hypot(sh.x-G.px,sh.y-G.py)<sh.r+15){ collect(sh); G.shards.splice(i,1); continue; }
    if(sh.y>GH+18) G.shards.splice(i,1);
  }
  if(G.freezeT<=0) for(var k=G.strikes.length-1;k>=0;k--){ var st=G.strikes[k]; st.t-=dt;
    if(st.phase==="warn"&&st.t<=0){ st.phase="hit"; st.t=0.22;
      if(Math.abs(G.px-st.x)<st.w/2+11) damage();
      if(!G.running) return;
    } else if(st.phase==="hit"&&st.t<=0){ G.strikes.splice(k,1); }
  }
  for(var p=G.parts.length-1;p>=0;p--){ var pt=G.parts[p]; pt.t-=dt; pt.x+=pt.vx*dt; pt.y+=pt.vy*dt; if(pt.t<=0)G.parts.splice(p,1); }
  G.hudT-=dt; if(G.hudT<=0){ G.hudT=0.15; hud(); }
  drawGame();
}
var bgCanvas=document.createElement("canvas"); bgCanvas.width=GW; bgCanvas.height=GH;
function paintBg(){ bgCanvas.width=GW; bgCanvas.height=GH; var b=bgCanvas.getContext("2d");
  var grad=b.createRadialGradient(GW/2,GH*0.35,60,GW/2,GH/2,GW*0.75);
  grad.addColorStop(0,"#141419"); grad.addColorStop(1,"#070708");
  b.fillStyle=grad; b.fillRect(0,0,GW,GH);
  b.strokeStyle="rgba(255,214,10,0.05)"; b.lineWidth=1; b.beginPath();
  for(var gx=0;gx<=GW;gx+=40){ b.moveTo(gx,0); b.lineTo(gx,GH); }
  for(var gy=0;gy<=GH;gy+=40){ b.moveTo(0,gy); b.lineTo(GW,gy); }
  b.stroke(); }
paintBg();
export function drawGame(){
  gtx.save();
  gtx.clearRect(0,0,GW,GH);
  if(G.shake>0) gtx.translate((Math.random()-0.5)*G.shake,(Math.random()-0.5)*G.shake);
  gtx.drawImage(bgCanvas,0,0,GW,GH);
  G.strikes.forEach(function(st){
    if(st.phase==="warn"){
      var blink=Math.sin(G.time*22)>-0.2;
      if(G.freezeT>0){ gtx.fillStyle="rgba(61,220,132,0.13)"; }
      else gtx.fillStyle= blink ? "rgba(255,90,90,0.16)" : "rgba(255,90,90,0.06)";
      gtx.fillRect(st.x-st.w/2,0,st.w,GH);
      gtx.fillStyle="#ff5a5a"; gtx.font="bold 15px monospace"; gtx.textAlign="center";
      gtx.fillText("!",st.x,22);
    } else {
      gtx.fillStyle="rgba(255,246,190,0.9)"; gtx.fillRect(st.x-3,0,6,GH);
      gtx.fillStyle="rgba(255,214,10,0.35)"; gtx.fillRect(st.x-st.w/2,0,st.w,GH);
      gtx.strokeStyle="#fff6be"; gtx.lineWidth=2; gtx.beginPath();
      var bx=st.x, by=0; gtx.moveTo(bx,0);
      while(by<GH){ by+=26+Math.random()*20; bx=st.x+(Math.random()-0.5)*16; gtx.lineTo(bx,by); }
      gtx.stroke();
    }
  });
  G.shards.forEach(function(sh){
    var sty=SHARD_STYLE[sh.type||"blue"];
    gtx.save(); gtx.translate(sh.x,sh.y);
    gtx.fillStyle=sty.fill; gtx.strokeStyle=sty.line; gtx.lineWidth=1.6;
    gtx.beginPath();
    if(sh.type==="gold"){
      gtx.rotate(sh.rot);
      for(var sp=0;sp<10;sp++){ var ang=-Math.PI/2+sp*Math.PI/5, rad= sp%2===0 ? sh.r+2 : (sh.r+2)*0.48; var sx=Math.cos(ang)*rad, sy=Math.sin(ang)*rad; if(sp===0) gtx.moveTo(sx,sy); else gtx.lineTo(sx,sy); }
      gtx.closePath();
    } else if(sh.type==="green"){
      for(var hx=0;hx<6;hx++){ var ha=hx*Math.PI/3+sh.rot*0.4; var hx2=Math.cos(ha)*(sh.r+1), hy2=Math.sin(ha)*(sh.r+1); if(hx===0) gtx.moveTo(hx2,hy2); else gtx.lineTo(hx2,hy2); }
      gtx.closePath();
    } else if(sh.type==="orange"){
      gtx.rotate(sh.rot*0.6);
      gtx.moveTo(0,-sh.r-1); gtx.lineTo(sh.r+1,sh.r); gtx.lineTo(-sh.r-1,sh.r); gtx.closePath();
    } else {
      gtx.rotate(sh.rot);
      gtx.moveTo(0,-sh.r); gtx.lineTo(sh.r,0); gtx.lineTo(0,sh.r); gtx.lineTo(-sh.r,0); gtx.closePath();
    }
    gtx.fill(); gtx.stroke();
    gtx.fillStyle=sty.line; gtx.font="bold 8px monospace"; gtx.textAlign="center"; gtx.fillText(sty.glyph,0,3);
    gtx.restore();
  });
  G.parts.forEach(function(pt){ gtx.globalAlpha=Math.max(0,pt.t*2.6); gtx.fillStyle=pt.c; gtx.fillRect(pt.x-2,pt.y-2,4,4); });
  gtx.globalAlpha=1;
  var blinkOff= G.invuln>0 && Math.sin(G.time*26)>0;
  if(!blinkOff){
    gtx.save();
    gtx.fillStyle= G.dashT>0 ? "rgba(255,214,10,0.30)" : "rgba(255,214,10,0.18)";
    gtx.beginPath(); gtx.arc(G.px,G.py,G.dashT>0?24:20,0,7); gtx.fill();
    gtx.fillStyle="#ffd60a"; gtx.beginPath(); gtx.arc(G.px,G.py,12,0,7); gtx.fill();
    gtx.fillStyle="#111"; gtx.beginPath(); gtx.arc(G.px,G.py,5.5,0,7); gtx.fill();
    gtx.strokeStyle= G.dashT>0 ? "#ffffff" : "#ffe95a"; gtx.lineWidth=2;
    gtx.beginPath(); gtx.arc(G.px,G.py,16,0,7); gtx.stroke();
    gtx.restore();
  }
  gtx.restore();
}
(function(){ var grad=gtx.createRadialGradient(GW/2,GH*0.35,60,GW/2,GH/2,GW*0.75); grad.addColorStop(0,"#141419"); grad.addColorStop(1,"#070708"); gtx.fillStyle=grad; gtx.fillRect(0,0,GW,GH);
  gtx.fillStyle="#ffd60a"; gtx.beginPath(); gtx.arc(GW/2,GH-70,12,0,7); gtx.fill();
  gtx.fillStyle="#111"; gtx.beginPath(); gtx.arc(GW/2,GH-70,5.5,0,7); gtx.fill(); })();
export function stormFitArena(){
  var phone=document.body.classList.contains("phone-in-game");
  var aspect=phone?window.innerWidth/Math.max(1,window.innerHeight):640/440;
  var area=640*440;
  GW=Math.round(Math.sqrt(area*aspect)); GH=Math.round(area/GW);
  gtx=fitCanvas(gc,GW,GH); paintBg();
  G.px=Math.max(14,Math.min(GW-14,G.px)); G.py=Math.max(14,Math.min(GH-14,G.py));
  gcRect=null; if(!G.running) drawGame();
}
window.addEventListener("resize",stormFitArena,{passive:true});
document.addEventListener("fullscreenchange",function(){ setTimeout(stormFitArena,60); });
hud();

$("gameStartBtn").addEventListener("click",startGame);
$("overlayBtn").addEventListener("click",function(){ if(G.paused) pauseGameToggle(); else startGame(); });
$("gamePauseBtn").addEventListener("click",pauseGameToggle);
$("dashBtn").addEventListener("click",function(){ tryDash(); });
$("dashBtn").addEventListener("touchstart",function(e){ e.preventDefault(); tryDash(); },{passive:false});

var gcRect=null;
function refreshGcRect(){ gcRect=gc.getBoundingClientRect(); }
window.addEventListener("resize",refreshGcRect,{passive:true});
window.addEventListener("scroll",refreshGcRect,{passive:true});
export function canvasPos(e){
  if(!gcRect) refreshGcRect();
  var cx=(e.touches&&e.touches[0])?e.touches[0].clientX:e.clientX;
  var cy=(e.touches&&e.touches[0])?e.touches[0].clientY:e.clientY;
  return {x:(cx-gcRect.left)*GW/gcRect.width, y:(cy-gcRect.top)*GH/gcRect.height};
}
function pointerTrack(e){
  var ev=e;
  if(e.getCoalescedEvents){ var list=e.getCoalescedEvents(); if(list&&list.length) ev=list[list.length-1]; }
  var p=canvasPos(ev); pointer.x=p.x; pointer.y=p.y;
  /* Same-frame 1:1 position: orb at the hand before the next rAF draw. */
  if(G.running&&!G.paused&&G.dashT<=0){
    var nx=Math.max(14,Math.min(GW-14,p.x)), ny=Math.max(14,Math.min(GH-14,p.y));
    var mvx=nx-G.px, mvy=ny-G.py, md=Math.hypot(mvx,mvy);
    if(md>1){ G.faceX=mvx/md; G.faceY=mvy/md; }
    G.px=nx; G.py=ny;
  }
}
gc.addEventListener("pointerdown",function(e){ if(activeGame!=="storm"||!G.running||G.paused)return; refreshGcRect(); pointer.active=true; pointerTrack(e); try{gc.setPointerCapture(e.pointerId);}catch(err){} },{passive:true});
gc.addEventListener("pointermove",function(e){ if(!pointer.active)return; pointerTrack(e); },{passive:true});
export function pointerEnd(){ pointer.active=false; }
gc.addEventListener("pointerup",pointerEnd);
gc.addEventListener("pointercancel",pointerEnd);
