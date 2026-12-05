export default function FirewallDefender() {
  return (
    
      <div className="dark-panel" data-dark-panel="fw">
        <div className="dark-hud">
          <div className="hud-chip"><div className="hk">SCORE</div><div className="hv" id="fwScore" style={{color: "#ff5a4a"}}>0</div></div>
          <div className="hud-chip"><div className="hk">BEST</div><div className="hv" id="fwBest">0</div></div>
          <div className="hud-chip"><div className="hk">WAVE</div><div className="hv" id="fwWave">1</div></div>
          <div className="hud-chip"><div className="hk">BLOCKED</div><div className="hv" id="fwBlocked">0</div></div>
          <div className="hud-chip"><div className="hk">INTEGRITY</div><div className="hv" id="fwIntegrity">100%</div></div>
        </div>
        <p className="ds-sub"><strong style={{color: "#fff"}}>How to play:</strong> a packet arrives — read what it is doing and pick the matching defence before it breaches. The wrong tool wastes the moment, letting normal traffic through matters too, and every wave arrives faster. Block 30 attacks to hold the line.</p>
        <div className="meter" aria-hidden="true"><div className="meter-fill" id="fwBreachBar" style={{width: "0"}}></div></div>
        <div className="packet-card" id="fwPacket"><b>NO INCOMING PACKET</b><br />Press START DEFENCE to open the firewall.</div>
        <div className="def-grid" id="fwDefs">
          <button type="button" data-def="block">■ BLOCK IP / CLOSE PORT</button>
          <button type="button" data-def="rate">■ RATE LIMIT + LOCKOUT</button>
          <button type="button" data-def="quar">■ QUARANTINE / ANTIVIRUS</button>
          <button type="button" data-def="scale">■ ABSORB / SCALE (CDN)</button>
          <button type="button" data-def="waf">■ WAF + PATCH</button>
          <button type="button" data-def="allow">■ ALLOW TRAFFIC</button>
        </div>
        <div className="dark-status" id="fwStatus">Firewall offline. Press START DEFENCE.</div>
        <div className="ds-actions">
          <button type="button" className="dark-btn" id="fwStartBtn">START DEFENCE</button>
          <button type="button" className="dark-btn secondary" id="fwPauseBtn" disabled>PAUSE</button>
        </div>
        <div className="dark-lesson"><strong>HOW THIS CAN HACK YOU</strong>Your home router and accounts face the same menu: scans looking for open ports, brute-force login attempts, malware downloads and injection attacks on sites you use.<br /><strong style={{marginTop: "8px"}}>PROTECT YOURSELF</strong>Keep software patched, close services you do not use, turn on MFA and login alerts, use a password manager so rate limits are not your only wall — and keep backups, so a breach is a bad day, not a disaster.</div>
      </div>
  );
}
