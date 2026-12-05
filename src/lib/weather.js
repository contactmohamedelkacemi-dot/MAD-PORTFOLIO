import { $, reduced, started } from './dom.js';
// Weather overlay (storm video always stays underneath) + BACKGROUND control.
import { unlock } from './core.js';
import { addLog } from './sessionLog.js';
/* ---------- Weather overlay (the storm video always stays underneath) ---------- */
let weatherChanges=0;
export let canvas=$("fx"), ctx=canvas.getContext("2d"), W=0,H=0, drops=[], stars=[], fxRunning=false;
export function resizeFx(){ W=canvas.width=window.innerWidth; H=canvas.height=window.innerHeight;
  drops=[]; for(var i=0;i<Math.min(120, Math.floor(W/10));i++) drops.push({x:Math.random()*W,y:Math.random()*H,l:10+Math.random()*14,s:10+Math.random()*9});
  stars=[]; for(var j=0;j<80;j++) stars.push({x:Math.random()*W,y:Math.random()*H*.75,r:Math.random()*1.3+.3});
}
window.addEventListener("resize",resizeFx); resizeFx();
export function drawFx(){
  if(document.body.classList.contains("storm-playing")){ if(!reduced) requestAnimationFrame(drawFx); return; }
  var mode=document.body.dataset.weather;
  ctx.clearRect(0,0,W,H);
  if(mode==="night"){
    ctx.fillStyle="#ffd60a";
    stars.forEach(function(s){ ctx.globalAlpha=.55; ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,7); ctx.fill(); });
    ctx.globalAlpha=1;
  } else if(mode==="rain"){
    ctx.strokeStyle="rgba(190,210,235,.4)"; ctx.lineWidth=1; ctx.beginPath();
    drops.forEach(function(d){ ctx.moveTo(d.x,d.y); ctx.lineTo(d.x-2,d.y+d.l); d.y+=d.s; d.x-=1; if(d.y>H){d.y=-20;d.x=Math.random()*W;} });
    ctx.stroke();
  }
  if(!reduced) requestAnimationFrame(drawFx); else fxRunning=false;
}
export function startWeatherFx(){ if(fxRunning) return; fxRunning=true; drawFx(); scheduleLightning(); }
export function scheduleLightning(){
  if(reduced) return;
  setTimeout(function(){
    if(document.body.dataset.weather==="storm" && started){
      var f=$("flash"); f.style.opacity="0.13"; setTimeout(function(){f.style.opacity="0"},110);
      setTimeout(function(){ if(document.body.dataset.weather==="storm"){ f.style.opacity="0.08"; setTimeout(function(){f.style.opacity="0"},90);} },190);
    }
    scheduleLightning();
  }, 8000+Math.random()*8000);
}
document.querySelectorAll("[data-weather-btn]").forEach(function(btn){
  btn.addEventListener("click",function(){
    document.querySelectorAll("[data-weather-btn]").forEach(function(b){b.classList.remove("active")});
    btn.classList.add("active");
    var w=btn.dataset.weatherBtn; document.body.dataset.weather=w;
    if(reduced||started) drawFx();
    weatherChanges++;
    addLog("SYSTEM","Background set to "+w.toUpperCase()+" — the storm video stays underneath, as it should.");
    if(weatherChanges>=2) unlock("weather","Weather Control","Changed the background twice. It is your lobby too, apparently.");
  });
});
