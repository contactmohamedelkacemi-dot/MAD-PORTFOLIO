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
        <p className="pa-note">Pick a game. Your best score and wave are on each door — no frame, full phone width once you are in.</p>
        <div className="pa-list" id="phoneAccessList"></div>
      </div>
      <div className="phone-gamebar" id="phoneGamebar" hidden>
        <button type="button" id="phoneBackBtn">&lt; LOBBY</button>
        <div className="pgb-mid"><strong id="phoneGameName">GAME</strong><span id="phoneGameStats">LVL 1</span></div>
        <button type="button" id="phoneFullscreenBtn" aria-label="Fullscreen">⛶ FULL</button>
        <button type="button" id="phonePauseBtn" aria-haspopup="true">II MENU</button>
        <div className="phone-pausemenu" id="phonePauseMenu" hidden>
          <button type="button" id="phoneResumeBtn">RESUME</button>
          <button type="button" id="phoneQuitBtn">BACK TO LOBBY</button>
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
