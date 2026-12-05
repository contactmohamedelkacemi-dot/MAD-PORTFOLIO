import { $, fmt } from '../dom.js';
// Terminal Intrusion engine — tappable command chips on phone, typing optional.
import { save, unlock } from '../core.js';
import { toast } from '../terminal.js';
import { addLog } from '../sessionLog.js';
import { blip, ensureAudio } from '../audio.js';
import { darkAward, darkOpen, darkActive } from '../hackside.js';
/* ---------- Dark game 4 · TERMINAL INTRUSION (simulated sandbox) ---------- */
export let TM={score:1000,step:0,tries:3,cwd:"~",scanned:false,readConfig:false,weak:false,done:false,pass:"admin123",extraPort:3306,hintIdx:0};
export function tmHud(){
  $("tmScore").textContent=Math.max(0,TM.score); $("tmBest").textContent=Math.max(save.dark.term.best,TM.done?TM.score:0);
  $("tmStep").textContent=TM.step+"/4"; $("tmTries").textContent=TM.tries;
  var map={scan:TM.scanned,config:TM.readConfig,weak:TM.weak,patch:TM.done};
  document.querySelectorAll("#tmObjs li").forEach(function(li){
    var done=!!map[li.dataset.obj]; li.classList.toggle("done",done);
    li.querySelector(".obj-box").textContent=done?"✓":"";
  });
}
export function tmPrint(text,cls){
  var out=$("tmOut"); if(!out) return;
  var div=document.createElement("div"); if(cls) div.className=cls;
  div.textContent=text; out.appendChild(div); out.scrollTop=out.scrollHeight;
}
export function tmBoot(){
  if($("tmOut").children.length) return;
  tmReset(true);
}
export function tmReset(silent){
  var passes=["admin123","root123","changeme","password123"];
  TM.score=1000; TM.step=0; TM.tries=3; TM.cwd="~"; TM.scanned=false; TM.readConfig=false; TM.weak=false; TM.done=false;
  TM.pass=passes[Math.floor(Math.random()*passes.length)];
  TM.extraPort=[3306,21,23][Math.floor(Math.random()*3)];
  TM.hintIdx=0;
  $("tmOut").innerHTML="";
  tmPrint("MAD SANDBOX // simulated server — nothing here is real.","tp");
  tmPrint("Connected to atlas-web-01 (fake). You are 'guest'. Type 'help' to list commands.");
  tmPrint("Mission: recon → inspect → identify the weakness → patch it. Failed patches left: 3.");
  tmHud();
  if(!silent) addLog("GAME","DARKSIDE · Terminal sandbox reset with a fresh weakness.");
}
export function tmIdentify(){
  if(TM.weak||!TM.scanned||!TM.readConfig) return;
  TM.weak=true; TM.step=3;
  tmPrint(">> WEAKNESS IDENTIFIED: default database password ('"+TM.pass+"') + a database/admin port ("+TM.extraPort+") exposed to the internet + debug mode on. Any scanner on earth finds this in minutes.","tw");
  tmPrint(">> Type 'patch' to fix all three.");
}
export function tmCmd(raw){
  var out=$("tmOut"); if(!out) return;
  var cmd=(raw||"").trim(); if(!cmd) return;
  tmPrint("guest@atlas-web-01:"+TM.cwd+"$ "+cmd,"tp");
  if(TM.done){ tmPrint("Server already patched and secure. Reset the sandbox to play again."); return; }
  TM.score=Math.max(0,TM.score-10);
  var parts=cmd.split(/\s+/), c=parts[0].toLowerCase(), arg=(parts[1]||"").toLowerCase();
  if(c==="help"){
    tmPrint("Commands: help · ls · pwd · cd <dir> · cat <file> · scan (or nmap) · whoami · patch · clear");
    tmPrint("Goal order: scan the server, read its config, and the weakness names itself — then patch.");
  }
  else if(c==="clear"){ out.innerHTML=""; }
  else if(c==="whoami"){ tmPrint("guest — low-privilege shell. Enough to look around; that is the problem."); }
  else if(c==="pwd"){ tmPrint(TM.cwd==="~"?"/home/guest":"/home/guest/server"); }
  else if(c==="ls"){
    if(TM.cwd==="~") tmPrint("notes.txt   server/");
    else tmPrint("app.js   config.env   access.log");
  }
  else if(c==="cd"){
    if(arg==="server"||arg==="server/"){ TM.cwd="~/server"; tmPrint("Now in ~/server."); }
    else if(arg===".."||arg==="~"||arg==="/"){ TM.cwd="~"; tmPrint("Now in ~."); }
    else tmPrint("cd: no such directory: "+(arg||""));
  }
  else if(c==="cat"){
    var f=arg.replace("~/","").replace("server/","");
    if(f==="notes.txt"||arg==="notes.txt"){ tmPrint("notes: 'remember to rotate the db password someday.' — someday never came."); }
    else if(f==="config.env"){
      tmPrint("APP_ENV=production\nAPP_DEBUG=true\nDB_HOST=0.0.0.0\nDB_USER=admin\nDB_PASS="+TM.pass+"\nDB_PORT="+TM.extraPort);
      if(!TM.readConfig){ TM.readConfig=true; TM.step=Math.max(TM.step,2); tmPrint(">> That password is a vendor DEFAULT — and debug mode is ON in production."); tmIdentify(); }
    }
    else if(f==="app.js"){ tmPrint("// atlas-web app — builds queries by string concatenation. (A second smell, but not today's hole.)"); }
    else if(f==="access.log"){ tmPrint("203.0.113.7 - GET / 200 · 198.51.100.3 - POST /login 401 ×412 · someone is already knocking…"); }
    else tmPrint("cat: no such file: "+(arg||"")+" — try 'ls' here first.");
  }
  else if(c==="scan"||c==="nmap"){
    tmPrint("Scanning atlas-web-01 (simulated)…");
    tmPrint("PORT     STATE   SERVICE\n22/tcp   open    ssh\n80/tcp   open    http\n443/tcp  open    https\n"+TM.extraPort+"/tcp  open    "+(TM.extraPort===21?"ftp":(TM.extraPort===23?"telnet":"mysql"))+"  <-- exposed to the whole internet");
    if(!TM.scanned){ TM.scanned=true; TM.step=Math.max(TM.step,1); tmPrint(">> RECON complete. A database/admin port should never be public. Now find the config: ls, cd server, cat config.env."); tmIdentify(); }
  }
  else if(c==="patch"){
    if(!TM.weak){
      TM.tries--;
      tmPrint("PATCH FAILED: recon incomplete — you cannot fix a hole you have not found. ("+TM.tries+" tries left)","tw");
      if(TM.tries<=0){ tmPrint("LOCKED OUT. The sandbox froze your session. Reset and run the recon properly.","tw"); darkAward("term",Math.max(0,TM.score-200),TM.step,false); TM.score=Math.max(0,TM.score-200); }
    } else {
      TM.done=true; TM.step=4;
      tmPrint("Applying fixes… closing port "+TM.extraPort+" to the public · rotating the default DB password · APP_DEBUG=false.","tw");
      tmPrint(">> PATCHED. atlas-web-01 is no longer low-hanging fruit. Final score: "+Math.max(0,TM.score)+".","tw");
      unlock("term_patched","Patched","Found the exposed weakness and patched the sandbox server in Terminal Intrusion.");
      toast("SERVER PATCHED","Terminal Intrusion complete — score "+Math.max(0,TM.score)+".","ok","SYSTEM // DARKSIDE");
      darkAward("term",Math.max(0,TM.score),4,true);
      blip(880,0.15,"triangle",0.05);
    }
  }
  else if(c==="exit"||c==="quit"){ tmPrint("There is no exit from the sandbox — only the BACK TO LOBBY button at the top."); }
  else if(c==="sudo"){ tmPrint("guest is not in the sudoers file. This incident will be reported to the storm."); }
  else if(c.indexOf("rm")===0){ tmPrint("Nice try. The sandbox is read-only where it matters — and real attackers count on you never looking, not on rm."); }
  else tmPrint("command not found: "+c+" — type 'help'.");
  tmHud();
}
$("tmForm").addEventListener("submit",function(e){ e.preventDefault(); var v=$("tmInput").value; $("tmInput").value=""; tmCmd(v); });
$("tmResetBtn").addEventListener("click",function(){ tmReset(false); });
$("tmHintBtn").addEventListener("click",function(){
  var hints=["Start with 'scan' — attackers always map before they touch.","The config lives in the server folder: 'cd server', then 'cat config.env'.","Once you have scanned AND read the config, the weakness names itself.","Weakness identified? Type 'patch' — that is the whole endgame."];
  var idx= TM.weak?3 : (!TM.scanned?0 : (!TM.readConfig?1:2));
  tmPrint("HINT: "+hints[idx],"tw");
});
tmHud();

// Phone command chips: tap instead of typing.
document.querySelectorAll("[data-term-cmd]").forEach(function(chip){
  chip.addEventListener("click",function(){ tmCmd(chip.dataset.termCmd); });
});
