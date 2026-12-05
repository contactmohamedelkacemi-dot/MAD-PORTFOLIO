export default function TerminalIntrusion() {
  return (
    
      <div className="dark-panel" data-dark-panel="term">
        <div className="dark-hud">
          <div className="hud-chip"><div className="hk">SCORE</div><div className="hv" id="tmScore" style={{color: "#ff5a4a"}}>1000</div></div>
          <div className="hud-chip"><div className="hk">BEST</div><div className="hv" id="tmBest">0</div></div>
          <div className="hud-chip"><div className="hk">STEP</div><div className="hv" id="tmStep">0/4</div></div>
          <div className="hud-chip"><div className="hk">PATCH TRIES</div><div className="hv" id="tmTries">3</div></div>
        </div>
        <p className="ds-sub"><strong style={{color: "#fff"}}>How to play:</strong> you are inside a sandboxed fake server — nothing here is real. Explore with safe simulated commands, find the exposed weakness, then patch it before three failed patch attempts lock you out. Type <b style={{color: "#fff"}}>help</b> to list commands. Every command costs 10 points.</p>
        <ul className="obj-list" id="tmObjs">
          <li data-obj="scan"><span className="obj-box"></span><span>RECON — scan the server and map its open ports</span></li>
          <li data-obj="config"><span className="obj-box"></span><span>INSPECT — read the server config file</span></li>
          <li data-obj="weak"><span className="obj-box"></span><span>IDENTIFY — name the exposed weakness</span></li>
          <li data-obj="patch"><span className="obj-box"></span><span>PATCH — close the hole and secure the server</span></li>
        </ul>
        <div className="term-box" id="tmOut" aria-live="polite"></div>
        <form className="term-input-row" id="tmForm">
          <input className="dark-input" id="tmInput" type="text" autoComplete="off" autoCapitalize="off" spellCheck="false" placeholder="type a command — try: help" aria-label="Terminal command input" />
          <button type="submit" className="dark-btn">RUN</button>
        </form>
      <div className="term-chips" aria-label="Tap a command">
        {['help', 'scan', 'ls', 'cd server', 'cat config.env', 'patch', 'clear'].map((c) => (
          <button key={c} type="button" className="term-chip" data-term-cmd={c}>{c}</button>
        ))}
      </div>
        <div className="ds-actions">
          <button type="button" className="dark-btn secondary" id="tmHintBtn">HINT</button>
          <button type="button" className="dark-btn" id="tmResetBtn">RESET SANDBOX</button>
        </div>
        <div className="dark-lesson"><strong>HOW THIS CAN HACK YOU</strong>Attackers think in exactly these steps: scan for open services, read what leaks, find the one weak default — a default password, an unpatched service, a public database port — and walk in.<br /><strong style={{marginTop: "8px"}}>PROTECT YOURSELF</strong>Change every default password, expose nothing to the internet you do not have to, patch promptly, and audit your own setup the way an attacker would — before one does.</div>
      </div>
  );
}
