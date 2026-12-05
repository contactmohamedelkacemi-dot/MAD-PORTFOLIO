import { $ } from './dom.js';
// Status (mood) + stats, quest tabs, inventory clicks.
import { save, persist, levelInfo, unlock } from './core.js';
import { STAT_PROFILES, moods } from '../data/profile.js';
import { addLog } from './sessionLog.js';
export function applyStats(){
  var info=levelInfo(save.xp);
  var bonus=Math.min(10, Math.max(0, info.level-21));
  var prof=STAT_PROFILES[save.status]||STAT_PROFILES.FOCUS;
  document.querySelectorAll("[data-stat]").forEach(function(f){
    var name=f.getAttribute("data-stat");
    var val=prof[name]+((name==="Coding"||name==="Focus")?bonus:0);
    val=Math.max(1,Math.min(99,val));
    f.style.width=val+"%";
    f.classList.toggle("low",val<30); f.classList.toggle("mid",val>=30&&val<65);
    var lab=document.querySelector('[data-statval="'+name+'"]'); if(lab) lab.textContent=val;
  });
  $("statsContext").textContent="Status: "+save.status+" · Level bonus +"+bonus;
}
export function setStatus(status,announce){
  if(!STAT_PROFILES[status]) status="FOCUS";
  save.status=status; persist();
  document.querySelectorAll("[data-mood]").forEach(function(x){ x.classList.toggle("active", x.dataset.mood===status); });
  $("moodName").textContent=status; $("moodLine").textContent=moods[status];
  applyStats();
  if(announce) addLog("MAD","Status updated: "+status+". "+moods[status]);
}
document.querySelectorAll("[data-mood]").forEach(function(b){
  b.addEventListener("click",function(){ setStatus(b.dataset.mood,true); });
});

/* ---------- Quest tabs ---------- */
document.querySelectorAll("[data-tab]").forEach(function(b){
  b.addEventListener("click",function(){
    document.querySelectorAll("[data-tab]").forEach(function(x){x.classList.remove("active")});
    document.querySelectorAll(".quest-panel").forEach(function(p){p.classList.remove("active")});
    b.classList.add("active"); document.querySelector('[data-panel="'+b.dataset.tab+'"]').classList.add("active");
    addLog("NOTE","Quest log flipped to the "+b.dataset.tab.toUpperCase()+" tab. Priorities reviewed, nothing forgiven.");
  });
});

/* ---------- Inventory clicks ---------- */
document.querySelectorAll("[data-social]").forEach(function(a){
  a.addEventListener("click",function(){ addLog("SYSTEM","Opened the "+a.dataset.social+" slot from the inventory."); unlock("social","Social Explorer","Opened a social slot from the inventory."); });
});
