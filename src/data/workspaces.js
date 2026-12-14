import { LayoutGrid, Rocket, PlusCircle, Plug } from "lucide-react";

import workspace1 from "../assets/tour/workspace-1.png";
import workspace2 from "../assets/tour/workspace-2.png";

const spot = (x, y, w, h, title, desc) => ({ x, y, w, h, title, desc });
const article = (id, title, intro, steps, tip) => ({ id, title, intro, steps, tip });

export const workspaces = {
  title: "Workspaces",
  icon: LayoutGrid,
  tour: {
    screens: [
      {
        label: "All workspaces",
        image: workspace1,
        spots: [
          spot(90.7, 6.9, 8.1, 3.9, "Create workspace", "Start a new workspace."),
          spot(7.9, 14.2, 83.5, 5.8, "Summary", "Workspaces, running, asleep, records and connected apps."),
          spot(7.9, 20.1, 83.5, 4.2, "Search and filters", "Search, or filter by status and type."),
          spot(7.9, 28.5, 83.5, 25.6, "Running workspaces", "Each card shows modules, records and your role."),
          spot(7.9, 56, 20.5, 17.6, "Asleep", "Deactivated or without modules. Records are kept."),
          spot(7.9, 78, 16.3, 13.8, "Connected apps", "See apps and whether they need attention."),
          spot(82.4, 77.4, 8.9, 3.9, "Connect app", "Add another app."),
        ],
      },
      {
        label: "Create a workspace",
        image: workspace2,
        spots: [
          spot(54.4, 18.3, 44.2, 39.6, "Workspace types", "Standard modules for the type are included."),
          spot(76.7, 58.5, 21.9, 11.2, "Custom Workspace", "Choose your own modules."),
          spot(54.4, 71.3, 44.2, 7.3, "Workspace name", "Give the workspace a clear name."),
          spot(54.4, 79.9, 44.2, 11.5, "Purpose", "Describe what you will use it for."),
          spot(91.8, 93, 7.2, 4.4, "Create", "Create the workspace."),
        ],
      },
    ],
  },
  sections: [
    {
      id: "getting-started",
      title: "Getting started",
      icon: Rocket,
      desc: "Learn how workspaces are organised.",
      articles: [
        article("overview", "What is a workspace?",
          "Each workspace has its own modules, data, members and permissions.",
          ["Open Workspaces from the bottom dock.", "Check the summary at the top.", "Select a workspace card to open it."]),
      ],
    },
    {
      id: "create",
      title: "Create workspaces",
      icon: PlusCircle,
      desc: "Set up a new workspace.",
      articles: [
        article("create-workspace", "Create a workspace",
          "Pick a type and name your workspace.",
          ["Click Create workspace.", "Choose a workspace type.", "Enter the name and purpose.", "Click Create workspace to confirm."],
          "You can add more modules later."),
      ],
    },
    {
      id: "apps",
      title: "Connected apps",
      icon: Plug,
      desc: "Link other apps.",
      articles: [
        article("connect-app", "Connect an app",
          "Add an external app to Arazen.",
          ["Scroll to Connected apps.", "Click Connect app.", "Choose the app and follow the prompts."]),
      ],
    },
  ],
};