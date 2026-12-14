import { Settings2, Rocket, ShieldCheck, ListChecks } from "lucide-react";

import control1 from "../assets/tour/control-1.png";
import control2 from "../assets/tour/control-2.png";

const spot = (x, y, w, h, title, desc) => ({ x, y, w, h, title, desc });
const article = (id, title, intro, steps, tip) => ({ id, title, intro, steps, tip });

export const controlCenter = {
  title: "Control Center",
  icon: Settings2,
  tour: {
    screens: [
      {
        label: "Overview",
        image: control1,
        spots: [
          spot(94.5, 7.9, 4.3, 4.3, "Policies", "Manage the rules for AI actions."),
          spot(2.8, 16.2, 93.8, 29.8, "Agent activity", "Runs, waiting actions, rule holds, completed actions and failures."),
          spot(80.6, 18.4, 6.9, 4, "Time range", "Switch between 7 and 30 days."),
          spot(2.8, 48.8, 13.9, 4.9, "Tabs", "Switch between Waiting on you and Actions."),
          spot(2.8, 66.5, 93.8, 4.9, "Search and filters", "Filter by connector, risk and order."),
          spot(2.8, 81.6, 37, 4, "Waiting list", "Actions that need your decision appear here."),
        ],
      },
      {
        label: "Actions",
        image: control2,
        spots: [
          spot(2.8, 17.9, 28, 5.5, "Status filters", "All, Waiting, Completed, Failed and Denied or expired."),
          spot(2.8, 25, 55.4, 5.9, "Search", "Search and filter by connector or time."),
          spot(2.8, 32.7, 55.4, 52, "Action list", "Select an action to see its details."),
          spot(60, 21, 20, 15, "Action summary", "Status, risk level and which agent requested it."),
          spot(80.8, 21, 7.7, 4.9, "Full detail", "Open the complete record."),
          spot(60.4, 50.4, 28, 46.7, "Details", "See exactly what was sent or changed."),
        ],
      },
    ],
  },
  sections: [
    {
      id: "getting-started",
      title: "Getting started",
      icon: Rocket,
      desc: "See what your AI agents are doing.",
      articles: [
        article("overview", "What is Control Center?",
          "It shows approvals, policies and activity for every AI action.",
          ["Open Control from the bottom dock.", "Check Agent activity.", "Select 7 days or 30 days."]),
      ],
    },
    {
      id: "approvals",
      title: "Approvals",
      icon: ShieldCheck,
      desc: "Review actions that need you.",
      articles: [
        article("review-waiting", "Review a waiting action",
          "An action stops here when a rule says it needs you.",
          ["Open Waiting on you.", "Select the action and read its details.", "Approve or deny it."],
          "Use the risk filter to review important actions first."),
      ],
    },
    {
      id: "history",
      title: "Action history",
      icon: ListChecks,
      desc: "Check completed and failed actions.",
      articles: [
        article("check-history", "Check past actions",
          "Find what happened and why.",
          ["Open the Actions tab.", "Filter by status.", "Select an action.", "Click View full detail."]),
      ],
    },
  ],
};