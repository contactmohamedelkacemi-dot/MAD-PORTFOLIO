import { $, fmt } from '../dom.js';
// Password Cracker engine — big tap targets on phone.
import { save, unlock } from '../core.js';
import { toast } from '../terminal.js';
import { addLog } from '../sessionLog.js';
import { blip, ensureAudio } from '../audio.js';
import { darkAward, darkOpen, darkActive } from '../hackside.js';
import { COMMON_PW, PW_RIGS } from '../../data/passwordData.js';
/* ---------- Dark game 1 · PASSWORD CRACKER ---------- */
export let PW={running:false,round:1,score:0,lives:3,busy:false};
export function pwAnalyze(pw){
  if(!pw) return null;
  var cs=0; if(/[a-z]/.test(pw))cs+=26; if(/[A-Z]/.test(pw))cs+=26; if(/[0-9]/.test(pw))cs+=10; if(/[^a-zA-Z0-9\s]/.test(pw))cs+=33; if(/\s/.test(pw))cs+=1;
  if(cs===0)cs=10;
  var entropy=pw.length*Math.log2(cs);
  var low=pw.toLowerCase(), dict=false;
  COMMON_PW.forEach(function(w){ if(low===w||(pw.length<=10&&low.indexOf(w)>=0)) dict=true; });
  return {cs:cs,entropy:entropy,dict:dict};
}
export function fmtDuration(sec){
  if(!isFinite(sec)) return "longer than the age of the universe";
  if(sec<1) return "instantly";
  if(sec<60) return Math.round(sec)+" seconds";
  if(sec<3600) return Math.round(sec/60)+" minutes";
  if(sec<86400) return (sec/3600).toFixed(1)+" hours";
  if(sec<86400*365) return Math.round(sec/86400)+" days";
  var y=sec/(86400*365);
  if(y<1000) return y.toFixed(y<10?1:0)+" years";
  if(y<1e6) return Math.round(y/1000)+" thousand years";
  if(y<1e9) return Math.round(y/1e6)+" million years";
  return "billions of years";
}
export function pwdHud(){
  $("pwdScore").textContent=PW.score;
  $("pwdBest").textContent=Math.max(save.dark.pwd.best,PW.score);
  $("pwdRound").textContent=PW.running?PW.round+" / 5":"—";
  $("pwdAttacker").textContent=PW.running?PW_RIGS[PW.round-1][0]:"—";
  var pips=$("pwdLives").children; for(var i=0;i<pips.length;i++) pips[i].className=i<PW.lives?"":"off";
}
export function pwdLive(){
  var pw=$("pwdInput").value, a=pwAnalyze(pw), bar=$("pwdMeter"), out=$("pwdAnalysis");
  if(!a){ bar.style.width="0"; out.textContent="Strength analysis appears as you type."; return; }
  var pct=Math.min(100,a.entropy/128*100);
  bar.style.width=pct+"%"; bar.className="meter-fill"+(a.dict?"":(a.entropy>=60?" good":(a.entropy>=36?" mid":"")));
  var rig=PW_RIGS[PW.running?PW.round-1:0];
  var secs=a.dict?0:Math.pow(2,Math.max(0,a.entropy-1))/rig[1];
  out.innerHTML="Length <b>"+pw.length+"</b> · charset <b>"+a.cs+"</b> · entropy <b>"+a.entropy.toFixed(0)+" bits</b>"+(a.dict?' · <b style="color:#ff5a4a">IN DICTIONARY — falls instantly</b>':"")+"<br>vs "+rig[0]+" ("+rig[1].toExponential(0)+" guesses/s): cracked in <b>"+fmtDuration(secs)+"</b>"+(pw.length<12?"<br>Tip: length beats cleverness — a 4-word passphrase crushes a short complex password.":"");
}
$("pwdInput").addEventListener("input",pwdLive);
export function pwdStart(){
  ensureAudio(); PW.running=true; PW.round=1; PW.score=0; PW.lives=3; PW.busy=false;
  $("pwdStartBtn").textContent="RESTART CHALLENGE";
  $("pwdStatus").innerHTML="Round 1 — attacker: <b>SINGLE GPU</b>. Your password must survive <b>"+fmtDuration(PW_RIGS[0][2])+"</b> of cracking. Type one and run the attack.";
  pwdHud(); pwdLive();
  addLog("GAME","DARKSIDE · Password Cracker started. The rigs only get faster.");
}
export function pwdFinish(won){
  PW.running=false; pwdHud();
  if(won){ $("pwdStatus").innerHTML="<b style='color:var(--green)'>VAULT HELD.</b> All five rigs failed. Final score: "+PW.score+". That is what length + uniqueness buys you."; unlock("pwd_master","Password Architect","Built a password that survived the fastest simulated cracker in Password Cracker."); toast("VAULT HELD","Password Cracker cleared — score "+PW.score+".","ok","SYSTEM // DARKSIDE"); }
  else $("pwdStatus").innerHTML="<b style='color:#ff5a4a'>VAULT EMPTIED.</b> Final score: "+PW.score+" · reached round "+PW.round+". The lesson below is the real prize.";
  darkAward("pwd",PW.score,PW.round,won);
  blip(won?880:150,0.25,won?"triangle":"sawtooth",0.05);
}
export function pwdTest(){
  if(PW.busy) return;
  var pw=$("pwdInput").value, a=pwAnalyze(pw);
  if(!a){ $("pwdStatus").textContent="Type a password first — the attacker needs something to chew on."; return; }
  if(!PW.running){ /* free lab mode */
    var secs0=a.dict?0:Math.pow(2,Math.max(0,a.entropy-1))/1e10;
    $("pwdStatus").innerHTML=a.dict?"<b style='color:#ff5a4a'>LAB:</b> dictionary hit — cracked <b>instantly</b>, before brute force even starts.":"<b>LAB:</b> vs a GPU RIG ×8 this falls in <b>"+fmtDuration(secs0)+"</b>. Press START CHALLENGE to play against rising rigs.";
    return;
  }
  PW.busy=true;
  var rig=PW_RIGS[PW.round-1], bar=$("pwdAttackBar"), st=$("pwdStatus");
  var secs=a.dict?0:Math.pow(2,Math.max(0,a.entropy-1))/rig[1];
  var steps=["[1/3] Dictionary attack — 14 billion known passwords…","[2/3] Rule-based mutations — names, dates, leetspeak…","[3/3] Brute force at "+rig[1].toExponential(0)+" guesses/s…"];
  var i=0; bar.style.width="0";
  function step(){
    if(i<steps.length){ st.textContent=steps[i]; bar.style.width=((i+1)/3*100)+"%"; i++; setTimeout(step, reduced?60:420); return; }
    PW.busy=false; bar.style.width="0";
    if(a.dict||secs<rig[2]){
      PW.lives--; pwdHud();
      st.innerHTML="<b style='color:#ff5a4a'>CRACKED "+(a.dict?"INSTANTLY — it is in every dictionary on earth.":"in "+fmtDuration(secs)+".")+"</b> Needed: "+fmtDuration(rig[2])+". "+(PW.lives>0?PW.lives+" shield(s) left — go longer, go unique.":"");
      blip(140,0.2,"sawtooth",0.05);
      if(PW.lives<=0){ pwdFinish(false); return; }
    } else {
      var pts=50+Math.round(a.entropy)+(PW.round*10); PW.score+=pts;
      st.innerHTML="<b style='color:var(--green)'>SURVIVED.</b> Estimated crack time <b>"+fmtDuration(secs)+"</b> vs "+rig[0]+". +"+pts+" points.";
      blip(760,0.1,"triangle",0.05);
      if(PW.round>=5){ pwdHud(); pwdFinish(true); return; }
      PW.round++; pwdHud();
      var nr=PW_RIGS[PW.round-1];
      st.innerHTML+="<br>Round "+PW.round+" — attacker upgrades to <b>"+nr[0]+"</b>. Must survive <b>"+fmtDuration(nr[2])+"</b>. Same password or a stronger one — your call.";
    }
    pwdHud();
  }
  step();
}
$("pwdStartBtn").addEventListener("click",pwdStart);
$("pwdTestBtn").addEventListener("click",pwdTest);
pwdHud();
