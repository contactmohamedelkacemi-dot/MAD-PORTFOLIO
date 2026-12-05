export default function StormProtocol() {
  return (
    
      <div className="game-panel active" data-game-panel="storm">
        <div className="game-hud" aria-label="Storm Protocol status">
          <div className="hud-chip"><div className="hk">SCORE</div><div className="hv yellow" id="hudScore">0</div></div>
          <div className="hud-chip"><div className="hk">BEST</div><div className="hv" id="hudBest">0</div></div>
          <div className="hud-chip"><div className="hk">COMBO</div><div className="hv" id="hudCombo">&times;1</div></div>
          <div className="hud-chip"><div className="hk">WAVE</div><div className="hv" id="hudWave">1</div></div>
          <div className="hud-chip"><div className="hk">SPEED</div><div className="hv" id="hudSpeed">&times;1.0</div></div>
          <div className="hud-chip"><div className="hk">FREEZE</div><div className="hv" id="hudFreeze">—</div></div>
          <div className="hud-chip"><div className="hk">BOOST &times;2</div><div className="hv" id="hudBoost">—</div></div>
          <div className="hud-chip"><div className="hk">SHIELD</div><div className="hv"><span className="lives-pips" id="hudLives"><i></i><i></i><i></i></span></div></div>
        </div>
        <div className="arena-wrap">
          <canvas id="gameCanvas" width="640" height="440" aria-label="Storm Protocol arena. Use the controls below the arena to play on touch screens."></canvas>
          <div className="game-overlay show" id="gameOverlay">
            <h3>STORM <span>PROTOCOL</span></h3>
            <p id="overlayText">Pilot the orb through the storm. Collect falling code shards to score and build your combo. Lightning is always telegraphed first — when a column lights up, move out of it. The storm keeps getting faster the longer you survive. You have three shield charges.</p>
            <button className="btn-yellow" id="overlayBtn" type="button">START RUN</button>
          </div>
        </div>
        <div className="game-controls">
          <button type="button" id="gameStartBtn" className="primary">START</button>
          <button type="button" id="gamePauseBtn" disabled>PAUSE</button>
          <button type="button" id="dashBtn" disabled>DASH</button>
        </div>
        <p className="game-help"><strong>Move:</strong> WASD or arrow keys on desktop, drag on the arena on touch screens. <strong>Dash:</strong> Space, or the DASH button — a short burst that makes you untouchable, on a cooldown. <strong>Speed:</strong> shard fall speed, strike rate and strike speed all keep rising with time and waves — wave 100 ends the storm. <strong>Scoring:</strong> each blue shard is worth 10 points times your combo. Getting struck resets the combo and costs one shield charge.</p>
        <p className="shard-legend" aria-label="Shard legend"><span><b className="sl-blue">&#9670; BLUE</b> standard shard — score &amp; combo</span><span><b className="sl-gold">&#9733; GOLD</b> rare — big score + bonus XP</span><span><b className="sl-green">&#11042; GREEN</b> freezes all lightning for 6s</span><span><b className="sl-orange">&#9650; ORANGE</b> &times;2 score &amp; XP for 10s</span></p>
      </div>
  );
}
