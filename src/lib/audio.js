import { $ } from './dom.js';
// Background music + WebAudio sound effects.

import { addLog } from './sessionLog.js';
/* ---------- Music (original track, starts on entry at volume 0.5) ---------- */
export let music=$("music"); music.volume=0.5; var musicOn=false;
export function setMusicUI(){
  $("musicIconPause").style.display = musicOn ? "block" : "none";
  $("musicIconPlay").style.display = musicOn ? "none" : "block";
  $("musicState").textContent = musicOn ? "MUSIC ON" : "MUSIC OFF";
  $("musicBtn").setAttribute("aria-label", musicOn ? "Pause background music" : "Play background music");
  $("musicBtn").setAttribute("aria-pressed", musicOn ? "true" : "false");
}
export function playMusic(){ var p=music.play(); if(p&&p.catch) p.catch(function(){}); musicOn=true; setMusicUI(); }
export function pauseMusic(){ music.pause(); musicOn=false; setMusicUI(); }
$("musicBtn").addEventListener("click",function(){
  if(musicOn){ pauseMusic(); addLog("SYSTEM","Background music paused."); }
  else { playMusic(); addLog("SYSTEM","Background music resumed."); }
});
setMusicUI();

/* ---------- Sound effects (WebAudio, only after entry, only while music is on) ---------- */
export let actx=null;
export function ensureAudio(){ try{ if(!actx){ var AC=window.AudioContext||window.webkitAudioContext; if(AC) actx=new AC(); } if(actx&&actx.state==="suspended") actx.resume(); }catch(e){} }
export function blip(freq,dur,type,vol){
  if(!musicOn||!actx) return;
  try{
    var o=actx.createOscillator(), g=actx.createGain();
    o.type=type||"sine"; o.frequency.value=freq;
    g.gain.setValueAtTime(vol||0.06, actx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime+(dur||0.09));
    o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime+(dur||0.09)+0.02);
  }catch(e){}
}
