import { Megaphone, Rocket, Target, Send, BarChart3 } from "lucide-react";

export const campaigns = {
  title: "Campaigns",
  icon: Megaphone,
  sections: [
    {
      id: "getting-started", title: "Getting started", icon: Rocket,
      desc: "Create your first campaign.",
      articles: [
        { id: "create-campaign", title: "Create a campaign", intro: "Set a goal, audience and content.",
          steps: ["Open Campaigns.", "Click New Campaign.", "Choose a goal and follow the steps."] },
        { id: "campaign-types", title: "Campaign types", intro: "Pick the type that fits your goal.",
          steps: ["Click New Campaign.", "Review the available types.", "Select one to continue."] },
      ],
    },
    {
      id: "audience", title: "Audiences", icon: Target,
      desc: "Reach the right people.",
      articles: [
        { id: "build-audience", title: "Build an audience", intro: "Group contacts for targeting.",
          steps: ["Open Audiences.", "Click Create audience.", "Add filters and save."] },
        { id: "import-contacts", title: "Import contacts", intro: "Bring in your existing list.",
          steps: ["Open Audiences.", "Click Import.", "Upload your CSV and map the columns."] },
      ],
    },
    {
      id: "sending", title: "Content & scheduling", icon: Send,
      desc: "Prepare and send.",
      articles: [
        { id: "write-content", title: "Write campaign content", intro: "Create the message your audience will see.",
          steps: ["Open your campaign.", "Click Content.", "Write your message and preview it."] },
        { id: "schedule", title: "Schedule or send now", intro: "Choose when your campaign goes out.",
          steps: ["Click Review and send.", "Choose Send now or Schedule.", "Confirm."] },
      ],
    },
    {
      id: "analytics", title: "Analytics", icon: BarChart3,
      desc: "Measure results.",
      articles: [
        { id: "view-results", title: "View campaign results", intro: "See opens, clicks and conversions.",
          steps: ["Open the campaign.", "Click Analytics.", "Choose a date range."] },
        { id: "export-results", title: "Export results", intro: "Share your results.",
          steps: ["Open Analytics.", "Click Export.", "Choose a format."] },
      ],
    },
  ],
};