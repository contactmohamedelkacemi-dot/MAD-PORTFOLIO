import { $, fmt } from '../dom.js';
// Firewall Defender engine — defence choices stack full-width on phone.
import { save, unlock } from '../core.js';
import { toast } from '../terminal.js';
import { addLog } from '../sessionLog.js';
import { blip, ensureAudio } from '../audio.js';
import { darkAward, darkOpen, darkActive } from '../hackside.js';
import { PACKETS, DEF_NAMES } from '../../data/firewallData.js';
/* ---------- Dark game 3 · FIREWALL DEFENDER ---------- */
export let FW={running:false,paused:false,score:0,wave:1,blocked:0,integrity:100,pkt:null,timer:null,remain:0,limit:9,between:false};
export function fwHud(){
  $("fwScore").textContent=FW.score; $("fwBest").textContent=Math.max(save.dark.fw.best,FW.score);
  $("fwWave").textContent=FW.wave; $("fwBlocked").textContent=FW.blocked; $("fwIntegrity").textContent=Math.max(0,Math.round(FW.integrity))+"%";
}
export function fwStopTimer(){ if(FW.timer){ clearInterval(FW.timer); FW.timer=null; } }
export function fwSpawn(){
  if(!FW.running||FW.paused) return;
  FW.between=false;
  var roll=Math.random();
  var idx= roll<0.24 ? 5 : Math.floor(Math.random()*(PACKETS.length-1));
  if(Math.random()<0.2) idx=5;
  FW.pkt=PACKETS[idx];
  FW.limit=Math.max(4.2,9-FW.wave*0.4); FW.remain=FW.limit;
  $("fwPacket").innerHTML="<b>"+FW.pkt.t+"</b> · src "+fakeIp()+"<br>"+FW.pkt.desc;
  $("fwStatus").textContent="Choose the matching defence before the breach bar fills.";
  fwStopTimer();
  FW.timer=setInterval(function(){
    FW.remain-=0.1;
    $("fwBreachBar").style.width=Math.min(100,(1-FW.remain/FW.limit)*100)+"%";
    if(FW.remain<=0) fwResolve(null);
  },100);
  fwHud();
}
export function fwResolve(choice){
  if(!FW.running||FW.between||!FW.pkt) return;
  FW.between=true; fwStopTimer(); $("fwBreachBar").style.width="0";
  var pkt=FW.pkt; FW.pkt=null;
  if(choice===pkt.def){
    FW.blocked++; FW.score+=80+FW.wave*5;
    $("fwStatus").innerHTML="<b style='color:var(--green)'>"+(pkt.def==="allow"?"ALLOWED — correctly.":"BLOCKED.")+"</b> "+pkt.tip;
    blip(700,0.08,"triangle",0.05);
    if(FW.blocked>=30){ fwFinish(true); return; }
  } else {
    var dmg= choice===null?18:(pkt.def==="allow"?12:20);
    FW.integrity-=dmg;
    $("fwStatus").innerHTML="<b style='color:#ff5a4a'>"+(choice===null?"BREACH — no defence in time.":"WRONG TOOL — the answer was "+DEF_NAMES[pkt.def]+".")+"</b> Integrity −"+dmg+"%. "+pkt.tip;
    blip(130,0.2,"sawtooth",0.05);
    if(FW.integrity<=0){ fwFinish(false); return; }
  }
  FW.wave=1+Math.floor(FW.blocked/4);
  fwHud();
  setTimeout(function(){ if(FW.running&&!FW.paused&&darkOpen) fwSpawn(); },1500);
}
export function fwFinish(won){
  FW.running=false; fwStopTimer(); $("fwPauseBtn").disabled=true;
  $("fwPacket").innerHTML=won?"<b>THE LINE HELD</b><br>30 attacks handled and the service never went down.":"<b>SYSTEM COMPROMISED</b><br>Integrity hit zero on wave "+FW.wave+". The packets keep coming in real life too — the defence has to be automatic, not heroic.";
  $("fwStatus").innerHTML=won?"<b style='color:var(--green)'>HELD.</b> Final score "+FW.score+". Layered defences win: each attack met the tool built for it.":"<b style='color:#ff5a4a'>DOWN.</b> Final score "+FW.score+" · blocked "+FW.blocked+". Read the packet, match the tool.";
  if(won) unlock("fw_guardian","Firewall Guardian","Held the line — blocked 30 attacks in Firewall Defender.");
  darkAward("fw",FW.score,FW.wave,won);
  $("fwStartBtn").textContent="DEFEND AGAIN"; fwHud();
  blip(won?880:150,0.25,won?"triangle":"sawtooth",0.05);
}
export function fwStart(){
  ensureAudio(); fwStopTimer();
  FW.running=true; FW.paused=false; FW.score=0; FW.wave=1; FW.blocked=0; FW.integrity=100;
  $("fwStartBtn").textContent="RESTART DEFENCE"; $("fwPauseBtn").disabled=false; $("fwPauseBtn").textContent="PAUSE";
  addLog("GAME","DARKSIDE · Firewall Defender started. Read the packet, match the tool.");
  fwHud(); fwSpawn();
}
document.querySelectorAll("#fwDefs [data-def]").forEach(function(b){
  b.addEventListener("click",function(){ if(FW.running&&!FW.paused) fwResolve(b.dataset.def); });
});
$("fwStartBtn").addEventListener("click",fwStart);
$("fwPauseBtn").addEventListener("click",function(){
  if(!FW.running) return;
  FW.paused=!FW.paused;
  this.textContent=FW.paused?"RESUME":"PAUSE";
  if(FW.paused){ fwStopTimer(); $("fwStatus").textContent="Paused — the packet waits with you."; }
  else if(FW.pkt){ /* resume current packet with a fresh window */
    FW.remain=FW.limit; fwStopTimer();
    FW.timer=setInterval(function(){ FW.remain-=0.1; $("fwBreachBar").style.width=Math.min(100,(1-FW.remain/FW.limit)*100)+"%"; if(FW.remain<=0) fwResolve(null); },100);
    $("fwStatus").textContent="Resumed — breach window reset for this packet.";
  } else fwSpawn();
});
fwHud();
