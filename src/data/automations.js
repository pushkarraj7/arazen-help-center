import { Workflow, Rocket, Settings, LayoutTemplate } from "lucide-react";

import automations1 from "../assets/tour/automations-1.png";
import automations2 from "../assets/tour/automations-2.png";
import automations3 from "../assets/tour/automations-3.png";

const spot = (x, y, w, h, title, desc) => ({ x, y, w, h, title, desc });
const article = (id, title, intro, steps, tip) => ({ id, title, intro, steps, tip });

export const automations = {
  title: "Automations",
  icon: Workflow,
  tour: {
    screens: [
      {
        label: "Workflows",
        image: automations1,
        spots: [
          spot(1, 15, 20, 4.9, "Tabs", "Active Workflows, Workflows and Execution History."),
          spot(88.9, 20.2, 7.8, 4.5, "New workflow", "Start a new workflow."),
          spot(81.7, 35, 13.9, 4.6, "Counts", "Workflows ready to use and set up by you."),
          spot(3.9, 46.4, 30.6, 4.7, "Search", "Find a workflow by keyword."),
          spot(3.9, 52.6, 35, 4.1, "Categories", "Filter by Finance, HR, Marketing, Sales and more."),
          spot(4, 58.4, 17.6, 34.8, "Workflow card", "Trigger, number of steps, how it acts, Guide and Set up."),
        ],
      },
      {
        label: "Example: Hiring Pipeline",
        image: automations2,
        spots: [
          spot(5.1, 36.1, 13.8, 50.8, "Setup progress", "Job brief, Collect, Output and Execute."),
          spot(19.9, 43.5, 74.5, 35.8, "Step details", "Fill in the answers for the selected step."),
          spot(90, 23.3, 4.5, 4.5, "Save", "Save your setup."),
          spot(19.9, 79.6, 40, 7.9, "Run summary", "Where data comes from and where results go."),
          spot(82.3, 81.3, 5.6, 4.5, "Test run", "Try the workflow before going live."),
          spot(88.3, 81.3, 5.3, 4.5, "Launch", "Start the workflow."),
        ],
      },
      {
        label: "Templates",
        image: automations3,
        spots: [
          spot(67, 19.2, 30.6, 5.2, "Search templates", "Search by template or app."),
          spot(67, 26.3, 30.6, 10.4, "Categories", "Filter templates by category."),
          spot(67, 38.5, 30.6, 20, "Template", "A working workflow with its steps and apps."),
          spot(62.2, 6.4, 2.7, 6.2, "Close", "Close the template panel."),
        ],
      },
    ],
  },
  sections: [
    {
      id: "getting-started",
      title: "Getting started",
      icon: Rocket,
      desc: "Learn how workflows work.",
      articles: [
        article("overview", "What are Automations?",
          "Ready-made workflows that carry out repetitive work for you.",
          ["Open Automations from the bottom dock.", "Browse the Workflows tab.", "Click Guide to learn about a workflow."]),
      ],
    },
    {
      id: "setup",
      title: "Set up a workflow",
      icon: Settings,
      desc: "Configure, test and launch.",
      articles: [
        article("set-up", "Set up a ready-made workflow",
          "For example, Hiring Pipeline has four steps.",
          ["Click Set up on a workflow card.", "Fill in each step.", "Click Test run and check the result.", "Click Launch."],
          "Set-up workflows appear under Active Workflows."),
      ],
    },
    {
      id: "templates",
      title: "Templates",
      icon: LayoutTemplate,
      desc: "Start from a template.",
      articles: [
        article("use-template", "Create a workflow from a template",
          "Each template is a working workflow that you can edit.",
          ["Click New workflow.", "Search or choose a category.", "Select a template.", "Edit the steps after creating it."]),
      ],
    },
  ],
};