export default function TopBar() {
  return (
  <header className="topbar" id="topbar">
    <div className="topbar-brand">
      <div className="brand">MAD<b>://</b>LOBBY</div>
      <div className="server-pill"><span className="dot"></span> BOUZNIKA-01 &bull; PING <span id="pingVal">12</span>ms</div>
    </div>
    <button type="button" className="hack-top-btn" id="openDarksideBtn" aria-label="Enter Hackside — the darkside mode with simulated attack traffic and dark games">
      <span className="hack-ico" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.8a8.2 8.2 0 0 0-8.2 8.2c0 2.95 1.62 5.02 3.1 6.35V19a2 2 0 0 0 2 2h6.2a2 2 0 0 0 2-2v-2.65c1.48-1.33 3.1-3.4 3.1-6.35A8.2 8.2 0 0 0 12 1.8Z"/><circle cx="8.9" cy="10.8" r="1.9" fill="#0a0000"/><circle cx="15.1" cy="10.8" r="1.9" fill="#0a0000"/><path d="M12 13.2 10.7 16h2.6L12 13.2Z" fill="#0a0000"/><rect x="9.3" y="17.8" width="1.7" height="2.6" fill="#0a0000"/><rect x="13" y="17.8" width="1.7" height="2.6" fill="#0a0000"/></svg>
        <span className="hack-alert"><svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 1.5 23 20.5H1Z" fill="#ffd60a" stroke="#0a0a0b" strokeWidth="1.6"/><rect x="10.9" y="8" width="2.2" height="6.4" fill="#111"/><circle cx="12" cy="17.4" r="1.35" fill="#111"/></svg></span>
      </span>
      <span className="hack-txt">HACKSIDE<i>_</i><small>DARKSIDE MODE</small></span>
    </button>
    <div className="controls" role="group" aria-label="Background weather">
      <span className="seg-label">BACKGROUND</span>
      <div className="seg" id="weatherSeg">
        <button type="button" data-weather-btn="storm" className="active">STORM</button>
        <button type="button" data-weather-btn="rain">RAIN</button>
        <button type="button" data-weather-btn="night">NIGHT</button>
      </div>
    </div>
  </header>
  );
}
