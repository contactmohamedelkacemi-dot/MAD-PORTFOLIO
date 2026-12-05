export default function Achievements() {
  return (
    <>
  
    <section className="card ach-card" aria-label="Achievements">
      <h2>Achievements <em id="achCardCount">0 / 0 unlocked</em></h2>
      <button type="button" className="ach-open-btn" id="achOpenBtn" aria-expanded="false" aria-controls="achModal" aria-haspopup="dialog">
        <span className="ach-open-label">VIEW ACHIEVEMENTS</span>
        <span className="ach-open-count" id="achBtnCount">0 / 0</span>
      </button>
      <p className="ach-teaser">Wave milestones in every game, lobby secrets, and a few things you have to go looking for. The full list stays hidden until you open it — unlocks still pop up as toasts the moment you earn them.</p>
    </section>


  <div className="modal" id="achModal" role="dialog" aria-modal="true" aria-label="Achievements">
    <div className="ach-box">
      <h3>ACHIEVEMENTS <span id="achCount">0 / 0 unlocked</span></h3>
      <p className="ach-sub">Every unlock is saved in this browser. Wave milestones run from 5 to 100 in each of the five games — the rest are earned around the lobby itself.</p>
      <div className="ach-grid" id="achGrid"></div>
      <button className="btn-yellow" id="achCloseBtn" type="button">CLOSE</button>
    </div>
  </div>
    </>
  );
}
