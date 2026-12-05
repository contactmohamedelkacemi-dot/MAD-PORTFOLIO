import { $, started } from './dom.js';
// Shared keyboard controls + performance/media fallbacks. Touch controls live in each game module.

import { activeGame } from './arcade.js';
import { G, keys, tryDash, pauseGameToggle } from './games/stormProtocol.js';
import { debugPause } from './games/debugRush.js';
import { breakerPause } from './games/codeBreaker.js';
import { reflexPause } from './games/lightningReflex.js';
import { S, snakeSetDir, snakePause } from './games/shardSnake.js';
/* ---------- Shared keyboard ---------- */
window.addEventListener("keydown",function(e){
  var k=e.key.toLowerCase();
  if(activeGame==="snake"&&S.running&&!S.paused){
    if(["arrowleft","arrowright","arrowup","arrowdown"].indexOf(k)>=0) e.preventDefault();
    if(k==="arrowleft"||k==="a")snakeSetDir(-1,0);
    else if(k==="arrowright"||k==="d")snakeSetDir(1,0);
    else if(k==="arrowup"||k==="w")snakeSetDir(0,-1);
    else if(k==="arrowdown"||k==="s")snakeSetDir(0,1);
    if(k==="p"||k==="escape") snakePause(false);
    return;
  }
  if(["arrowleft","arrowright","arrowup","arrowdown"," "].indexOf(k)>=0 && G.running && !G.paused && activeGame==="storm") e.preventDefault();
  keys[k]=true;
  if(k===" "&&activeGame==="storm"){ tryDash(); }
  if((k==="p"||k==="escape")&&G.running&&activeGame==="storm") pauseGameToggle();
});
window.addEventListener("keyup",function(e){ keys[e.key.toLowerCase()]=false; });

/* ---------- Performance & media fallbacks ----------
   Heavy background media must never make a phone janky or leave a
   dead page: the storm video pauses while the tab is hidden, the
   electric portrait frame pauses while it is scrolled off-screen,
   and if the video cannot load at all the wrap falls back to a
   static storm gradient — the lobby stays fully usable either way. */
document.addEventListener("visibilitychange",function(){
  var v=$("stormVideo"); if(!v) return;
  if(document.hidden){ if(!v.paused) v.pause(); }
  else if(started){ var p=v.play(); if(p&&p.catch) p.catch(function(){}); }
});
(function(){
  var v=$("stormVideo"); if(!v) return;
  var fail=function(){ document.body.classList.add("no-video"); };
  v.addEventListener("error",fail,true);
  var src=v.querySelector("source"); if(src) src.addEventListener("error",fail);
})();

// Pause every running arcade game when the tab/app is hidden.
document.addEventListener("visibilitychange",function(){
  if(!document.hidden) return;
  if(G.running&&!G.paused) pauseGameToggle();
  debugPause(true); breakerPause(true); reflexPause(true); snakePause(true);
});
