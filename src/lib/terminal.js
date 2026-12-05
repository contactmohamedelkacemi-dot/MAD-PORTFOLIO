import { $ } from './dom.js';
// Terminal-style toast messages (exact artifact behaviour).

/* ---------- Toasts / achievements ----------
   Every transient notification in the lobby is a terminal panel in
   the Shadow warning's design language: near-black, sharp corners,
   a monospace micro-label header (SYSTEM // …), scanlines, and an
   accent colour by kind — yellow achievements, green positive,
   red warnings/defeats. kind/header are optional; the header is
   derived from the title when not given. */
export function toast(title,sub,kind,header){
  if(!header){
    header= title.indexOf("ACHIEVEMENT")===0 ? "SYSTEM // ACHIEVEMENT UNLOCKED"
      : title.indexOf("LEVEL UP")===0 ? "SYSTEM // LEVEL UP"
      : title.indexOf("WELCOME BACK")===0 ? "SYSTEM // SESSION RESTORED"
      : title.indexOf("PROGRESS RESET")===0 ? "SYSTEM // PROGRESS WIPED"
      : "SYSTEM // NOTICE";
  }
  var t=document.createElement("div"); t.className="toast"+(kind?" kind-"+kind:"");
  t.innerHTML='<div class="toast-head"><span class="th-label"></span><span>REC &#9679;</span></div><div class="toast-body"><b></b><span class="toast-sub"></span></div>';
  t.querySelector(".th-label").textContent=header;
  t.querySelector("b").textContent=title;
  t.querySelector(".toast-sub").textContent=sub||"";
  $("toasts").appendChild(t);
  setTimeout(function(){ t.style.opacity="0"; setTimeout(function(){ if(t.parentNode) t.remove(); },350); }, 3600);
}
