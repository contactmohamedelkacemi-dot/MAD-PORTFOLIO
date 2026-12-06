import PasswordCracker from './dark-games/PasswordCracker.jsx';
import PhishingOrReal from './dark-games/PhishingOrReal.jsx';
import FirewallDefender from './dark-games/FirewallDefender.jsx';
import TerminalIntrusion from './dark-games/TerminalIntrusion.jsx';

export default function Hackside() {
  return (
  <div id="darksideView" hidden>
    <div className="ds-top">
      <div>
        <div className="ds-title">DARK<b>SIDE</b> <span>//</span> HACKSIDE</div>
        <div className="ds-badge" style={{marginTop: "8px", display: "inline-block"}}>SIMULATED TRAFFIC · EDUCATIONAL DEMO · NOT REAL LIVE DATA</div>
      </div>
      <button type="button" className="ds-back" id="closeDarksideBtn">&lt; BACK TO LOBBY</button>
    </div>
    <p className="ds-sub" style={{marginBottom: "14px"}}>Everything here is simulated inside this page: no real targets, no real attacks, no real data. The map invents traffic so you can see what attack patterns look like — and the four dark games let you try the attacker's methods safely, so you learn exactly how an account like yours gets hacked, and how to stop it. XP earned here goes into the same saved level as the lobby.</p>

    <section className="ds-card" aria-label="Simulated world attack traffic">
      <h2>World attack traffic <em>SIMULATED</em></h2>
      <canvas id="worldCanvas" width="800" height="400" aria-label="Animated simulated world map with attack arcs between cities"></canvas>
      <div className="ds-stats">
        <div className="ds-stat"><div className="k">ATTACKS / MIN (SIM)</div><div className="v red" id="dsPerMin">0</div></div>
        <div className="ds-stat"><div className="k">TOTAL SIMULATED</div><div className="v" id="dsTotal">0</div></div>
        <div className="ds-stat"><div className="k">ACTIVE ARCS</div><div className="v" id="dsArcs">0</div></div>
        <div className="ds-stat"><div className="k">TOP TARGET</div><div className="v green" id="dsTopTarget" style={{fontSize: "14px"}}>—</div></div>
      </div>
      <div className="ds-feed" id="attackFeed" aria-live="polite" aria-label="Simulated attack feed"></div>
      <div className="ds-cols" style={{marginTop: "12px"}}>
        <div><div className="ds-list" id="dsTopCountries"><b>TOP TARGETED COUNTRIES (SIM)</b><br />—</div></div>
        <div><div className="ds-list" id="dsTopTypes"><b>ATTACK TYPES (SIM)</b><br />—</div></div>
      </div>
    </section>

    <section className="ds-card dark-games-card" aria-label="Dark games">
      <h2>Dark games <em>LEARN THE ATTACK · BUILD THE DEFENCE</em></h2>
      <button type="button" className="ds-fullscreen" id="darkFullscreenBtn">⛶ FULLSCREEN</button>
      <div className="dark-tabs" role="tablist" aria-label="Choose a dark game">
        <button type="button" className="active" data-dark-tab="pwd" role="tab">PASSWORD<br />CRACKER</button>
        <button type="button" data-dark-tab="phish" role="tab">PHISHING<br />OR REAL?</button>
        <button type="button" data-dark-tab="fw" role="tab">FIREWALL<br />DEFENDER</button>
        <button type="button" data-dark-tab="term" role="tab">TERMINAL<br />INTRUSION</button>
      </div>
      <PasswordCracker />
      <PhishingOrReal />
      <FirewallDefender />
      <TerminalIntrusion />
    </section>
    <p className="ds-sub" style={{fontFamily: "'JetBrains Mono',monospace", fontSize: "11px", color: "#a88a85"}}>END OF DARKSIDE // All traffic and systems on this page are simulated for education. Your lobby level, XP and achievements are shared and already saved.</p>
  </div>
  );
}
