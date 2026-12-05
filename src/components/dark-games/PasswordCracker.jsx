export default function PasswordCracker() {
  return (
    
      <div className="dark-panel active" data-dark-panel="pwd">
        <div className="dark-hud">
          <div className="hud-chip"><div className="hk">SCORE</div><div className="hv" id="pwdScore" style={{color: "#ff5a4a"}}>0</div></div>
          <div className="hud-chip"><div className="hk">BEST</div><div className="hv" id="pwdBest">0</div></div>
          <div className="hud-chip"><div className="hk">ROUND</div><div className="hv" id="pwdRound">—</div></div>
          <div className="hud-chip"><div className="hk">ATTACKER</div><div className="hv" id="pwdAttacker" style={{fontSize: "13px"}}>—</div></div>
          <div className="hud-chip"><div className="hk">SHIELD</div><div className="hv"><span className="lives-pips" id="pwdLives"><i></i><i></i><i></i></span></div></div>
        </div>
        <p className="ds-sub"><strong style={{color: "#fff"}}>How to play:</strong> press START, then type a password and run the simulated attack. Each round the attacker gets a faster rig and your password must survive longer to hold. Dictionary words fall instantly. Three shields — lose them all and the vault is empty.</p>
        <label htmlFor="pwdInput" style={{fontFamily: "'JetBrains Mono',monospace", fontSize: "11px", letterSpacing: ".14em", color: "#ff8a7a"}}>TEST PASSWORD (NEVER TYPE A REAL ONE HERE)</label>
        <input className="dark-input" id="pwdInput" type="text" autoComplete="off" autoCapitalize="off" spellCheck="false" placeholder="try: password … then try a long passphrase" style={{marginTop: "8px"}} />
        <div className="meter" aria-hidden="true"><div className="meter-fill" id="pwdMeter"></div></div>
        <div className="dark-status" id="pwdAnalysis">Strength analysis appears as you type.</div>
        <div className="meter" aria-hidden="true"><div className="meter-fill" id="pwdAttackBar" style={{background: "var(--green)"}}></div></div>
        <div className="dark-status" id="pwdStatus">Attacker idle. Press START CHALLENGE when ready.</div>
        <div className="ds-actions">
          <button type="button" className="dark-btn" id="pwdStartBtn">START CHALLENGE</button>
          <button type="button" className="dark-btn green" id="pwdTestBtn">RUN SIMULATED ATTACK</button>
        </div>
        <div className="dark-lesson"><strong>HOW THIS CAN HACK YOU</strong>Attackers steal password databases, then crack them offline at billions of guesses per second — a short or common password falls in seconds, and if you reused it, every account falls with it.<br /><strong style={{marginTop: "8px"}}>PROTECT YOURSELF</strong>Use a long unique passphrase per site (a password manager remembers them), and turn on 2FA — even a cracked password is useless to an attacker who cannot pass the second factor.</div>
      </div>
  );
}
