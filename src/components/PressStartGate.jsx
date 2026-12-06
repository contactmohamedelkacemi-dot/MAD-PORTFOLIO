export default function PressStartGate() {
  return (
  <div id="gate" role="dialog" aria-modal="true" aria-label="Lobby entry">
    <div className="gate-tag">FRIENDS ONLY &bull; SERVER: BOUZNIKA-01</div>
    <h1 className="gate-title">MAD<span>://</span>LOBBY</h1>
    <p className="gate-sub">This is not a portfolio and not a CV. It is a <strong>private lobby for friends</strong> — check the character, steal a look at the inventory, read what the night shift actually did, then try to beat the five games. Higher your level — it starts at 1, same as everyone. Your level, XP and achievements are saved in this browser and pick up where you left off. Press start to enter. The music starts with you.</p>
    <button id="pressStart" type="button">&#9654;&nbsp; PRESS START</button>
    <div className="gate-hint"><span className="gate-blink">&#9612;</span> Music starts only after you press start &bull; Pause it any time, bottom-right<br />There is a secret on the portrait. Five taps, if you are curious.</div>
    <div className="gate-avatars" aria-hidden="true"><i className="on"></i><i className="on"></i><i></i><i className="on"></i><i></i></div>
  </div>
  );
}
