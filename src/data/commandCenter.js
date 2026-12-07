import { Command, Rocket, Zap, Keyboard, Search } from "lucide-react";

export const commandCenter = {
  title: "Command Center",
  icon: Command,
  sections: [
    {
      id: "getting-started", title: "Getting started", icon: Rocket,
      desc: "Open and use the Command Center.",
      articles: [
        { id: "what-is-command-center", title: "What is the Command Center?", intro: "A quick way to search and run actions from anywhere in the OS.",
          steps: ["Open it with the shortcut or the search icon.", "Type what you want to do.", "Press Enter to run it."] },
        { id: "open-command-center", title: "Open the Command Center", intro: "It is available on every page.",
          steps: ["Press the keyboard shortcut.", "Or click the search icon at the top.", "Press Esc to close it."] },
      ],
    },
    {
      id: "quick-actions", title: "Quick actions", icon: Zap,
      desc: "Do more with fewer clicks.",
      articles: [
        { id: "create-from-command", title: "Create items quickly", intro: "Create tasks, projects and more without leaving your page.",
          steps: ["Open the Command Center.", "Type Create and choose an item.", "Fill in the details and save."] },
        { id: "navigate", title: "Jump to any page", intro: "Go anywhere instantly.",
          steps: ["Open the Command Center.", "Type the page name.", "Press Enter."] },
      ],
    },
    {
      id: "search", title: "Search", icon: Search,
      desc: "Find anything.",
      articles: [
        { id: "search-everything", title: "Search across the OS", intro: "Find tasks, files and messages in one place.",
          steps: ["Open the Command Center.", "Type your keyword.", "Choose a result."] },
        { id: "recent", title: "Recent items", intro: "Return to what you worked on last.",
          steps: ["Open the Command Center.", "Look at the Recent list.", "Select an item to open it."] },
      ],
    },
    {
      id: "shortcuts", title: "Keyboard shortcuts", icon: Keyboard,
      desc: "Work faster.",
      articles: [
        { id: "shortcut-list", title: "Common shortcuts", intro: "Shortcuts for the actions you use most.",
          steps: ["Open the Command Center.", "Type Shortcuts.", "Review the full list."] },
        { id: "customize-shortcuts", title: "Customize shortcuts", intro: "Set keys that suit you.",
          steps: ["Open Settings.", "Click Shortcuts.", "Choose an action and set a new key."] },
      ],
    },
  ],
};