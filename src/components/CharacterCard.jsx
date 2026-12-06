export default function CharacterCard() {
  return (
  
    <section className="card char-card" aria-label="Character">
      <div className="avatar-wrap">
        <button className="avatar-btn" id="avatarBtn" type="button" aria-label="Portrait of Mad — tap it five times for a surprise">
          <img src="/assets/avatar-pixel.png" alt="Pixel-art portrait of Mad — hood up, curly hair, black balaclava, small black cat on his shoulder" width="512" height="512" />
        </button>
      </div>
      <div className="tap-hint" id="tapHint">Tap the portrait &times; <span id="tapCount">0</span>/5 — something is hidden here</div>
      <h1 className="char-name">MAD</h1>
      <div className="char-class" id="charClass">CLASS: NIGHT CODER</div>
      <div className="char-meta">
        <span className="chip"><span className="dot"></span> <strong>ONLINE</strong>&nbsp;· Bouznika</span>
        <span className="chip">LVL <strong>&nbsp;<span id="lvlVal">1</span></strong></span>
        <span className="chip">GUILD <strong>&nbsp;NIGHT SHIFT</strong></span>
      </div>
      <div className="xp-track"><div className="xp-fill" id="xpFill"></div></div>
      <div className="xp-label" id="xpLabel">XP 0 / 1,000 — next level at 1,000</div>
      <p className="save-note">Progress is saved in this browser: level, XP, achievements, your current status, and your best score and wave in every game survive a reload.</p>
      <button className="btn-reset" id="resetBtn" type="button">RESET PROGRESS</button>

      <div className="mood-head"><span>Current status</span><em id="moodName">FOCUS</em></div>
      <div className="mood-row" id="moodRow">
        <button type="button" data-mood="FOCUS" className="active">FOCUS</button>
        <button type="button" data-mood="CHILL">CHILL</button>
        <button type="button" data-mood="GAMING">GAMING</button>
        <button type="button" data-mood="OFFLINE">OFFLINE</button>
      </div>
      <p id="moodLine">Heads-down in code. Phone on silent — replies land after the session.</p>
    </section>
  );
}
