import { Command, Rocket, ShieldCheck, Cpu } from "lucide-react";

import command1 from "../assets/tour/command-1.png";
import command2 from "../assets/tour/command-2.png";
import command3 from "../assets/tour/command-3.png";

const spot = (x, y, w, h, title, desc) => ({ x, y, w, h, title, desc });
const article = (id, title, intro, steps, tip) => ({ id, title, intro, steps, tip });

export const commandCenter = {
  title: "Command Center",
  icon: Command,
  tour: {
    screens: [
      {
        label: "Home",
        image: command1,
        spots: [
          spot(0.8, 12.2, 6.8, 3, "New command", "Start a new chat."),
          spot(0.3, 16.7, 12.8, 4.1, "Search chats", "Find an earlier conversation."),
          spot(0.5, 22.5, 12.8, 31.7, "Recent chats", "Reopen a previous command."),
          spot(35.2, 55.9, 42.9, 8.3, "Suggestions", "Quick questions based on your company data."),
          spot(38.9, 66.3, 35.5, 9.3, "AI provider", "Connect your preferred provider for larger jobs."),
          spot(35.8, 80.1, 41.7, 6.8, "Command box", "Ask a question, give a task or run an action."),
        ],
      },
      {
        label: "Choose a model",
        image: command2,
        spots: [
          spot(91.4, 7.2, 5.4, 3.8, "Model menu", "Choose which model answers."),
          spot(79.4, 16.6, 17, 5.6, "Arazen", "Recommended. It picks the right model for you."),
          spot(79.4, 23.4, 17, 36.9, "Other models", "Connect providers using your own API key."),
          spot(79.4, 62.4, 17, 3.4, "Model settings", "Manage model settings and routing."),
        ],
      },
      {
        label: "Action modes",
        image: command3,
        spots: [
          spot(53.6, 56.5, 19.8, 6.1, "Observe", "Reads and reports only."),
          spot(53.6, 63.5, 19.8, 7.4, "Copilot", "Prepares everything and waits for your approval."),
          spot(53.6, 72, 19.8, 6.3, "Autopilot", "Acts within workspace policy."),
          spot(58.8, 81.4, 6.5, 4.2, "Current mode", "Click to change the mode."),
          spot(65.8, 81.2, 7.5, 4.4, "Input tools", "Web and voice options."),
        ],
      },
    ],
  },
  sections: [
    {
      id: "getting-started",
      title: "Getting started",
      icon: Rocket,
      desc: "Learn how to give Arazen a command.",
      articles: [
        article("first-command", "Run your first command",
          "Ask a question or give Arazen a task.",
          ["Open Command Center from the bottom dock.", "Type your request in the command box, or pick a suggestion.", "Send it and review the response."]),
      ],
    },
    {
      id: "modes",
      title: "Action modes",
      icon: ShieldCheck,
      desc: "Control what Arazen can do.",
      articles: [
        article("choose-mode", "Choose an action mode",
          "The mode decides whether Arazen only reads, asks first or acts.",
          ["Click the mode button in the command box.", "Choose Observe, Copilot or Autopilot.", "Run your command."],
          "Use Copilot if you want to approve every action."),
      ],
    },
    {
      id: "models",
      title: "AI models",
      icon: Cpu,
      desc: "Choose or connect a model.",
      articles: [
        article("connect-model", "Connect another model",
          "Use your own API key with a supported provider.",
          ["Open the model menu at the top right.", "Click Connect next to a provider.", "Add your API key and save."]),
      ],
    },
  ],
};