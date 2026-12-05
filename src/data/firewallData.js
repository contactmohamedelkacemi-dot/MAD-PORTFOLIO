// Extracted verbatim from the exact MAD://LOBBY artifact.
export const PACKETS=[
  {t:"PORT SCAN",desc:"One host just probed 1,024 ports in 40 seconds, mapping what is open.",def:"block",tip:"A scan is reconnaissance — block the source and close anything you do not use."},
  {t:"BRUTE FORCE",desc:"4,000 login attempts against /admin in two minutes, all from one IP, passwords changing every try.",def:"rate",tip:"Slow it down and lock it out: rate limiting + lockout (+ MFA behind it) kills brute force."},
  {t:"MALWARE PAYLOAD",desc:"An incoming file's hash matches a known trojan family. It wants to be downloaded and run.",def:"quar",tip:"Quarantine first, questions later — known-bad files never reach a user."},
  {t:"DDoS FLOOD",desc:"Traffic just spiked to 40× baseline from ~9,000 hosts at once. The site is starting to drown.",def:"scale",tip:"You cannot block a flood IP by IP — absorb and scale (CDN / scrubbing) until it passes."},
  {t:"SQL INJECTION",desc:"A request arrived with ' UNION SELECT username, password — hiding in the search field.",def:"waf",tip:"A web application firewall filters the payload; patching the query (prepared statements) removes the hole."},
  {t:"NORMAL TRAFFIC",desc:"A known customer, normal session, checking out with items they browsed yesterday.",def:"allow",tip:"Not everything is an attack — blocking real customers is its own outage."},
  {t:"PORT SCAN",desc:"Slow, patient probing: one port every few minutes from a rotating address. Someone is building a map.",def:"block",tip:"Even a slow scan is hostile recon. Block it and note what it was looking for."},
  {t:"BRUTE FORCE",desc:"Credential stuffing: username/password pairs from an old breach, tested one by one against the login page.",def:"rate",tip:"Stuffing is brute force with stolen lists — rate limits, lockouts and MFA are the defence."}
];
export const DEF_NAMES={block:"BLOCK IP / CLOSE PORT",rate:"RATE LIMIT + LOCKOUT",quar:"QUARANTINE / ANTIVIRUS",scale:"ABSORB / SCALE (CDN)",waf:"WAF + PATCH",allow:"ALLOW TRAFFIC"};
