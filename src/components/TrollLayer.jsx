export default function TrollLayer() {
  return (
  <div id="hackScreen" role="dialog" aria-modal="true" aria-label="Fake hacked warning screen. Nothing was hacked; this is a joke about your defeats." hidden>
    <div className="hack-cols hack-left" aria-hidden="true"><div className="hack-track" id="hackColL"></div></div>
    <div className="hack-cols hack-right" aria-hidden="true"><div className="hack-track" id="hackColR"></div></div>
    <div className="hack-core">
      <div className="hack-skull-wrap">
      <img className="hack-skull" src="/assets/horror-skull.webp" alt="" width="480" height="480" />
      </div>
      <div className="hack-kicker">!! FAKE SECURITY ALERT !!</div>
      <h2 className="hack-title">SYSTEM &ldquo;HACKED&rdquo;</h2>
      <p className="hack-msg" id="hackMsg"></p>
      <div className="hack-list" id="hackList" hidden></div>
      <div className="hack-count" id="hackCount"></div>
      <button className="btn-yellow" id="hackCloseBtn" type="button">I'M FINE — LET ME PLAY</button>
      <p className="hack-note">Relax: nothing was hacked. This lobby counts your defeats in each game separately, and every third one wakes this screen up to laugh at you. The counters never reset on their own — see you at the next multiple of three.</p>
    </div>
  </div>
  );
}
