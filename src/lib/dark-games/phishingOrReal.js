import { $, fmt } from '../dom.js';
// Phishing or Real engine — stacked full-width choices on phone.
import { save, unlock } from '../core.js';
import { toast } from '../terminal.js';
import { addLog } from '../sessionLog.js';
import { blip, ensureAudio } from '../audio.js';
import { darkAward, darkOpen, darkActive } from '../hackside.js';
import { PHISH_DATA } from '../../data/phishingData.js';
/* ---------- Dark game 2 · PHISHING OR REAL ---------- */
export let PH={running:false,order:[],idx:0,score:0,streak:0,lives:3,correct:0,timer:null,remain:0,limit:15,answered:true};
export function phHud(){
  $("phScore").textContent=PH.score; $("phBest").textContent=Math.max(save.dark.phish.best,PH.score);
  $("phRound").textContent=PH.running?(PH.idx+1)+" / 10":"—"; $("phStreak").textContent=PH.streak;
  var pips=$("phLives").children; for(var i=0;i<pips.length;i++) pips[i].className=i<PH.lives?"":"off";
}
export function phStopTimer(){ if(PH.timer){ clearInterval(PH.timer); PH.timer=null; } }
export function esc(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/\n/g,"<br>"); }
export function phShow(){
  var m=PHISH_DATA[PH.order[PH.idx]];
  $("phCard").innerHTML='<div class="mh">FROM: <b>'+esc(m.name)+'</b> &lt;'+esc(m.addr)+'&gt;<br>SUBJECT: <b>'+esc(m.subj)+'</b></div>'+esc(m.body);
  PH.limit=Math.max(8,15-PH.idx*0.7); PH.remain=PH.limit; PH.answered=false;
  $("phBtnPhish").disabled=false; $("phBtnLegit").disabled=false;
  $("phStatus").innerHTML="Round "+(PH.idx+1)+" of 10 — phish or legit? Check the <b>domain</b>, the <b>link</b>, and the <b>urgency</b>.";
  phStopTimer();
  PH.timer=setInterval(function(){
    PH.remain-=0.1;
    $("phTimerBar").style.width=Math.max(0,PH.remain/PH.limit*100)+"%";
    if(PH.remain<=0){ phAnswer(null); }
  },100);
  phHud();
}
export function phAnswer(guess){
  if(!PH.running||PH.answered) return;
  PH.answered=true; phStopTimer();
  $("phBtnPhish").disabled=true; $("phBtnLegit").disabled=true;
  var m=PHISH_DATA[PH.order[PH.idx]];
  var right=guess!==null&&((guess==="phish")===m.phish);
  if(right){
    var bonus=Math.round(PH.remain*4); PH.score+=100+bonus; PH.streak++; PH.correct++;
    $("phStatus").innerHTML="<b style='color:var(--green)'>CORRECT — "+(m.phish?"that was PHISHING.":"that was LEGIT.")+"</b> +"+(100+bonus)+" points.<br>"+m.why;
    blip(720,0.09,"triangle",0.05);
  } else {
    PH.lives--; PH.streak=0;
    $("phStatus").innerHTML="<b style='color:#ff5a4a'>"+(guess===null?"TOO SLOW — the timer beat you.":"WRONG — "+(m.phish?"that was PHISHING.":"that was LEGIT."))+"</b><br>"+m.why;
    blip(140,0.2,"sawtooth",0.05);
  }
  phHud();
  PH.idx++;
  if(PH.lives<=0){ phFinish(false); return; }
  if(PH.idx>=10){ phFinish(true); return; }
  setTimeout(function(){ if(PH.running&&darkOpen&&darkActive==="phish") phShow(); },2600);
}
export function phFinish(won){
  PH.running=false; phStopTimer();
  $("phBtnPhish").disabled=true; $("phBtnLegit").disabled=true;
  $("phStatus").innerHTML=won?"<b style='color:var(--green)'>INBOX CLEARED.</b> "+PH.correct+"/10 correct · final score "+PH.score+". You read domains, not logos — that is the whole skill.":"<b style='color:#ff5a4a'>COMPROMISED.</b> "+PH.correct+" correct before the shields fell · score "+PH.score+". Slow down, check the domain, and never log in from a link.";
  if(PH.correct>=8) unlock("phish_spotter","Phish Spotter","Called at least 8 of 10 messages correctly in Phishing or Real.");
  darkAward("phish",PH.score,PH.correct,won);
  $("phStartBtn").textContent="PLAY AGAIN"; phHud();
  blip(won?880:150,0.25,won?"triangle":"sawtooth",0.05);
}
export function phStart(){
  ensureAudio();
  PH.order=PHISH_DATA.map(function(_,i){ return i; });
  for(var i=PH.order.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=PH.order[i]; PH.order[i]=PH.order[j]; PH.order[j]=t; }
  PH.running=true; PH.idx=0; PH.score=0; PH.streak=0; PH.lives=3; PH.correct=0;
  $("phStartBtn").textContent="RESTART";
  addLog("GAME","DARKSIDE · Phishing or Real started. Trust domains, not logos.");
  phShow();
}
$("phStartBtn").addEventListener("click",phStart);
$("phRestartBtn").addEventListener("click",phStart);
$("phBtnPhish").addEventListener("click",function(){ phAnswer("phish"); });
$("phBtnLegit").addEventListener("click",function(){ phAnswer("legit"); });
phHud();
