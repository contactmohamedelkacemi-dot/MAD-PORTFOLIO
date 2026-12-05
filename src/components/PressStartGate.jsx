export default function PressStartGate() {
  return (
  <div id="gate" role="dialog" aria-modal="true" aria-label="Lobby entry">
    <div className="gate-tag">FRIENDS ONLY &bull; SERVER: BOUZNIKA-01</div>
    <h1 className="gate-title">MAD<span>://</span>LOBBY</h1>
    <p className="gate-sub">This is not a portfolio and not a CV. It is a <strong>private lobby for friends</strong> — check the character, browse the inventory, follow the coding session log, and take on the five-game arcade. Your level, XP and achievements are saved in this browser and pick up where you left off. Press start to enter. The music starts with you.</p>
    <button id="pressStart" type="button">&#9654;&nbsp; PRESS START</button>
    <div className="gate-hint"><span className="gate-blink">&#9612;</span> Music starts only after you press start &bull; Pause it any time, bottom-right<br />There is a secret on the portrait. Five taps, if you are curious.</div>
    <div className="gate-avatars" aria-hidden="true"><i className="on"></i><i className="on"></i><i></i><i className="on"></i><i></i></div>
  </div>
  );
}
