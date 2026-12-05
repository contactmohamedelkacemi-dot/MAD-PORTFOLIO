export default function PhishingOrReal() {
  return (
    
      <div className="dark-panel" data-dark-panel="phish">
        <div className="dark-hud">
          <div className="hud-chip"><div className="hk">SCORE</div><div className="hv" id="phScore" style={{color: "#ff5a4a"}}>0</div></div>
          <div className="hud-chip"><div className="hk">BEST</div><div className="hv" id="phBest">0</div></div>
          <div className="hud-chip"><div className="hk">ROUND</div><div className="hv" id="phRound">—</div></div>
          <div className="hud-chip"><div className="hk">STREAK</div><div className="hv" id="phStreak">0</div></div>
          <div className="hud-chip"><div className="hk">SHIELD</div><div className="hv"><span className="lives-pips" id="phLives"><i></i><i></i><i></i></span></div></div>
        </div>
        <p className="ds-sub"><strong style={{color: "#fff"}}>How to play:</strong> read each message like a detective — sender address, link domain, urgency, requests. Call it PHISHING or LEGIT before the timer runs out. Wrong calls cost a shield. Ten rounds, and they get subtler.</p>
        <div className="meter" aria-hidden="true"><div className="meter-fill good" id="phTimerBar" style={{width: "100%"}}></div></div>
        <div className="mail-card" id="phCard"><div className="mh">NO ACTIVE ROUND</div>Press START to receive the first message.</div>
        <div className="dark-status" id="phStatus">Inbox quiet. Press START.</div>
        <div className="ds-actions">
          <button type="button" className="dark-btn" id="phStartBtn">START</button>
          <button type="button" className="dark-btn secondary" id="phRestartBtn">RESTART</button>
        </div>
        <div className="ds-actions">
          <button type="button" className="dark-btn" id="phBtnPhish" disabled>⚠ PHISHING</button>
          <button type="button" className="dark-btn green" id="phBtnLegit" disabled>✓ LEGIT</button>
        </div>
        <div className="dark-lesson"><strong>HOW THIS CAN HACK YOU</strong>Most account takeovers start with one convincing message: a fake login page harvests your password, or a rushed "verify now" makes you hand over a 2FA code.<br /><strong style={{marginTop: "8px"}}>PROTECT YOURSELF</strong>Check the sender's actual domain, never log in from a message link — open the app or type the address yourself — and treat urgency as a red flag, not a reason to hurry.</div>
      </div>
  );
}
