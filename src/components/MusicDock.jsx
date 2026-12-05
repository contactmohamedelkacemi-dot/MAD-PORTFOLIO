export default function MusicDock() {
  return (
  <div id="musicDock">
    <button id="musicBtn" type="button" aria-label="Pause background music" aria-pressed="true" title="Background music">
      <svg id="musicIconPause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="4" width="5" height="16" rx="1"/><rect x="14" y="4" width="5" height="16" rx="1"/></svg>
      <svg id="musicIconPlay" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{display: "none"}}><path d="M7 4.8v14.4c0 .9 1 1.5 1.8 1L20 13a1.2 1.2 0 0 0 0-2L8.8 3.9C8 3.4 7 4 7 4.8Z"/></svg>
    </button>
    <span id="musicState">MUSIC ON</span>
  </div>
  );
}
