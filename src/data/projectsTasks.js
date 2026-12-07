import { FolderKanban, Rocket, ListChecks, Users, CalendarDays } from "lucide-react";

export const projectsTasks = {
  title: "Projects & Tasks",
  icon: FolderKanban,
  sections: [
    {
      id: "projects", title: "Projects", icon: Rocket,
      desc: "Create and manage projects.",
      articles: [
        { id: "create-project", title: "Create a project", intro: "Projects keep all related tasks and people together.",
          steps: ["Open Projects & Tasks.", "Click New Project.", "Add a name, members and deadline, then click Create."] },
        { id: "project-views", title: "Switch between board and list view", intro: "Pick the view that suits how you work.",
          steps: ["Open a project.", "Use the view switcher at the top.", "Choose Board, List or Calendar."] },
      ],
    },
    {
      id: "tasks", title: "Tasks", icon: ListChecks,
      desc: "Add, assign and complete tasks.",
      articles: [
        { id: "add-task", title: "Add a task", intro: "Break your project into clear tasks.",
          steps: ["Open a project.", "Click Add task.", "Enter a title, due date and priority, then save."] },
        { id: "assign-task", title: "Assign a task", intro: "Make sure every task has an owner.",
          steps: ["Open the task.", "Click Assignee.", "Choose a team member."], tip: "A task can have only one owner so responsibility stays clear." },
      ],
    },
    {
      id: "team", title: "Team & collaboration", icon: Users,
      desc: "Work together on tasks.",
      articles: [
        { id: "add-members", title: "Add members to a project", intro: "Give your team access to the project.",
          steps: ["Open the project.", "Click Members.", "Add people and set their role."] },
        { id: "comments", title: "Comment and mention teammates", intro: "Discuss work right inside the task.",
          steps: ["Open a task.", "Type your comment.", "Use @ to mention a teammate and press Send."] },
      ],
    },
    {
      id: "deadlines", title: "Deadlines & progress", icon: CalendarDays,
      desc: "Stay on schedule.",
      articles: [
        { id: "due-dates", title: "Set due dates and reminders", intro: "Never miss a deadline.",
          steps: ["Open the task.", "Click Due date.", "Pick a date and turn on a reminder."] },
        { id: "track-progress", title: "Track project progress", intro: "See what is done and what is pending.",
          steps: ["Open the project.", "Click Overview.", "Review the progress bar and status counts."] },
      ],
    },
  ],
};