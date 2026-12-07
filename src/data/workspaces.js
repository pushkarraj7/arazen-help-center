import { LayoutGrid, Rocket, UserPlus, Settings, Layers } from "lucide-react";

export const workspaces = {
  title: "Workspaces",
  icon: LayoutGrid,
  sections: [
    {
      id: "getting-started", title: "Getting started", icon: Rocket,
      desc: "Set up your first workspace.",
      articles: [
        { id: "what-is-workspace", title: "What is a workspace?", intro: "A workspace is a separate space for a team, client or department.",
          steps: ["Open Workspaces.", "Review your existing workspaces.", "Click one to enter it."] },
        { id: "create-workspace", title: "Create a workspace", intro: "Start a new space in a minute.",
          steps: ["Click Create Workspace.", "Enter a name and choose an icon.", "Click Create."] },
      ],
    },
    {
      id: "members", title: "Members & roles", icon: UserPlus,
      desc: "Add people and set access.",
      articles: [
        { id: "invite-members", title: "Invite members", intro: "Bring your team into the workspace.",
          steps: ["Open the workspace.", "Click Members, then Invite.", "Enter emails and choose a role."] },
        { id: "roles", title: "Change a member's role", intro: "Control what each person can do.",
          steps: ["Open Members.", "Find the person.", "Select a new role."] },
      ],
    },
    {
      id: "switching", title: "Switching & organizing", icon: Layers,
      desc: "Move between spaces.",
      articles: [
        { id: "switch-workspace", title: "Switch between workspaces", intro: "Change spaces without logging out.",
          steps: ["Click the workspace name at the top left.", "Choose another workspace.", "The OS reloads with that workspace's data."] },
        { id: "archive-workspace", title: "Archive a workspace", intro: "Hide a workspace you no longer use.",
          steps: ["Open workspace settings.", "Click Archive.", "Confirm."] },
      ],
    },
    {
      id: "settings", title: "Workspace settings", icon: Settings,
      desc: "Manage workspace details.",
      articles: [
        { id: "rename-workspace", title: "Rename or edit a workspace", intro: "Keep the name and details up to date.",
          steps: ["Open workspace settings.", "Edit the name or icon.", "Click Save."] },
        { id: "delete-workspace", title: "Delete a workspace", intro: "Permanently remove a workspace and its data.",
          steps: ["Open workspace settings.", "Click Delete workspace.", "Type the name to confirm."], tip: "Deleting cannot be undone. Export anything you need first." },
      ],
    },
  ],
};