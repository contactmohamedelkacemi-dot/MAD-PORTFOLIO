export default function CodeBreaker() {
  return (
    
      <div className="game-panel" data-game-panel="breaker">
        <div className="game-hud" aria-label="Code Breaker status">
          <div className="hud-chip"><div className="hk">SCORE</div><div className="hv yellow" id="bScore">0</div></div>
          <div className="hud-chip"><div className="hk">BEST</div><div className="hv" id="bBest">0</div></div>
          <div className="hud-chip"><div className="hk">WAVE</div><div className="hv" id="bWave">1</div></div>
          <div className="hud-chip"><div className="hk">SEQUENCE</div><div className="hv" id="bSeq">0</div></div>
          <div className="hud-chip"><div className="hk">SHIELD</div><div className="hv"><span className="lives-pips" id="bLives"><i></i><i></i><i></i></span></div></div>
        </div>
        <p className="breaker-status" id="breakerStatus">Press START — watch the sequence, then repeat it on the pads.</p>
        <div className="pads" role="group" aria-label="Code Breaker pads">
          <button type="button" className="pad" data-pad="0">00</button>
          <button type="button" className="pad" data-pad="1">01</button>
          <button type="button" className="pad" data-pad="2">10</button>
          <button type="button" className="pad" data-pad="3">11</button>
        </div>
        <div className="game-overlay" id="breakerOverlay">
          <h3 id="breakerOverlayTitle">SEQUENCE <span>LOST</span></h3>
          <p id="breakerOverlayText"></p>
          <button className="btn-yellow" id="breakerOverlayBtn" type="button">TRY AGAIN</button>
        </div>
        <div className="game-controls">
          <button type="button" id="breakerStartBtn" className="primary">START</button>
          <button type="button" id="breakerPauseBtn" disabled>PAUSE</button>
          <button type="button" id="breakerRestartBtn">RESTART</button>
        </div>
        <p className="game-help"><strong>Play:</strong> the pads flash a sequence — memorise it and tap it back in order. Each wave adds one more step and plays it back faster. A wrong pad costs one shield and replays the sequence. Clear wave 100's sequence to break the system for good.</p>
      </div>
  );
}
