import { Workflow, Rocket, Zap, Play, History } from "lucide-react";

export const automations = {
  title: "Automations",
  icon: Workflow,
  sections: [
    {
      id: "getting-started", title: "Getting started", icon: Rocket,
      desc: "Learn the basics.",
      articles: [
        { id: "how-it-works", title: "How automations work", intro: "An automation runs actions whenever a trigger happens.",
          steps: ["Open Automations.", "Review the trigger and action blocks.", "Click an existing automation to see how it is built."] },
        { id: "first-automation", title: "Build your first automation", intro: "Automate a simple task.",
          steps: ["Click New Automation.", "Choose a trigger.", "Add an action and click Turn on."] },
      ],
    },
    {
      id: "triggers-actions", title: "Triggers & actions", icon: Zap,
      desc: "The building blocks.",
      articles: [
        { id: "triggers", title: "Choose a trigger", intro: "Decide what starts your automation.",
          steps: ["Open the automation.", "Click Trigger.", "Select an event, such as a new task."] },
        { id: "actions", title: "Add actions", intro: "Decide what happens next.",
          steps: ["Click Add action.", "Choose an action, such as send a message.", "Fill in the details."] },
      ],
    },
    {
      id: "manage", title: "Manage automations", icon: Play,
      desc: "Turn on, pause and edit.",
      articles: [
        { id: "pause", title: "Turn an automation on or off", intro: "Pause one without deleting it.",
          steps: ["Open Automations.", "Find the automation.", "Use the toggle to turn it on or off."] },
        { id: "edit-delete", title: "Edit or delete an automation", intro: "Keep your automations up to date.",
          steps: ["Open the automation.", "Click Edit or Delete.", "Save or confirm."] },
      ],
    },
    {
      id: "runs", title: "Runs & history", icon: History,
      desc: "See what happened.",
      articles: [
        { id: "run-history", title: "View run history", intro: "Check every time an automation ran.",
          steps: ["Open the automation.", "Click Runs.", "Select a run to see its details."] },
        { id: "fix-failed", title: "Fix a failed run", intro: "Find out why a run failed.",
          steps: ["Open Runs.", "Click the failed run.", "Read the error and update the failing step."] },
      ],
    },
  ],
};