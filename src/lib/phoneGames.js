import { $ } from './dom.js';
// Phone games flow (small screens only): access screen per game with the
// player's stats first, then the game full phone width — no frame/card —
// with level + stats bar, pause menu and back-to-lobby. Desktop untouched.
import { save, GAME_IDS, GAME_NAMES, levelInfo } from './core.js';
import { setActiveGame } from './arcade.js';

const PAUSE_BTN = { storm: 'gamePauseBtn', debug: 'debugPauseBtn', breaker: 'breakerPauseBtn', reflex: 'reflexPauseBtn', snake: 'snakePauseBtn' };
const mq = window.matchMedia('(max-width:640px)');
let current = null;

function statsLine(id) {
  const g = save.games[id] || { best: 0, bestWave: 0, losses: 0 };
  return 'BEST ' + (g.best || 0) + ' · WAVE ' + (g.bestWave || 0) + '/100 · LOSSES ' + (g.losses || 0);
}
function renderAccess() {
  const list = $('phoneAccessList'); if (!list) return;
  list.innerHTML = GAME_IDS.map(function (id) {
    return '<button type="button" class="pa-door" data-enter-game="' + id + '">' +
      '<span class="pa-name">' + GAME_NAMES[id].toUpperCase() + '</span>' +
      '<span class="pa-stats">' + statsLine(id) + '</span>' +
      '<span class="pa-enter">ENTER &gt;</span></button>';
  }).join('');
  list.querySelectorAll('[data-enter-game]').forEach(function (b) {
    b.addEventListener('click', function () { enter(b.dataset.enterGame); });
  });
}
function refreshBar() {
  if (!current) return;
  $('phoneGameName').textContent = GAME_NAMES[current].toUpperCase();
  $('phoneGameStats').textContent = 'LVL ' + levelInfo(save.xp).level + ' · ' + statsLine(current);
}
function enter(id) {
  current = id;
  setActiveGame(id);
  document.body.classList.add('phone-in-game');
  $('phoneAccess').hidden = true;
  $('phoneGamebar').hidden = false;
  $('phonePauseMenu').hidden = true;
  refreshBar();
  document.querySelector('.game-card').scrollIntoView({ block: 'start' });
}
function pauseIfRunning() {
  const btn = current && $(PAUSE_BTN[current]);
  if (btn && !btn.disabled && btn.textContent.trim() === 'PAUSE') btn.click();
}
function exitToLobby() {
  pauseIfRunning();
  current = null;
  document.body.classList.remove('phone-in-game');
  $('phoneGamebar').hidden = true;
  $('phonePauseMenu').hidden = true;
  if (mq.matches) { renderAccess(); $('phoneAccess').hidden = false; }
}
function applyMode() {
  if (mq.matches) {
    if (!current) { renderAccess(); $('phoneAccess').hidden = false; }
  } else {
    $('phoneAccess').hidden = true;
    if (current) exitToLobby();
  }
}
$('phoneBackBtn').addEventListener('click', exitToLobby);
$('phoneQuitBtn').addEventListener('click', exitToLobby);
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
