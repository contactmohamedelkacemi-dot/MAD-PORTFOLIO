export default function ShardSnake() {
  return (
    
      <div className="game-panel" data-game-panel="snake">
        <div className="game-hud" aria-label="Shard Snake status">
          <div className="hud-chip"><div className="hk">SCORE</div><div className="hv yellow" id="sScore">0</div></div>
          <div className="hud-chip"><div className="hk">BEST</div><div className="hv" id="sBest">0</div></div>
          <div className="hud-chip"><div className="hk">SHARDS</div><div className="hv" id="sShards">0</div></div>
          <div className="hud-chip"><div className="hk">WAVE</div><div className="hv" id="sWave">1</div></div>
          <div className="hud-chip"><div className="hk">LENGTH</div><div className="hv" id="sLen">4</div></div>
        </div>
        <div className="arena-wrap">
          <canvas id="snakeCanvas" width="640" height="440" aria-label="Shard Snake arena"></canvas>
          <div className="game-overlay show" id="snakeOverlay">
            <h3>SHARD <span>SNAKE</span></h3>
            <p id="snakeOverlayText">Steer the snake into the cyan code shards to score and grow. Walls and your own tail end the run. Every 4 shards advance the wave — and the snake gets faster every single wave, up to wave 100.</p>
            <button className="btn-yellow" id="snakeOverlayBtn" type="button">START SNAKE</button>
          </div>
        </div>
        <div className="dpad" aria-label="Snake direction pad">
          <button type="button" className="dp-up" data-dir="up" aria-label="Move up">&#9650;</button>
          <button type="button" className="dp-left" data-dir="left" aria-label="Move left">&#9664;</button>
          <button type="button" className="dp-down" data-dir="down" aria-label="Move down">&#9660;</button>
          <button type="button" className="dp-right" data-dir="right" aria-label="Move right">&#9654;</button>
        </div>
        <div className="game-controls">
          <button type="button" id="snakeStartBtn" className="primary">START</button>
          <button type="button" id="snakePauseBtn" disabled>PAUSE</button>
          <button type="button" id="snakeRestartBtn">RESTART</button>
        </div>
        <p className="game-help"><strong>Steer:</strong> WASD or arrow keys on desktop, swipe on the arena, or use the direction pad. No reversing into yourself. One life — the run ends on the first crash, so the score is about nerve as much as speed.</p>
      </div>
  );
}
