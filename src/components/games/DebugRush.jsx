export default function DebugRush() {
  return (
    
      <div className="game-panel" data-game-panel="debug">
        <div className="game-hud" aria-label="Debug Rush status">
          <div className="hud-chip"><div className="hk">SCORE</div><div className="hv yellow" id="dScore">0</div></div>
          <div className="hud-chip"><div className="hk">BEST</div><div className="hv" id="dBest">0</div></div>
          <div className="hud-chip"><div className="hk">SQUASHED</div><div className="hv" id="dSquashed">0</div></div>
          <div className="hud-chip"><div className="hk">WAVE</div><div className="hv" id="dWave">1</div></div>
          <div className="hud-chip"><div className="hk">SHIELD</div><div className="hv"><span className="lives-pips" id="dLives"><i></i><i></i><i></i></span></div></div>
        </div>
        <div className="arena-wrap">
          <div className="arena-dom" id="debugArena" aria-label="Debug Rush arena"></div>
          <div className="game-overlay show" id="debugOverlay">
            <h3>DEBUG <span>RUSH</span></h3>
            <p id="debugOverlayText">Bugs are loose in the codebase. Tap or click the red bug tiles before they cross the arena and escape. Never touch the green clean-code tiles — squashing good code costs a shield, and so does every bug that gets away. Waves get faster and denser. Three shields.</p>
            <button className="btn-yellow" id="debugOverlayBtn" type="button">START DEBUGGING</button>
          </div>
        </div>
        <div className="game-controls">
          <button type="button" id="debugStartBtn" className="primary">START</button>
          <button type="button" id="debugPauseBtn" disabled>PAUSE</button>
          <button type="button" id="debugRestartBtn">RESTART</button>
        </div>
        <p className="game-help"><strong>Play:</strong> tap or click red tiles (ERR, NaN, null.ref…) to squash them for points. Green tiles are clean code — leave them alone. A bug that escapes off the right edge costs one shield. Every 7 bugs squashed advances the wave; speed and spawn rate rise every wave, all the way to wave 100.</p>
      </div>
  );
}
