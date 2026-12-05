export default function StatsCard() {
  return (
  
    <section className="card stats-card" aria-label="Stats">
      <h2>Stats <em id="statsContext">Status: FOCUS · Level bonus +0</em></h2>
      <div className="stat"><div className="stat-head"><span>Coding</span><span data-statval="Coding">87</span></div><div className="stat-track"><div className="stat-fill" data-stat="Coding"></div></div><div className="stat-note">Strongest after dark. Most real progress happens in focused night sessions.</div></div>
      <div className="stat"><div className="stat-head"><span>Gaming</span><span data-statval="Gaming">76</span></div><div className="stat-track"><div className="stat-fill" data-stat="Gaming"></div></div><div className="stat-note">Solid aim and game sense. Performance drops when the connection does.</div></div>
      <div className="stat"><div className="stat-head"><span>Focus</span><span data-statval="Focus">72</span></div><div className="stat-track"><div className="stat-fill" data-stat="Focus"></div></div><div className="stat-note">Works in long, quiet blocks — phone face-down, one tab, one task.</div></div>
      <div className="stat"><div className="stat-head"><span>Energy</span><span data-statval="Energy">54</span></div><div className="stat-track"><div className="stat-fill" data-stat="Energy"></div></div><div className="stat-note">Recharges with rest and time offline. Currently running on reserve.</div></div>
      <div className="stat"><div className="stat-head"><span>Sleep</span><span data-statval="Sleep">18</span></div><div className="stat-track"><div className="stat-fill" data-stat="Sleep"></div></div><div className="stat-note">The one stat that never gets patched. Permanently below target.</div></div>
    </section>
  );
}
