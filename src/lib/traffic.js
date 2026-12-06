import { $, fmt, reduced } from './dom.js';
// Simulated world attack traffic map/feed (educational demo, not live data).

import { CITIES, ATK_TYPES } from '../data/hacksideStats.js';
import { WORLD_DOTS, WORLD_DOTS_MAX } from '../data/worldDots.js';
import { darkOpen } from './hackside.js';
import { fitCanvas } from './canvas.js';
/* ---------- Simulated world attack traffic ---------- */
export let wm={running:false,raf:0,feedTimer:null,arcs:[],dots:[],total:0,perMin:214,country:{},types:{},visible:true,lastSpawn:0};
export function lonX(lon){ return (lon+180)/360*800; }
export function latY(lat){ return (90-lat)/180*400; }
/* Land shape: real continent dot grid precomputed with dotted-map
   (MIT licence, github.com/NTag/dotted-map) — replaces the old
   hand-drawn ellipse blobs that made continents look wrong. */
(function buildDots(){
  var sx=800/WORLD_DOTS_MAX[0], sy=400/WORLD_DOTS_MAX[1];
  WORLD_DOTS.forEach(function(row){
    row[1].forEach(function(x2){ wm.dots.push({x:x2*sx, y:row[0]*sy}); });
  });
})();
export let wctx=fitCanvas($("worldCanvas"),800,400);
export function drawWorld(now){
  wctx.clearRect(0,0,800,400);
  wctx.fillStyle="#030303"; wctx.fillRect(0,0,800,400);
  wctx.strokeStyle="rgba(255,60,40,.07)"; wctx.lineWidth=1; wctx.beginPath();
  for(var gx=0;gx<=800;gx+=66.7){ wctx.moveTo(gx,0); wctx.lineTo(gx,400); }
  for(var gy=0;gy<=400;gy+=66.7){ wctx.moveTo(0,gy); wctx.lineTo(800,gy); }
  wctx.stroke();
  wctx.fillStyle="rgba(214,120,100,.42)";
  wm.dots.forEach(function(d){ wctx.beginPath(); wctx.arc(d.x,d.y,1.7,0,7); wctx.fill(); });
  wm.arcs=wm.arcs.filter(function(a){ return a.t<=1; });
  wm.arcs.forEach(function(a){
    var A=CITIES[a.a], Bc=CITIES[a.b];
    var x1=lonX(A.lon), y1=latY(A.lat), x2=lonX(Bc.lon), y2=latY(Bc.lat);
    var mx=(x1+x2)/2, my=Math.min(y1,y2)-Math.abs(x2-x1)*0.22-24;
    wctx.strokeStyle="rgba(255,42,26,.35)"; wctx.lineWidth=1.2; wctx.beginPath();
    wctx.moveTo(x1,y1); wctx.quadraticCurveTo(mx,my,x2,y2); wctx.stroke();
    var t=a.t, ix=(1-t)*(1-t)*x1+2*(1-t)*t*mx+t*t*x2, iy=(1-t)*(1-t)*y1+2*(1-t)*t*my+t*t*y2;
    wctx.fillStyle="#ff3b2a"; wctx.beginPath(); wctx.arc(ix,iy,3,0,7); wctx.fill();
    wctx.fillStyle="rgba(61,220,132,.9)"; wctx.beginPath(); wctx.arc(x1,y1,2.4,0,7); wctx.fill();
    var pulse=(now/600)%1;
    wctx.strokeStyle="rgba(255,42,26,"+(0.7*(1-pulse))+")"; wctx.beginPath(); wctx.arc(x2,y2,3+pulse*9,0,7); wctx.stroke();
    if(!reduced) a.t+=a.sp/60;
  });
  CITIES.forEach(function(ct){
    var x=lonX(ct.lon), y=latY(ct.lat);
    wctx.fillStyle="#ffd9d4"; wctx.beginPath(); wctx.arc(x,y,2,0,7); wctx.fill();
  });
  wctx.font="9px 'JetBrains Mono',monospace"; wctx.fillStyle="rgba(255,180,168,.75)";
  ["Casablanca","New York","London","Tokyo","São Paulo","Sydney"].forEach(function(nm){
    for(var i=0;i<CITIES.length;i++) if(CITIES[i].n===nm){ wctx.fillText(nm.toUpperCase(),lonX(CITIES[i].lon)+6,latY(CITIES[i].lat)-6); break; }
  });
  $("dsArcs").textContent=wm.arcs.length;
}
export function wmLoop(ts){
  if(!wm.running) return;
  wm.raf=requestAnimationFrame(wmLoop);
  if(!darkOpen||document.hidden||!wm.visible) return;
  if(ts-wm.lastSpawn>1100&&wm.arcs.length<7){ wm.lastSpawn=ts; spawnArc(); }
  drawWorld(ts);
}
export function spawnArc(){
  var a=Math.floor(Math.random()*CITIES.length), b;
  do{ b=Math.floor(Math.random()*CITIES.length); }while(b===a);
  wm.arcs.push({a:a,b:b,t:0,sp:0.35+Math.random()*0.4});
}
export function fakeIp(){ return (20+Math.floor(Math.random()*200))+"."+Math.floor(Math.random()*256)+"."+Math.floor(Math.random()*256)+"."+Math.floor(Math.random()*256); }
export function feedEvent(){
  if(!darkOpen) return;
  var a=Math.floor(Math.random()*CITIES.length), b;
  do{ b=Math.floor(Math.random()*CITIES.length); }while(b===a);
  var type=ATK_TYPES[Math.floor(Math.random()*ATK_TYPES.length)];
  wm.total++; wm.perMin=Math.max(90,Math.min(640,wm.perMin+Math.floor(Math.random()*41)-20));
  wm.country[CITIES[b].c]=(wm.country[CITIES[b].c]||0)+1;
  wm.types[type]=(wm.types[type]||0)+1;
  if(wm.arcs.length<7) wm.arcs.push({a:a,b:b,t:0,sp:0.35+Math.random()*0.4});
  var feed=$("attackFeed"); if(!feed) return;
  var line=document.createElement("div");
  var time=new Date(); var hh=("0"+time.getHours()).slice(-2)+":"+("0"+time.getMinutes()).slice(-2)+":"+("0"+time.getSeconds()).slice(-2);
  line.innerHTML='<span class="ft">'+hh+'</span> <span class="ft">['+type+']</span> '+CITIES[a].n+' → '+CITIES[b].n+' <span class="fg">src '+fakeIp()+'</span> · SIM';
  feed.insertBefore(line,feed.firstChild);
  while(feed.children.length>7) feed.removeChild(feed.lastChild);
  $("dsTotal").textContent=fmt(wm.total);
  $("dsPerMin").textContent=wm.perMin;
  function topList(obj,elId,label){
    var arr=[]; for(var k in obj) arr.push([k,obj[k]]);
    arr.sort(function(x,y){ return y[1]-x[1]; }); arr=arr.slice(0,3);
    var html="<b>"+label+"</b><br>";
    arr.forEach(function(p,i){ html+=(i+1)+". "+p[0]+" — "+p[1]+"<br>"; });
    $(elId).innerHTML=html||("<b>"+label+"</b><br>—");
    return arr.length?arr[0][0]:"—";
  }
  $("dsTopTarget").textContent=topList(wm.country,"dsTopCountries","TOP TARGETED COUNTRIES (SIM)");
  topList(wm.types,"dsTopTypes","ATTACK TYPES (SIM)");
}
export function startWorld(){
  if(wm.running) return; wm.running=true;
  if(reduced){ for(var i=0;i<5;i++){ spawnArc(); wm.arcs[i].t=Math.random()*0.8; } drawWorld(performance.now()); }
  else wm.raf=requestAnimationFrame(wmLoop);
  feedEvent();
  wm.feedTimer=setInterval(feedEvent, reduced?4000:1500);
}
export function stopWorld(){
  wm.running=false; cancelAnimationFrame(wm.raf);
  if(wm.feedTimer){ clearInterval(wm.feedTimer); wm.feedTimer=null; }
}
if("IntersectionObserver" in window){
  new IntersectionObserver(function(es){ es.forEach(function(e){ wm.visible=e.isIntersecting; }); },{threshold:0.05}).observe($("worldCanvas"));
}
document.addEventListener("visibilitychange",function(){ if(!document.hidden&&darkOpen&&wm.running&&reduced) drawWorld(performance.now()); });
