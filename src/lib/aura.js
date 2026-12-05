import { $, reduced } from './dom.js';
// Storm aura canvas FX around the circular portrait.

/* ================================================================
   STORM AURA — canvas FX around the circular portrait (replaces the
   old electric frame Mad called childish). Draws, all OUTSIDE the
   photo so the face stays fully visible:
   · rising ember/spark particles drifting up and fading,
   · a slow rotating broken energy ring just outside the border,
   · a soft breathing glow, and a rare, subtle lightning flicker
     (a quick thin arc flash in the aura, never over the face).
   SHADOW PROTOCOL: aura turns darker/redder, embers rise faster,
   the ring spins quicker and flickers come more often.
   Pauses off-screen / tab hidden. Reduced motion: one static frame.
   ================================================================ */
(function(){
  var cv=$("avatarFx"); if(!cv||!cv.getContext) return;
  var cx=cv.getContext("2d");
  var size=0, dpr=1, visible=true, rafId=null, lastTs=0;
  var ringRot=0, embers=[], nextFlick=0, flickUntil=0, flickSeed=0;
  var i;
  for(i=0;i<26;i++) embers.push({a:Math.random()*6.283,r:0.52+Math.random()*0.30,y:Math.random(),sp:.10+Math.random()*.22,sz:1+Math.random()*1.8,drift:(Math.random()-.5)*.3});
  function resize(){
    var w=cv.clientWidth; if(!w) return;
    dpr=Math.min(2,window.devicePixelRatio||1); size=w;
    cv.width=Math.round(w*dpr); cv.height=Math.round(w*dpr);
    cx.setTransform(dpr,0,0,dpr,0,0);
  }
  resize(); window.addEventListener("resize",resize);
  function draw(now,dt){
    var shadow=document.body.classList.contains("shadow-mode");
    cx.clearRect(0,0,size,size);
    var cc=size/2, R=size*0.335; /* portrait circle radius in canvas space */
    var t=now/1000;
    /* soft outer glow */
    var pulse=0.82+0.18*Math.sin(t*(shadow?2.2:1.1));
    var glow=cx.createRadialGradient(cc,cc,R*0.9,cc,cc,R*1.52);
    if(shadow){ glow.addColorStop(0,"rgba(255,32,16,"+(0.20*pulse)+")"); glow.addColorStop(0.55,"rgba(140,8,4,"+(0.10*pulse)+")"); glow.addColorStop(1,"rgba(80,0,0,0)"); }
    else { glow.addColorStop(0,"rgba(255,214,10,"+(0.16*pulse)+")"); glow.addColorStop(0.55,"rgba(255,180,40,"+(0.07*pulse)+")"); glow.addColorStop(1,"rgba(255,180,40,0)"); }
    cx.fillStyle=glow; cx.beginPath(); cx.arc(cc,cc,R*1.52,0,6.29); cx.fill();
    /* rotating broken energy ring */
    ringRot+=dt*(shadow?0.55:0.16);
    cx.save(); cx.translate(cc,cc); cx.rotate(ringRot);
    var segs=[[0,1.15],[1.7,0.5],[2.6,1.5],[4.6,0.65],[5.5,0.42]];
    segs.forEach(function(sg,k){
      cx.beginPath(); cx.arc(0,0,R+9+((k%2)?2:0),sg[0],sg[0]+sg[1]);
      cx.strokeStyle= shadow ? "rgba(255,70,50,"+(0.5-0.06*k)+")" : "rgba(255,220,90,"+(0.55-0.06*k)+")";
      cx.lineWidth=k===0?2.2:1.4; cx.stroke();
    });
    cx.restore();
    /* second counter-rotating faint ring */
    cx.save(); cx.translate(cc,cc); cx.rotate(-ringRot*0.6);
    cx.beginPath(); cx.arc(0,0,R+16,0.4,1.5); cx.strokeStyle=shadow?"rgba(255,120,100,.22)":"rgba(255,255,255,.20)"; cx.lineWidth=1; cx.stroke();
    cx.beginPath(); cx.arc(0,0,R+16,3.4,4.4); cx.strokeStyle=shadow?"rgba(255,120,100,.16)":"rgba(255,230,140,.18)"; cx.stroke();
    cx.restore();
    /* rising embers */
    embers.forEach(function(e){
      e.y-=dt*e.sp*(shadow?1.9:1);
      e.a+=dt*e.drift*0.4;
      if(e.y<0){ e.y=1; e.a=Math.random()*6.283; e.r=0.52+Math.random()*0.30; }
      var rad=R*(1.02+e.r*0.45), ex=cc+Math.cos(e.a)*rad, ey=cc+ (e.y-0.5)*size*0.78 + Math.sin(e.a)*rad*0.16;
      var fade=Math.sin(e.y*Math.PI);
      cx.beginPath(); cx.arc(ex,ey,e.sz,0,6.29);
      cx.fillStyle= shadow ? "rgba(255,90,60,"+(0.75*fade)+")" : "rgba(255,214,90,"+(0.8*fade)+")";
      cx.fill();
      cx.beginPath(); cx.arc(ex,ey,e.sz*0.45,0,6.29); cx.fillStyle="rgba(255,255,255,"+(0.85*fade)+")"; cx.fill();
    });
    /* subtle lightning flicker inside the aura */
    if(now>=nextFlick){ flickUntil=now+(shadow?150:110); flickSeed=Math.random()*6.283; nextFlick=now+(shadow?1400+Math.random()*2200:3800+Math.random()*4200); }
    if(now<flickUntil){
      var fa=flickSeed, a0=fa, a1=fa+0.55+Math.random()*0.3, steps=6;
      cx.beginPath();
      for(var k=0;k<=steps;k++){
        var ang=a0+(a1-a0)*k/steps, rr=R+13+((k%2)?(Math.random()*7-3.5):0);
        var px=cc+Math.cos(ang)*rr, py=cc+Math.sin(ang)*rr;
        if(k===0) cx.moveTo(px,py); else cx.lineTo(px,py);
      }
      cx.strokeStyle=shadow?"rgba(255,160,140,.85)":"rgba(240,252,255,.8)"; cx.lineWidth=1.3; cx.stroke();
      cx.strokeStyle=shadow?"rgba(255,40,20,.3)":"rgba(255,214,10,.28)"; cx.lineWidth=3; cx.stroke();
    }
  }
  function drawStatic(){
    resize(); if(!size) return;
    draw(1200,0.016);
  }
  function loop(ts){
    rafId=null;
    if(!visible||document.hidden||reduced||document.body.classList.contains("storm-playing")){ if(visible&&!document.hidden&&!reduced) rafId=requestAnimationFrame(loop); return; }
    var dt=Math.min(0.05,lastTs?(ts-lastTs)/1000:0.016); lastTs=ts;
    draw(ts,dt);
    rafId=requestAnimationFrame(loop);
  }
  function kick(){ if(reduced){ drawStatic(); return; } if(!rafId&&visible&&!document.hidden){ lastTs=0; rafId=requestAnimationFrame(loop); } }
  if("IntersectionObserver" in window){
    new IntersectionObserver(function(entries){ entries.forEach(function(e){ visible=e.isIntersecting; if(visible) kick(); }); },{threshold:0.05}).observe(cv);
  }
  document.addEventListener("visibilitychange",function(){ if(!document.hidden) kick(); });
  window.addEventListener("resize",function(){ if(reduced) drawStatic(); });
  kick();
})();
