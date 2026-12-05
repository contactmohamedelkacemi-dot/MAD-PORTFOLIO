import { $, fmt } from './dom.js';
// Core state: persistence, XP/level, achievements registry, run awards.
// Ported faithfully from the exact artifact script (same save key/format).
import { STAT_PROFILES } from '../data/profile.js';
import { MILESTONES, BASE_ACHIEVEMENTS, DARK_ACHIEVEMENTS } from '../data/achievements.js';
import { toast } from './terminal.js';
import { addLog } from './sessionLog.js';
import { blip } from './audio.js';
import { applyStats, setStatus } from './status.js';

export { reduced, started, setStarted, $, fmt } from './dom.js';

/* ================================================================
   PERSISTENCE — progress lives in this browser only.
   localStorage first, cookie fallback, in-memory last resort.
   Corrupted or outdated saves are merged onto safe defaults.
   ================================================================ */
export let store=(function(){
  var mem={}, mode="memory";
  try{ localStorage.setItem("__mad_probe","1"); localStorage.removeItem("__mad_probe"); mode="local"; }catch(e){}
  return {
    get:function(k){
      try{
        if(mode==="local"){ var v=localStorage.getItem(k); if(v!==null) return v; }
        var m=document.cookie.match(new RegExp("(?:^|; )"+k+"=([^;]*)"));
        if(m) return decodeURIComponent(m[1]);
      }catch(e){}
      return (k in mem)?mem[k]:null;
    },
    set:function(k,v){
      mem[k]=v;
      try{
        if(mode==="local"){ localStorage.setItem(k,v); return; }
        var d=new Date(); d.setTime(d.getTime()+365*24*3600*1000);
        document.cookie=k+"="+encodeURIComponent(v)+"; expires="+d.toUTCString()+"; path=/; SameSite=Lax";
      }catch(e){}
    },
    remove:function(k){
      delete mem[k];
      try{
        if(mode==="local") localStorage.removeItem(k);
        document.cookie=k+"=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax";
      }catch(e){}
    }
  };
})();
export let SAVE_KEY="madlobby_save_v2";
export let hadSave=false;
export let GAME_IDS=["storm","debug","breaker","reflex","snake"];
export let GAME_NAMES={storm:"Storm Protocol",debug:"Debug Rush",breaker:"Code Breaker",reflex:"Lightning Reflex",snake:"Shard Snake"};
export let DARK_IDS=["pwd","phish","fw","term"];
export let DARK_NAMES={pwd:"Password Cracker",phish:"Phishing or Real",fw:"Firewall Defender",term:"Terminal Intrusion"};
export function defaultSave(){
  var g={}; GAME_IDS.forEach(function(id){ g[id]={best:0,bestWave:0,losses:0}; });
  var d={}; DARK_IDS.forEach(function(id){ d[id]={best:0,bestWave:0,wins:0}; });
  return { xp:6840, ach:{}, status:"FOCUS", games:g, dark:d };
}
export function loadSave(){
  var s=defaultSave();
  try{
    var raw=store.get(SAVE_KEY);
    if(raw){
      var p=JSON.parse(raw);
      if(p&&typeof p==="object"){
        hadSave=true;
        if(typeof p.xp==="number"&&isFinite(p.xp)&&p.xp>=0) s.xp=Math.floor(p.xp);
        if(p.ach&&typeof p.ach==="object") for(var k in p.ach){ if(p.ach[k]) s.ach[k]=1; }
        if(typeof p.status==="string"&&STAT_PROFILES[p.status]) s.status=p.status;
        if(p.games&&typeof p.games==="object") GAME_IDS.forEach(function(id){
          var g=p.games[id];
          if(g&&typeof g==="object"){
            if(typeof g.best==="number"&&g.best>=0) s.games[id].best=Math.floor(g.best);
            if(typeof g.bestWave==="number"&&g.bestWave>=0) s.games[id].bestWave=Math.min(100,Math.floor(g.bestWave));
            if(typeof g.losses==="number"&&g.losses>=0) s.games[id].losses=Math.floor(g.losses);
          }
        });
        if(p.dark&&typeof p.dark==="object") DARK_IDS.forEach(function(id){
          var g=p.dark[id];
          if(g&&typeof g==="object"){
            if(typeof g.best==="number"&&g.best>=0) s.dark[id].best=Math.floor(g.best);
            if(typeof g.bestWave==="number"&&g.bestWave>=0) s.dark[id].bestWave=Math.floor(g.bestWave);
            if(typeof g.wins==="number"&&g.wins>=0) s.dark[id].wins=Math.floor(g.wins);
          }
        });
      }
    }
  }catch(e){ s=defaultSave(); }
  return s;
}
export let save=loadSave();
export function persist(){ try{ store.set(SAVE_KEY, JSON.stringify(save)); }catch(e){} }

/* ---------- Level / XP ---------- */
export function levelSpan(level){ return 10000+(level-21)*1000; }
export function levelInfo(totalXp){
  var lvl=21, rem=Math.max(0,Math.floor(totalXp));
  while(rem>=levelSpan(lvl)){ rem-=levelSpan(lvl); lvl++; }
  return { level:lvl, into:rem, span:levelSpan(lvl) };
}
export function renderProgress(){
  var info=levelInfo(save.xp);
  $("lvlVal").textContent=info.level;
  $("xpFill").style.width=Math.min(100,(info.into/info.span)*100)+"%";
  $("xpLabel").textContent="XP "+fmt(info.into)+" / "+fmt(info.span)+" — next level at "+fmt(info.span);
  return info;
}
export function gainXp(amount,why){
  if(!amount||amount<=0) return;
  var before=levelInfo(save.xp).level;
  save.xp+=Math.round(amount); persist();
  var info=renderProgress();
  applyStats();
  if(info.level>before){
    toast("LEVEL UP — LVL "+info.level, why||"The grind is paying off. The character card has been updated.","ok");
    addLog("SYSTEM","Level up: LVL "+info.level+" reached. XP bar rolled over into the new level.");
    blip(880,0.14,"triangle",0.06); setTimeout(function(){ blip(1174,0.18,"triangle",0.06); },120);
  }
}

export let ACH_DEFS = BASE_ACHIEVEMENTS.slice();
GAME_IDS.forEach(function(id){
  MILESTONES.forEach(function(m){
    ACH_DEFS.push({ key:id+"_w"+m, name:GAME_NAMES[id]+" — Wave "+m, desc:(m===100?"Cleared all 100 waves of ":"Reached wave "+m+" in ")+GAME_NAMES[id]+"." });
  });
});
ACH_DEFS.push(...DARK_ACHIEVEMENTS);
export let TROPHY='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 21h8M12 17v4M7 4h10v6a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4a2 2 0 0 0 0 4h3M17 6h3a2 2 0 0 1 0 4h-3"/></svg>';
export function renderAchievements(){
  var grid=$("achGrid"); if(!grid) return;
  var unlocked=0, html="";
  ACH_DEFS.forEach(function(d){
    var has=!!save.ach[d.key]; if(has) unlocked++;
    html+='<div class="ach'+(has?"":" locked")+'">'+TROPHY+'<div><b>'+d.name+'</b><span>'+d.desc+'</span><div class="ach-state">'+(has?"UNLOCKED":"LOCKED")+'</div></div></div>';
  });
  grid.innerHTML=html;
  var label=unlocked+" / "+ACH_DEFS.length+" unlocked";
  $("achCount").textContent=label;
  var bc=$("achBtnCount"); if(bc) bc.textContent=unlocked+" / "+ACH_DEFS.length;
  var cc=$("achCardCount"); if(cc) cc.textContent=label;
}
/* Achievements modal — hidden by default, opened only from the button. */
export function openAchievements(){
  $("achModal").classList.add("open");
  $("achOpenBtn").setAttribute("aria-expanded","true");
  var c=$("achCloseBtn"); if(c) c.focus();
  addLog("SYSTEM","Achievements panel opened. The locked ones are not spoilers — they are targets.");
}
export function closeAchievements(){
  if(!$("achModal").classList.contains("open")) return;
  $("achModal").classList.remove("open");
  $("achOpenBtn").setAttribute("aria-expanded","false");
  var b=$("achOpenBtn"); if(b) b.focus();
}
$("achOpenBtn").addEventListener("click",openAchievements);
$("achCloseBtn").addEventListener("click",closeAchievements);
$("achModal").addEventListener("click",function(e){ if(e.target===this) closeAchievements(); });
document.addEventListener("keydown",function(e){ if(e.key==="Escape") closeAchievements(); });
export function renderGameTabs(){
  GAME_IDS.forEach(function(id){
    var el=$("gtBest-"+id); if(el) el.textContent="BEST WAVE "+(save.games[id].bestWave||0);
  });
}
/* Called by every game when its wave rises and when a run ends. */
export function reportWave(gameId,wave){
  wave=Math.min(100,Math.floor(wave));
  var g=save.games[gameId]; if(!g) return;
  if(wave>g.bestWave){
    g.bestWave=wave; persist(); renderGameTabs();
    MILESTONES.forEach(function(m){
      if(wave>=m) unlock(gameId+"_w"+m, GAME_NAMES[gameId]+" — Wave "+m, m===100?"All 100 waves cleared. That game is officially beaten.":"Wave milestone reached in "+GAME_NAMES[gameId]+".");
    });
  }
}
export function reportScore(gameId,score){
  var g=save.games[gameId]; if(!g) return;
  if(score>g.best){ g.best=Math.floor(score); persist(); }
}
export function awardRun(gameId,score,wave){
  reportScore(gameId,score); reportWave(gameId,wave);
  /* XP pacing rebalanced: gains are roughly 3.5x smaller than the original
     score/5 + wave*20 rate, so levelling up takes noticeably longer.
     Saved XP and level are untouched — the slower rate applies going forward. */
  var gain=Math.round(score/18)+Math.floor(wave)*6;
  if(gain>0){ gainXp(gain,"Run finished in "+GAME_NAMES[gameId]+" — +"+fmt(gain)+" XP banked."); addLog("GAME",GAME_NAMES[gameId]+" run banked +"+fmt(gain)+" XP (score "+fmt(score)+", wave "+wave+")."); }
}

/* ---------- Reset progress (with in-page confirmation) ---------- */
$("resetBtn").addEventListener("click",function(){ $("resetModal").classList.add("open"); });
$("resetCancel").addEventListener("click",function(){ $("resetModal").classList.remove("open"); });
$("resetModal").addEventListener("click",function(e){ if(e.target===this) this.classList.remove("open"); });
$("resetConfirm").addEventListener("click",function(){
  store.remove(SAVE_KEY);
  save=defaultSave(); persist();
  $("resetModal").classList.remove("open");
  renderProgress(); renderAchievements(); renderGameTabs(); setStatus(save.status,false);
  if(window.__resetGameBests) window.__resetGameBests();
  if(window.__resetDarkBests) window.__resetDarkBests();
  toast("PROGRESS RESET","Back to LVL 21 with a clean slate. The storm does not judge.","warn");
  addLog("SYSTEM","Progress reset in this browser. Level, XP, achievements and game records cleared.");
});
export function unlock(key,title,sub){
  if(save.ach[key]) return;               /* already unlocked in a previous visit — never re-toast */
  save.ach[key]=1; persist(); renderAchievements();
  var def=null; ACH_DEFS.forEach(function(d){ if(d.key===key) def=d; });
  toast("ACHIEVEMENT — "+(def?def.name:title), sub||(def?def.desc:""),"ach");
  addLog("SYSTEM","Achievement unlocked: "+(def?def.name:title)+".");
}
