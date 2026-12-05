export default function SessionLog() {
  return (
  
    <section className="card log-card" aria-label="Coding session log">
      <h2>Session log <em>Live</em></h2>
      <div className="log-box" id="sessionLog" aria-live="polite"></div>
      <div className="log-meta" id="logMeta">The log starts when you enter the lobby.</div>
      <div className="log-actions">
        <button type="button" id="logNextBtn">Next entry</button>
        <button type="button" id="logPauseBtn">Pause log</button>
      </div>
    </section>
  );
}
