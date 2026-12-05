export default function SocialSlots() {
  return (
  
    <section className="card inv-card" aria-label="Inventory — social links">
      <h2>Inventory — Socials <em>4 / 8 slots</em></h2>
      <div className="inv-grid">
        <a className="slot r-legendary" href="https://discord.com/users/763734469592088577" target="_blank" rel="noopener" data-social="Discord">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.32 4.37a19.8 19.8 0 0 0-4.93-1.51 13.78 13.78 0 0 0-.64 1.28 18.27 18.27 0 0 0-5.5 0 13.78 13.78 0 0 0-.64-1.28c-1.71.29-3.37.8-4.93 1.51A20.3 20.3 0 0 0 .1 18.06a19.9 19.9 0 0 0 6.07 3.03c.49-.66.93-1.37 1.3-2.1a12.9 12.9 0 0 1-2.05-.98c.17-.12.34-.25.5-.38a14.2 14.2 0 0 0 12.16 0c.16.13.33.26.5.38-.65.39-1.34.72-2.05.98.37.73.81 1.44 1.3 2.1a19.84 19.84 0 0 0 6.07-3.03 20.24 20.24 0 0 0-2.58-13.69ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42s.95-2.42 2.16-2.42 2.18 1.09 2.16 2.42c0 1.34-.95 2.42-2.16 2.42Zm7.96 0c-1.18 0-2.16-1.08-2.16-2.42s.95-2.42 2.16-2.42 2.18 1.09 2.16 2.42c0 1.34-.95 2.42-2.16 2.42Z"/></svg>
          <span className="s-name">Discord</span><span className="s-handle">DMs open to friends</span>
          <span className="rarity r-legendary">LEGENDARY</span>
        </a>
        <a className="slot r-epic" href="https://www.instagram.com/madd__prv/" target="_blank" rel="noopener" data-social="Instagram">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r="1.3" fill="currentColor" stroke="none"/></svg>
          <span className="s-name">Instagram</span><span className="s-handle">@madd__prv</span>
          <span className="rarity r-epic">EPIC</span>
        </a>
        <a className="slot r-rare" href="https://x.com/med_elka00" target="_blank" rel="noopener" data-social="X">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.23l-4.88-6.38L6.5 22H3.34l7.24-8.28L2.4 2h6.39l4.41 5.83L18.9 2Zm-1.1 18.1h1.73L7.86 3.8H6.01L17.8 20.1Z"/></svg>
          <span className="s-name">X</span><span className="s-handle">@med_elka00</span>
          <span className="rarity r-rare">RARE</span>
        </a>
        <a className="slot r-mythic" href="https://github.com/contactmohamedelkacemi-dot" target="_blank" rel="noopener" data-social="GitHub">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
          <span className="s-name">GitHub</span><span className="s-handle">contactmohamed…-dot</span>
          <span className="rarity r-mythic">MYTHIC</span>
        </a>
        <div className="slot locked" aria-label="Locked slot">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
          <span className="s-name">???</span><span className="s-handle">Locked — level 30</span><span className="rarity" style={{color: "var(--muted)", borderColor: "var(--line)"}}>EMPTY</span>
        </div>
        <div className="slot locked" aria-label="Locked slot">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
          <span className="s-name">???</span><span className="s-handle">Locked — quest reward</span><span className="rarity" style={{color: "var(--muted)", borderColor: "var(--line)"}}>EMPTY</span>
        </div>
        <div className="slot locked" aria-label="Locked slot">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
          <span className="s-name">???</span><span className="s-handle">Locked — coming soon</span><span className="rarity" style={{color: "var(--muted)", borderColor: "var(--line)"}}>EMPTY</span>
        </div>
        <div className="slot locked" aria-label="Locked slot">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
          <span className="s-name">???</span><span className="s-handle">Locked — unreleased</span><span className="rarity" style={{color: "var(--muted)", borderColor: "var(--line)"}}>EMPTY</span>
        </div>
      </div>
      <p className="inv-note">Tap any unlocked slot to open it. Discord is the fastest way to reach me. The locked slots are decoration — every inventory has a few.</p>
    </section>
  );
}
