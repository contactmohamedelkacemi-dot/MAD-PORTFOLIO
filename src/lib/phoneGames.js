import { $ } from './dom.js';
// Phone games flow (small screens only): access screen per game with the
// player's stats first, then the game full phone width — no frame/card —
// with level + stats bar, pause menu and back-to-lobby. Desktop untouched.
import { save, GAME_IDS, GAME_NAMES, levelInfo } from './core.js';
import { setActiveGame } from './arcade.js';

const PAUSE_BTN = { storm: 'gamePauseBtn', debug: 'debugPauseBtn', breaker: 'breakerPauseBtn', reflex: 'reflexPauseBtn', snake: 'snakePauseBtn' };
const START_BTN = { storm: 'gameStartBtn', debug: 'debugStartBtn', breaker: 'breakerStartBtn', reflex: 'reflexStartBtn', snake: 'snakeStartBtn' };
const LIVES_EL = { storm: 'hudLives', debug: 'dLives', breaker: 'bLives', reflex: 'rLives', snake: null };
const mq = window.matchMedia('(max-width:640px), ((orientation:landscape) and (max-height:500px) and (max-width:950px))');
let current = null;

function statsLine(id) {
  const g = save.games[id] || { best: 0, bestWave: 0, losses: 0 };
  return 'BEST ' + (g.best || 0) + ' · W' + (g.bestWave || 0) + '/100 · L' + (g.losses || 0);
}
function renderAccess() {
  const list = $('phoneAccessList'); if (!list) return;
  list.innerHTML = GAME_IDS.map(function (id, i) {
    return '<button type="button" class="pa-door" data-enter-game="' + id + '">' +
      '<span class="pa-idx">0' + (i + 1) + '</span>' +
      '<span class="pa-main"><span class="pa-name">' + GAME_NAMES[id] + '</span>' +
      '<span class="pa-stats">' + statsLine(id) + '</span></span>' +
      '<span class="pa-enter" aria-hidden="true">›</span></button>';
  }).join('');
  list.querySelectorAll('[data-enter-game]').forEach(function (b) {
    b.addEventListener('click', function () { enter(b.dataset.enterGame); });
  });
}
const HUD_MAP = {
  storm:   { score: 'hudScore', sub: ['WAVE', 'hudWave'], a: ['COMBO', 'hudCombo'], b: ['SPEED', 'hudSpeed'] },
  debug:   { score: 'dScore', sub: ['WAVE', 'dWave'], a: ['SQUASHED', 'dSquashed'], b: ['BEST', 'dBest'] },
  breaker: { score: 'bScore', sub: ['WAVE', 'bWave'], a: ['SEQUENCE', 'bSeq'], b: ['BEST', 'bBest'] },
  reflex:  { score: 'rScore', sub: ['WAVE', 'rWave'], a: ['TARGET', 'rTarget'], b: ['LAST', 'rLast'] },
  snake:   { score: 'sScore', sub: ['WAVE', 'sWave'], a: ['SHARDS', 'sShards'], b: ['LENGTH', 'sLen'] }
};
function hudText(id) { const el = $(id); return el ? el.textContent.trim() : '—'; }
function refreshBar() {
  if (!current) return;
  const m = HUD_MAP[current];
  $('phoneGameName').textContent = GAME_NAMES[current].toUpperCase() + ' · LVL ' + levelInfo(save.xp).level;
  $('phoneHudScore').textContent = hudText(m.score);
  $('phoneHudSub').textContent = m.sub[0] + ' ' + hudText(m.sub[1]);
  $('phoneHudA').textContent = m.a[0] + ' ' + hudText(m.a[1]);
  $('phoneHudB').textContent = m.b[0] + ' ' + hudText(m.b[1]);
  const hearts = $('phoneHearts');
  if (hearts) {
    const src = LIVES_EL[current] && $(LIVES_EL[current]);
    const total = 3;
    const on = src ? src.querySelectorAll('i:not(.off)').length : 3;
    hearts.innerHTML = Array.from({length: total}, function (_, i) { return '<i class="' + (i < on ? '' : 'off') + '"></i>'; }).join('');
  }
  const dash = $('phoneDashBtn');
  if (dash) { dash.hidden = current !== 'storm'; const db = $('dashBtn'); if (db) { dash.textContent = db.textContent; dash.disabled = db.disabled; } }
  // Full stats for the stop panel, read from the game's own HUD chips.
  const panel = document.querySelector('[data-game-panel="' + current + '"]');
  const chips = panel ? panel.querySelectorAll('.hud-chip') : [];
  $('phonePanelStats').innerHTML = Array.prototype.map.call(chips, function (c) {
    const k = c.querySelector('.hk'), v = c.querySelector('.hv');
    let val = v ? v.textContent.trim() : '';
    if (!val && v) val = v.querySelectorAll('i:not(.off)').length + ' / ' + v.querySelectorAll('i').length;
    return '<div><span>' + (k ? k.textContent.trim() : '') + '</span><b>' + val + '</b></div>';
  }).join('') + '<div><span>SAVED</span><b>' + statsLine(current) + '</b></div>';
}
setInterval(function () { if (current && mq.matches) refreshBar(); }, 250);
function showRotateHint() {
  const hint = $('rotateHint'); if (!hint) return;
  if (window.innerWidth > window.innerHeight) { hint.hidden = true; return; }
  // Longer choice prompt: animation loops until the player chooses
  // ROTATE / KEEP PORTRAIT, or physically rotates to landscape.
  hint.hidden = false;
  hint.classList.remove('rh-play'); void hint.offsetWidth; hint.classList.add('rh-play');
}
function hideRotateHint() { const hint = $('rotateHint'); if (hint) hint.hidden = true; }
window.addEventListener('resize', function () {
  const hint = $('rotateHint');
  if (hint && window.innerWidth > window.innerHeight) hint.hidden = true;
});
function enter(id) {
  current = id;
  showRotateHint();
  setActiveGame(id);
  document.body.classList.add('phone-in-game');
  $('phoneAccess').hidden = true;
  $('phoneGamebar').hidden = false;
  $('phonePauseMenu').hidden = true;
  refreshBar();
  window.dispatchEvent(new Event('resize'));
  document.querySelector('.game-card').scrollIntoView({ block: 'start' });
  // Entering a game = whole screen (door tap is the user gesture).
  toggleGameFullscreen(document.querySelector('.game-card'), $('phoneFullscreenBtn'), true, false);
}
function pauseIfRunning() {
  const btn = current && $(PAUSE_BTN[current]);
  if (btn && !btn.disabled && btn.textContent.trim() === 'PAUSE') btn.click();
}
function exitGame() {
  if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
  document.querySelectorAll('.pseudo-fullscreen').forEach(function (el) { el.classList.remove('pseudo-fullscreen'); });
  if (screen.orientation && screen.orientation.unlock) { try { screen.orientation.unlock(); } catch (e) {} }
  pauseIfRunning();
  current = null;
  hideRotateHint();
  document.body.classList.remove('phone-in-game');
  $('phoneGamebar').hidden = true;
  $('phonePauseMenu').hidden = true;
  if (mq.matches) { renderAccess(); $('phoneAccess').hidden = false; }
}
function exitToGamesLobby() {
  exitGame();
  const access = $('phoneAccess');
  if (access) access.scrollIntoView({ block: 'start' });
}
function exitToLobby() {
  exitGame();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function applyMode() {
  if (mq.matches) {
    if (!current) { renderAccess(); $('phoneAccess').hidden = false; }
  } else {
    $('phoneAccess').hidden = true;
    // Rotating to landscape must never kick the player out mid-game.
    if (current && !document.fullscreenElement && window.innerWidth > 950) exitToLobby();
  }
}
$('phoneQuitBtn').addEventListener('click', exitToLobby);
const gamesLobbyBtn = $('phoneGamesLobbyBtn');
if (gamesLobbyBtn) gamesLobbyBtn.addEventListener('click', exitToGamesLobby);
const keepPortraitBtn = $('keepPortraitBtn');
if (keepPortraitBtn) keepPortraitBtn.addEventListener('click', function () {
  if (screen.orientation && screen.orientation.unlock) { try { screen.orientation.unlock(); } catch (e) {} }
  hideRotateHint();
});
const rotateChoiceBtn = $('rotateChoiceBtn');
if (rotateChoiceBtn) rotateChoiceBtn.addEventListener('click', async function () {
  // Player chose landscape: lock if the browser allows it; if not, the
  // prompt stays until they physically rotate or choose KEEP PORTRAIT.
  try {
    if (!document.fullscreenElement && !document.querySelector('.pseudo-fullscreen')) {
      await toggleGameFullscreen(document.querySelector('.game-card'), $('phoneFullscreenBtn'), true, true);
    } else if (screen.orientation && screen.orientation.lock) {
      await screen.orientation.lock('landscape');
    }
  } catch (e) { /* unsupported: wait for physical rotation */ }
  if (window.innerWidth > window.innerHeight) hideRotateHint();
});
$('phoneRestartBtn').addEventListener('click', function () {
  $('phonePauseMenu').hidden = true;
  const btn = current && $(START_BTN[current]);
  if (btn) btn.click();
});
const phoneDash = $('phoneDashBtn');
if (phoneDash) phoneDash.addEventListener('click', function () { const db = $('dashBtn'); if (db && !db.disabled) db.click(); });
$('phonePauseBtn').addEventListener('click', function () {
  const menu = $('phonePauseMenu');
  const opening = menu.hidden;
  menu.hidden = !opening;
  if (opening) { pauseIfRunning(); refreshBar(); }
});
$('phoneResumeBtn').addEventListener('click', function () {
  $('phonePauseMenu').hidden = true;
  const btn = current && $(PAUSE_BTN[current]);
  if (btn && !btn.disabled && btn.textContent.trim() === 'RESUME') btn.click();
});
if (mq.addEventListener) mq.addEventListener('change', applyMode);
applyMode();

// ---------- Fullscreen gaming zone ----------
// FULL button puts the whole game card into the Fullscreen API so the game
// takes the entire phone screen; landscape lock where supported, graceful
// fallback (portrait fullscreen still fills the viewport) everywhere else.
async function toggleGameFullscreen(container, btn, forceEnter, lockLandscape) {
  if (forceEnter && (document.fullscreenElement || (container && container.classList.contains('pseudo-fullscreen')))) return;
  if (document.fullscreenElement) { await document.exitFullscreen().catch(function () {}); return; }
  if (container && container.classList.contains('pseudo-fullscreen')) {
    container.classList.remove('pseudo-fullscreen'); syncFullscreenBtn(); return;
  }
  let entered = false;
  if (container && container.requestFullscreen) {
    try { await container.requestFullscreen(); entered = !!document.fullscreenElement; }
    catch (e) { entered = false; }
  }
  if (entered && lockLandscape !== false) {
    if (screen.orientation && screen.orientation.lock) {
      try { await screen.orientation.lock('landscape'); } catch (e) { /* unsupported: stay portrait */ }
    }
  } else if (container) {
    // Fallback (e.g. iPhone Safari): fixed overlay filling the whole screen.
    container.classList.add('pseudo-fullscreen');
    container.scrollTop = 0;
  }
  syncFullscreenBtn();
}
function syncFullscreenBtn() {
  const on = !!document.fullscreenElement || !!document.querySelector('.pseudo-fullscreen');
  document.body.classList.toggle('game-fullscreen', on);
  const b = $('phoneFullscreenBtn');
  if (b) b.textContent = on ? 'EXIT FULLSCREEN' : 'FULLSCREEN';
  const db = $('darkFullscreenBtn');
  if (db) db.textContent = on ? '⛶ EXIT FULLSCREEN' : '⛶ FULLSCREEN';
  if (!on && screen.orientation && screen.orientation.unlock) {
    try { screen.orientation.unlock(); } catch (e) {}
  }
}
const fsBtn = $('phoneFullscreenBtn');
if (fsBtn) fsBtn.addEventListener('click', function () {
  toggleGameFullscreen(document.querySelector('.game-card'), fsBtn);
});
const darkFsBtn = $('darkFullscreenBtn');
if (darkFsBtn) darkFsBtn.addEventListener('click', function () {
  toggleGameFullscreen(document.querySelector('.dark-games-card'), darkFsBtn);
});
document.addEventListener('fullscreenchange', syncFullscreenBtn);
