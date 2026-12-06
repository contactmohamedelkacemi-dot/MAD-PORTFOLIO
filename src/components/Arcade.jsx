import StormProtocol from './games/StormProtocol.jsx';
import DebugRush from './games/DebugRush.jsx';
import CodeBreaker from './games/CodeBreaker.jsx';
import LightningReflex from './games/LightningReflex.jsx';
import ShardSnake from './games/ShardSnake.jsx';

export default function Arcade() {
  return (
  
    <section className="card game-card" aria-label="Arcade — five offline games">
      <h2>Arcade <em>5 games · Offline · Waves 1–100</em></h2>
      <div className="phone-access" id="phoneAccess" aria-label="Choose a game">
        <p className="pa-note">Pick a game — it opens on the whole screen.</p>
        <div className="pa-list" id="phoneAccessList"></div>
      </div>
      <div className="phone-gamebar" id="phoneGamebar" hidden>
        <div className="pgb-score"><span id="phoneHudScore">0</span><small id="phoneHudSub">WAVE 1</small></div>
        <div className="pgb-mini"><span id="phoneHudA">COMBO ×1</span><span id="phoneHudB">SPEED ×1.0</span></div>
        <button type="button" id="phonePauseBtn" className="pgb-stop" aria-label="Stop — stats, resume, back to lobby" aria-haspopup="true">■</button>
        <div className="phone-pausemenu" id="phonePauseMenu" hidden>
          <strong id="phoneGameName">GAME</strong>
          <div className="ppm-stats" id="phonePanelStats"></div>
          <button type="button" id="phoneResumeBtn">RESUME</button>
          <button type="button" id="phoneRestartBtn">RESTART</button>
          <button type="button" id="phoneFullscreenBtn">EXIT FULLSCREEN</button>
          <button type="button" id="phoneGamesLobbyBtn">BACK TO GAMES LOBBY</button>
          <button type="button" id="phoneQuitBtn">BACK TO LOBBY</button>
        </div>
        <button type="button" id="phoneDashBtn" className="pgb-dash" hidden>DASH</button>
        <div className="pgb-hearts" id="phoneHearts" aria-label="Shield hearts"><i></i><i></i><i></i></div>
      </div>
      <div className="rotate-hint" id="rotateHint" hidden role="dialog" aria-label="Choose phone orientation">
        <div className="rh-phone"><span></span></div>
        <strong>ROTATE YOUR PHONE?</strong>
        <small>Landscape or portrait — the game stays full screen either way.</small>
        <div className="rh-actions">
          <button type="button" id="rotateChoiceBtn">ROTATE</button>
          <button type="button" id="keepPortraitBtn">KEEP PORTRAIT</button>
        </div>
      </div>
      <div className="game-tabs" role="tablist" aria-label="Choose a game">
        <button type="button" className="active" data-game-tab="storm" role="tab"><span className="gt-name">STORM PROTOCOL</span><span className="gt-best" id="gtBest-storm">BEST WAVE 0</span></button>
        <button type="button" data-game-tab="debug" role="tab"><span className="gt-name">DEBUG RUSH</span><span className="gt-best" id="gtBest-debug">BEST WAVE 0</span></button>
        <button type="button" data-game-tab="breaker" role="tab"><span className="gt-name">CODE BREAKER</span><span className="gt-best" id="gtBest-breaker">BEST WAVE 0</span></button>
        <button type="button" data-game-tab="reflex" role="tab"><span className="gt-name">LIGHTNING REFLEX</span><span className="gt-best" id="gtBest-reflex">BEST WAVE 0</span></button>
        <button type="button" data-game-tab="snake" role="tab"><span className="gt-name">SHARD SNAKE</span><span className="gt-best" id="gtBest-snake">BEST WAVE 0</span></button>
      </div>
      <StormProtocol />
      <DebugRush />
      <CodeBreaker />
      <LightningReflex />
      <ShardSnake />
  </section>
  );
}
