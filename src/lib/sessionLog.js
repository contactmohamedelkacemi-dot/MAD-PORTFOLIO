import { $, started } from './dom.js';
// Session Log: combinatorial coding-session log, drawn without repeats.

import { LOG_SUBJECTS, LOG_FILES, LOG_DETAILS, CAT_POOL } from '../data/sessionLogData.js';
import { toast } from './terminal.js';
/* ================================================================
   SESSION LOG — a believable coding session, generated
   combinatorially: templates x subjects x details, deduplicated
   into a shuffled deck of 1,000+ unique entries, drawn without
   replacement. Some entries carry follow-ups, so an error is
   later investigated, fixed, and re-tested in sequence.
   ================================================================ */

export function buildDeck(){
  var seen={}, deck=[];
  function push(tag,text,follow){ if(text&&!seen[text]){ seen[text]=1; deck.push({tag:tag,text:text,follow:follow||null}); } }
  var i,j,s,f,d;
  var madT=["Reading through {s} before changing anything. Notes first, code second.","Mapping how {s} connects to the rest of the app before touching it.","Writing the fix for {s} — small change, kept isolated on purpose.","Reworking {s} so the logic reads in one pass, top to bottom.","Adding the missing edge case to {s}: empty input, slow network, double click.","Splitting {s} into smaller pieces. It was doing three jobs at once.","Renaming things in {s} until the code says what it actually does.","Checking {s} {d} — that is where it usually breaks.","Sketching the new behaviour of {s} on paper before opening the editor.","Deleting dead code around {s}. Nothing referenced it; it was just weight."];
  for(i=0;i<madT.length;i++) for(j=0;j<LOG_SUBJECTS.length;j++) push("MAD", madT[i].split("{s}").join(LOG_SUBJECTS[j]).split("{d}").join(LOG_DETAILS[j%LOG_DETAILS.length]));
  var madF=["Stepping away from {f} for five minutes. The bug can wait; the headache cannot.","Back at {f} with fresh eyes. Reading it as if someone else wrote it.","Committing the working state of {f} before experimenting further. Safety first.","Comparing {f} against last week's version to see what actually changed.","Writing down what {f} is supposed to do, in one sentence, before editing it."];
  for(i=0;i<madF.length;i++) for(j=0;j<LOG_FILES.length;j++) push("MAD", madF[i].split("{f}").join(LOG_FILES[j]));
  var uiT=["Adjusted the spacing in {s} — four pixels made more difference than expected.","Fixed the alignment of {s} {d}. It was off by exactly one border width.","The tap target on {s} is now a proper 48 pixels. Thumbs everywhere approve.","Rebuilt {s} to stack cleanly instead of squeezing sideways on small screens.","Checked contrast on {s}: the muted text was decorative, not readable. Fixed.","Aligned {s} to the same grid as the rest of the page. Consistency is a feature.","Simplified {s} — removed two wrappers that existed for no historical reason.","Verified {s} with the longest realistic label. It wraps; it does not explode."];
  for(i=0;i<uiT.length;i++) for(j=0;j<LOG_SUBJECTS.length;j++) push("UI", uiT[i].split("{s}").join(LOG_SUBJECTS[j]).split("{d}").join(LOG_DETAILS[(j+3)%LOG_DETAILS.length]));
  var buildT=["Production build passed. No errors, no warnings worth chasing.","Build finished in {n} seconds. Within the usual range.","Dev server restarted to pick up the config change. Everything came back clean.","Bundle check: the last change added {n} KB. Acceptable, and noted.","Cache cleared and rebuilt from zero — the honest way to verify a build.","Hot reload is behaving again after the restart. It was not the code; it rarely is."];
  for(i=0;i<buildT.length;i++) for(j=0;j<14;j++) push("BUILD", buildT[i].split("{n}").join(String(8+j*3)));
  var gitT=["git status: {n} files changed, all of them expected. That is the good kind of diff.","Staged the fix separately from the refactor. Future me says thank you.","Commit message written properly this time: what changed, and why.","Reviewed the full diff before committing. Found one stray debug line and removed it.","Branch is {n} commits ahead, none behind. Clean enough to keep going.","Checked the diff on {f} twice — small files hide the expensive mistakes."];
  for(i=0;i<gitT.length;i++) for(j=0;j<LOG_FILES.length;j++) push("GIT", gitT[i].split("{n}").join(String(2+j)).split("{f}").join(LOG_FILES[j]));
  var testT=["Ran the checklist for {s} {d}: pass, pass, and pass.","Manual test of {s}: the happy path works, and now the unhappy paths do too.","Regression check on {s} after the refactor — behaviour identical, code shorter.","Tested {s} with the network throttled. Slow, but nothing breaks or lies about it.","Verified the fix for {s} in a clean session, not the one full of cached state.","Edge-case pass on {s}: empty, maximum, and exactly-at-the-boundary inputs."];
  for(i=0;i<testT.length;i++) for(j=0;j<LOG_SUBJECTS.length;j++) push("TEST", testT[i].split("{s}").join(LOG_SUBJECTS[j]).split("{d}").join(LOG_DETAILS[(j+5)%LOG_DETAILS.length]));
  var sysT=["Autosave checkpoint created. The session is recoverable from here.","Workspace backup finished quietly in the background.","Battery check: enough charge for this session, not enough for arrogance.","Notifications silenced for the next two hours. The session has the floor.","Session note: progress is slower than planned and better than feared.","Break taken: water, window, no screen. Returning with a clearer head.","Playlist is doing its job. Focus holding steady.","Session timer: another block done. Logging it and moving on."];
  for(i=0;i<sysT.length;i++) for(j=0;j<6;j++) push(i%2?"NOTE":"SYSTEM", sysT[i]+" (checkpoint "+(j+1)+")");
  var errT=["Console shows an error in {s}: a value arrives as undefined exactly once.","{s} fails {d} — silently, which is worse than failing loudly.","Something in {s} renders twice. Once is the plan; twice is a bug report.","A layout shift in {s} {d}. Small, repeatable, and therefore findable.","{s} throws when the input is empty. Classic, and entirely my fault."];
  var fixT=["Found it: the state in {s} updates one render too late. Reordering the update.","Root cause in {s}: two handlers racing for the same element. One of them had to go.","The bug in {s} was a stale closure holding last week's value. Replaced it.","Traced {s} line by line — the condition was inverted in exactly one branch.","Isolated {s} in a test page. Reproduced in isolation, which means it is solvable today."];
  var verT=["Fix applied to {s}. Re-running the failing case first, then the full checklist.","Patched {s} and verified {d}: the error is gone and nothing else moved.","{s} is green again. Writing down the cause before future me rediscovers it the hard way."];
  for(i=0;i<errT.length;i++) for(j=0;j<LOG_SUBJECTS.length;j++){
    s=LOG_SUBJECTS[j]; d=LOG_DETAILS[(j+i)%LOG_DETAILS.length];
    var chain=[{tag:"DEBUG",text:fixT[(i+j)%fixT.length].split("{s}").join(s)},{tag:"TEST",text:verT[(i+j)%verT.length].split("{s}").join(s).split("{d}").join(d)}];
    push("DEBUG", errT[i].split("{s}").join(s).split("{d}").join(d), chain);
  }
  var refT=["Documented how {s} works in six lines. If it needs more, the design is the problem.","Extracted the repeated logic behind {s} into one shared helper. Three call sites, one truth.","Added a comment to {s} explaining the one non-obvious decision. Future readers deserve it.","Simplified the state flow in {s}: fewer moving parts, same behaviour.","Wrote the test cases for {s} before the refactor, not after. Order matters.","Noted an improvement for {s} and deliberately scheduled it later. Scope discipline."];
  for(i=0;i<refT.length;i++) for(j=0;j<LOG_SUBJECTS.length;j++) push("MAD", refT[i].split("{s}").join(LOG_SUBJECTS[j]));
  var perfT=["Profiled {s}: the slow part was rendering, not data. It usually is.","Measured {s} before optimising anything. Guessing is not a profiling strategy.","{s} loads in under a second now on a mid-range phone. That is the bar.","Removed an unnecessary re-render in {s}. The profiler sends its thanks."];
  for(i=0;i<perfT.length;i++) for(j=0;j<LOG_SUBJECTS.length;j++) push("NOTE", perfT[i].split("{s}").join(LOG_SUBJECTS[j]));
  var cmdT=["$ npm run build — watching {f} compile without a single complaint.","$ git diff --stat — {n} files, and every change is one I can explain.","$ grep -rn \"TODO\" — {n} hits. Future problems, neatly labelled.","$ npm test — all suites green. Screenshot taken, for morale.","$ git log --oneline -5 — a honest history: fix, fix, feature, fix, cleanup.","$ node --inspect {f} — breakpoints set, coffee deployed, investigation open.","$ curl -s localhost — {s} answers on the first try this time.","$ git stash && git stash pop — confirming the bug exists without my changes too. It does. It is not me."];
  for(i=0;i<cmdT.length;i++) for(j=0;j<LOG_FILES.length;j++) push("CMD", cmdT[i].split("{f}").join(LOG_FILES[j]).split("{s}").join(LOG_SUBJECTS[j%LOG_SUBJECTS.length]).split("{n}").join(String(2+j)));
  var progT=["Compiling {f} [██████████░░░░] 68% — the slow part is never the part you expect.","Running checks on {s} [██████████████░░] 87% — nearly there, no red yet.","Deploy preview for {s} [██████░░░░░░░░░░] 41% — holding my breath politely.","Indexing {f} [████████████████] 100% — done. Suspiciously fast, honestly.","Backing up the workspace [█████████░░░░░░░] 57% — future me is already grateful."];
  for(i=0;i<progT.length;i++) for(j=0;j<LOG_SUBJECTS.length;j++) push("SYSTEM", progT[i].split("{s}").join(LOG_SUBJECTS[j]).split("{f}").join(LOG_FILES[j%LOG_FILES.length]));
  var catT=["The black cat has arrived on the desk. Supervision has officially begun.","Cat review in progress: she is sitting on the warm part of the laptop again.","The cat walked across the keyboard. The commit message now contains 'aaaaaa'. Reverting.","Code review by cat: she stared at {s} for ten seconds and left. Approval, probably.","The cat knocked a pen off the desk mid-debug. A sacrifice to the bug gods.","Supervisor update: the cat is asleep on the notebook with today's plan in it. Plan B, then.","The cat is watching the cursor move. Quality assurance, whisker division.","Desk status: one (1) black cat parked exactly where the mouse needs to be.","The cat inspected {f} and chose violence: she sat on the escape key.","Cat break enforced. She is lying on both hands. Session resumes when she allows it."];
  for(i=0;i<catT.length;i++) for(j=0;j<6;j++) push("CAT", catT[i].split("{s}").join(LOG_SUBJECTS[(i*3+j)%LOG_SUBJECTS.length]).split("{f}").join(LOG_FILES[(i+j)%LOG_FILES.length])+" (sighting "+(j+1)+")");
  var rareT=["RARE EVENT: the code worked on the first try. No edits, no prayers. Logged for the history books.","RARE EVENT: I found the bug by reading the error message. All of it. From the top.","RARE EVENT: the fix was deleting code. The best pull request is a smaller one.","RARE EVENT: documentation I wrote last month just saved me twenty minutes. Past me, respected.","RARE EVENT: zero tabs of Stack Overflow open right now. A personal record, briefly held.","RARE EVENT: the rubber duck got thanked out loud. It earned it tonight.","RARE EVENT: I am closing the editor while it still feels good. Ending on a win is a strategy.","RARE EVENT: the playlist, the storm and the code all peaked at the same moment. Perfect session weather."];
  for(i=0;i<rareT.length;i++) push("RARE", rareT[i]);
  var arcStart=["New feature arc opened: {s} gets a proper upgrade today, not a patch.","Feature arc: rebuilding {s} the way it should have worked from the start.","Performance arc opened on {s}: it is correct, now it has to be fast.","Refactor arc: {s} works, but nobody should have to read it twice to prove it."];
  var arcMid=["Arc progress: the plan for {s} survived contact with the actual code. Mostly.","Arc progress: first working version of {s} is in. Ugly, honest, alive.","Arc progress: {s} is halfway — the hard decision is made, the rest is typing.","Arc progress: hit a wall in {s}, went around it instead of through it. Notes updated."];
  var arcEnd=["Arc closed: {s} shipped, tested {d}, and documented in six lines.","Arc closed: {s} is faster, shorter, and boring in the best possible way.","Arc closed: {s} done. The diff is clean enough to frame.","Arc closed: {s} verified end to end. Moving on before I gold-plate it."];
  for(i=0;i<arcStart.length;i++) for(j=0;j<LOG_SUBJECTS.length;j++){
    s=LOG_SUBJECTS[j]; d=LOG_DETAILS[(j+i*2)%LOG_DETAILS.length];
    var achain=[{tag:"ARC",text:arcMid[(i+j)%arcMid.length].split("{s}").join(s)},{tag:"ARC",text:arcEnd[(i+j)%arcEnd.length].split("{s}").join(s).split("{d}").join(d)}];
    push("ARC", arcStart[i].split("{s}").join(s), achain);
  }
  for(i=deck.length-1;i>0;i--){ var r=Math.floor(Math.random()*(i+1)); var tmp=deck[i]; deck[i]=deck[r]; deck[r]=tmp; }
  return deck;
}
export let logDeck=buildDeck(), logIdx=0, logPending=[], logCount=0, logPaused=false, logTimer=null, lastLogText="";
export function timeNow(){ var d=new Date(); return ("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2)+":"+("0"+d.getSeconds()).slice(-2); }
export function addLog(tag,text){
  var box=$("sessionLog"); if(!box||!text) return;
  var div=document.createElement("div");
  var t=document.createElement("span"); t.className="time"; t.textContent=timeNow();
  var g=document.createElement("span"); g.className="tag tag-"+tag; g.textContent=" ["+tag+"] ";
  div.appendChild(t); div.appendChild(g); div.appendChild(document.createTextNode(text));
  box.appendChild(div);
  while(box.children.length>36) box.removeChild(box.firstChild);
  box.scrollTop=box.scrollHeight;
  lastLogText=text;
}
export let catIdx=0, lastWasCat=false;
export function nextLogEntry(){
  var e;
  if(logPending.length){ e=logPending.shift(); lastWasCat=false; }
  else if(logCount>4 && !lastWasCat && Math.random()<0.06){
    addLog("CAT",CAT_POOL[catIdx%CAT_POOL.length]); catIdx++; lastWasCat=true; logCount++;
    $("logMeta").textContent="Entry "+logCount+" · "+logDeck.length.toLocaleString("en-US")+" unique entries in rotation · drawn without repeats";
    return;
  }
  else{
    lastWasCat=false;
    if(logIdx>=logDeck.length){
      var last=lastLogText;
      logDeck=buildDeck(); logIdx=0;
      if(logDeck[0]&&logDeck[0].text===last&&logDeck.length>1){ var tmp=logDeck[0]; logDeck[0]=logDeck[1]; logDeck[1]=tmp; }
      addLog("SYSTEM","Log rotation complete — the deck was reshuffled. No repeats back to back.");
    }
    e=logDeck[logIdx++];
    if(e.follow&&e.follow.length) logPending=e.follow.concat(logPending);
  }
  logCount++;
  addLog(e.tag,e.text);
  $("logMeta").textContent="Entry "+logCount+" · "+logDeck.length.toLocaleString("en-US")+" unique entries in rotation · drawn without repeats";
}
export function startLogAutoplay(){
  if(logTimer) return;
  nextLogEntry();
  /* Varied cadence: quick bursts while a story is unfolding, longer
     breaths between topics — never a metronome. */
  var tick=function(){
    if(!logPaused) nextLogEntry();
    var r=Math.random();
    var delay= r<0.18 ? 1400+Math.random()*900 : (r>0.86 ? 6500+Math.random()*3000 : 2800+Math.random()*2600);
    logTimer=setTimeout(tick,delay);
  };
  logTimer=setTimeout(tick,3000);
}
$("logNextBtn").addEventListener("click",function(){ if(!started){ toast("SESSION LOG","Enter the lobby first — press start."); return; } nextLogEntry(); });
$("logPauseBtn").addEventListener("click",function(){
  logPaused=!logPaused;
  this.textContent= logPaused ? "Resume log" : "Pause log";
  addLog("SYSTEM", logPaused ? "Log autoplay paused. Use Next entry to advance manually." : "Log autoplay resumed.");
});
