// EDIT THIS FILE to change the cards on the page. You do not need to touch any other file.
//
// To use your own picture:
//   1. Put the image file inside  public/images/   (for example  public/images/my-photo.jpg)
//   2. Write its path here:       image: "/images/my-photo.jpg"
// Good sizes:  wide card 1600 x 900,  narrow card 900 x 1000  (.jpg or .webp, under 300 KB).
// If you remove the `image` line, the card shows a plain dark background.

// ---- The two rows of small cards (icon + name) ----
// Row 1 and row 2 are written separately, so you decide exactly which card is in which row.
// `icon` is one of: pulse, tasks, inbox, whatsapp, files, command, workspaces, campaign, automation, apps
// `color` is the colour of the circle behind the icon.
// To use your own logo instead of an icon, add:  logo: "/images/my-logo.png"
// `href` is the page the card opens (use "#" for now).

export const TILE_ROWS = [
  [
    { label: "Pulse", href: "/business-pulse", icon: "pulse", color: "#1da27a", hint: "Live overview" },
    { label: "Tasks", href: "/projects-and-tasks", icon: "tasks", color: "#2c5697", hint: "Projects and to-dos" },
    { label: "Inbox", href: "/inbox", icon: "inbox", color: "#e8793a", hint: "All your messages",  },
   { label: "WhatsApp", href: "/whatsapp", icon: "whatsapp", color: "#25a05a", hint: "Chats and replies" },
    { label: "Files", href: "/files", icon: "files", color: "#e3a02f", hint: "Docs and uploads" }
  ],
  [
    { label: "Command", href: "/command-center", icon: "command", color: "#7b35ed", hint: "Ask AI agents" },
    { label: "Workspaces", href: "/workspaces", icon: "workspaces", color: "#c2417d", hint: "Teams and spaces" },
    { label: "Campaigns", href: "/campaigns", icon: "campaign", color: "#d6453d", hint: "Reach your audience" },
    { label: "Automation", href: "/automations", icon: "automation", color: "#00a9a5", hint: "Save time on repeats" },
    { label: "Apps", href: "#", icon: "apps", color: "#5b6bd6", hint: "Connected tools" }
  ]
];

// ---- Topic cards shown below the two rows of product tiles (`width`: "100", "70", or "30") ----
export const TOPIC_CARDS = [
  {
    title: "Getting started",
    description: "Create your account and take your first steps.",
    href: "#",
    width: "100",
    image: "/images/topic-getting-started.jpg"
  },
  {
    title: "Payables and vendors",
    description: "Add vendors, record bills and track what you owe.",
    href: "#",
    width: "30",
    image: "/images/topic-payables.jpg"
  },
  {
    title: "Charts and reports",
    description: "Understand your charts and export your data.",
    href: "#",
    width: "70",
    image: "/images/topic-charts-reports.jpg"
  },
  {
    title: "Account and settings",
    description: "Manage your profile, password and preferences.",
    href: "#",
    width: "70",
    image: "/images/topic-account-settings.jpg"
  },
  {
    title: "Troubleshooting",
    description: "Something not working? Start here.",
    href: "#",
    width: "30",
    image: "/images/topic-troubleshooting.jpg"
  }
];

// The big picture cards below (FEATURE_CARD and SPOTLIGHT_CARDS) are NOT shown on the page right now.
// They are kept here so we can use them again later.

// ---- Big card, text on the left, two buttons ----
// button variant: "primary" (coloured) or "secondary" (light grey)
export const FEATURE_CARD = {
  image: "/images/feature-card.svg",
  imageAlt: "",
  title: "Connectors and security",
  text: "Connect the tools your team already uses, and control who can see, run and approve what.",
  buttons: [
    { label: "Connector help", href: "#", variant: "primary" },
    { label: "Privacy and security help", href: "#", variant: "secondary" }
  ]
};

// ---- Two cards side by side (the first one is wider), text in the centre ----
export const SPOTLIGHT_CARDS = [
  {
    image: "/images/spotlight-1.svg",
    imageAlt: "",
    title: "Command Center and AI agents",
    text: "Ask for work in plain language, watch each step, and approve what matters.",
    buttons: [{ label: "Command Center help", href: "#", variant: "primary" }]
  },
  {
    image: "/images/spotlight-2.svg",
    imageAlt: "",
    title: "Company Brain",
    text: "One shared memory of your business that your agents answer from.",
    buttons: [{ label: "Company Brain help", href: "#", variant: "primary" }]
  }
];
