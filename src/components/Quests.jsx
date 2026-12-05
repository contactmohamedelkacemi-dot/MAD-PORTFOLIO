import { QUESTS } from '../data/quests.js';

const TABS = [
  ['main', 'MAIN'],
  ['side', 'SIDE'],
  ['daily', 'DAILY'],
];

export default function Quests() {
  return (
  <section className="card quest-card" aria-label="Quest log">
    <h2>Quest log <em>3 active</em></h2>
    <div className="quest-tabs" role="tablist">
      {TABS.map(([id, label], i) => (
        <button key={id} type="button" className={i === 0 ? 'active' : undefined} data-tab={id} role="tab">{label}</button>
      ))}
    </div>
    {TABS.map(([id], i) => (
      <div key={id} className={`quest-panel${i === 0 ? ' active' : ''}`} data-panel={id}>
        {QUESTS[id].map((q) => (
          <div className="quest" key={q.title}>
            <h3>{q.title}</h3>
            <p>{q.text}</p>
            <div className="quest-foot">
              <div className="q-track"><div className="q-fill" style={{ width: `${q.progress}%` }}></div></div>
              <span className="reward">{q.reward}</span>
            </div>
          </div>
        ))}
      </div>
    ))}
  </section>
  );
}
