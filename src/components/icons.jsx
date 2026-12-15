// Icons for the tiles. Drawn with lines (white), shown on a coloured circle.
// To add a new icon: add a new line here and use its name as `icon` in src/data/helpCards.js
const PATHS = {
  // live overview: heartbeat line
  pulse: <path d="M3 12h4l3-8 4 16 3-8h4" />,

  // tasks: checklist box with a tick
  tasks: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M8 12.5l3 3 5-6" />
    </>
  ),

  // inbox: envelope
  inbox: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),

  // whatsapp: chat bubble with a phone inside
  whatsapp: (
    <>
      <path d="M12 3a9 9 0 00-7.7 13.6L3 21l4.5-1.2A9 9 0 1012 3z" />
      <path d="M9.2 8.2c-.4.6-.3 1.7.6 3.1 1 1.5 2.3 2.4 3.6 2.8.8.2 1.4-.2 1.7-.8l-1.6-1.1-.8.6c-.9-.4-1.7-1.2-2.1-2.1l.6-.8-1.1-1.6z" />
    </>
  ),

  // files: folder
  files: <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />,

  // command center: prompt  >_
    // command center: sparkle (big star + small plus + small circle)
  command: (
    <>
      <path d="M11 6Q11.8 11.2 17 12Q11.8 12.8 11 18Q10.2 12.8 5 12Q10.2 11.2 11 6z" />
      <path d="M19 3v4M17 5h4" />
      <circle cx="5.5" cy="18.5" r="1.4" />
    </>
  ),

  // workspaces: four panels
  workspaces: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1.5" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" />
      <rect x="13" y="13" width="7" height="7" rx="1.5" />
    </>
  ),

  // campaigns: megaphone
  campaign: (
    <>
      <path d="M3 10v4a1 1 0 001 1h2.5L13 19V5L6.5 9H4a1 1 0 00-1 1z" />
      <path d="M16.5 9a4 4 0 010 6" />
      <path d="M19 6.5a8 8 0 010 11" />
    </>
  ),

  // automation: lightning bolt
  automation: <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,

  // apps: 3 x 3 dots
  apps: (
    <>
      {[6, 12, 18].flatMap((x) =>
        [6, 12, 18].map((y) => <circle cx={x} cy={y} r="1.7" key={`${x}-${y}`} />)
      )}
    </>
  )
};

export default function TileIcon({ name, size = 26 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name] || PATHS.command}
    </svg>
  );
}
