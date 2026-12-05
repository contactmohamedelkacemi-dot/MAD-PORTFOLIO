export default function LightningReflex() {
  return (
    
      <div className="game-panel" data-game-panel="reflex">
        <div className="game-hud" aria-label="Lightning Reflex status">
          <div className="hud-chip"><div className="hk">SCORE</div><div className="hv yellow" id="rScore">0</div></div>
          <div className="hud-chip"><div className="hk">BEST</div><div className="hv" id="rBest">0</div></div>
          <div className="hud-chip"><div className="hk">WAVE</div><div className="hv" id="rWave">1</div></div>
          <div className="hud-chip"><div className="hk">TARGET</div><div className="hv" id="rTarget">430ms</div></div>
          <div className="hud-chip"><div className="hk">LAST</div><div className="hv" id="rLast">—</div></div>
          <div className="hud-chip"><div className="hk">SHIELD</div><div className="hv"><span className="lives-pips" id="rLives"><i></i><i></i><i></i></span></div></div>
        </div>
        <div className="reflex-stage" id="reflexStage" role="button" tabIndex="0" aria-label="Lightning Reflex stage. Tap when it flashes STRIKE.">
          <div className="rs-big" id="reflexBig">LIGHTNING REFLEX</div>
          <div className="rs-sub" id="reflexSub">Wait for the stage to flash yellow and shout STRIKE — then tap as fast as you can. Tapping early, tapping a HOLD fake-out, or beating the target too slowly costs a shield.</div>
        </div>
        <div className="game-controls">
          <button type="button" id="reflexStartBtn" className="primary">START</button>
          <button type="button" id="reflexPauseBtn" disabled>PAUSE</button>
          <button type="button" id="reflexRestartBtn">RESTART</button>
        </div>
        <p className="game-help"><strong>Play:</strong> press START, wait on red, and strike the instant the stage turns yellow. Amber HOLD flashes are fake-outs — striking one costs a shield. Every 3 clean strikes advance the wave and the allowed reaction time tightens, down to a 160ms floor at wave 100.</p>
      </div>
  );
}
