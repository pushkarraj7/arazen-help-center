import { FolderKanban, Rocket, ListChecks, PlusCircle } from "lucide-react";

import task1 from "../assets/tour/task-1.png";
import task2 from "../assets/tour/task-2.png";
import task3 from "../assets/tour/task-3.png";
import task4 from "../assets/tour/task-4.png";
import task5 from "../assets/tour/task-5.png";
import task6 from "../assets/tour/task-6.png";

const spot = (x, y, w, h, title, desc) => ({ x, y, w, h, title, desc });
const article = (id, title, intro, steps, tip) => ({ id, title, intro, steps, tip });

export const projectsTasks = {
  title: "Projects & Tasks",
  icon: FolderKanban,
  tour: {
    screens: [
      {
        label: "Projects overview",
        image: task1,
        spots: [
          spot(0.8, 18.6, 27.8, 5.6, "Tabs", "Switch between Projects, Tasks, Subtasks, Schedule, Team and Activity."),
          spot(79, 30, 19.3, 6, "Plan and create", "Plan with Arazen or create a new project."),
          spot(0.9, 41.9, 97.3, 18.2, "Summary cards", "Open, due today, overdue, needs review, average completion and done this week."),
          spot(0.9, 63, 31.9, 25.5, "Portfolio", "Projects by status, items at risk, upcoming deadlines and time saved by AI."),
          spot(33.6, 63, 31.9, 25.5, "Team workload", "Open tasks for each person."),
          spot(66.3, 63, 31.9, 25.5, "Delivery", "Average completion of live projects and late items."),
        ],
      },
      {
        label: "Project list",
        image: task2,
        spots: [
          spot(1.4, 4.3, 96.7, 22.1, "Search projects", "Find a project by its name."),
          spot(1.4, 30.9, 18.6, 65.8, "Project card", "Status, priority, progress, members and due date. Click Open tasks to continue."),
          spot(60, 30.9, 18.6, 65.8, "All tasks", "See every task across projects in one list or board."),
        ],
      },
      {
        label: "Project tasks",
        image: task3,
        spots: [
          spot(79.3, 32.4, 18.9, 6.7, "Create task", "Add a task or ask Arazen to plan the work."),
          spot(1, 45.7, 97.1, 20.5, "Project numbers", "The summary cards now show this project."),
          spot(1, 69.5, 31.9, 28.7, "Pipeline", "Tasks by stage: To do, In progress, Review and Done."),
          spot(66.3, 69.5, 31.9, 28.7, "Delivery", "Average completion and the next deadlines."),
        ],
      },
      {
        label: "Task board",
        image: task4,
        spots: [
          spot(2.9, 8.3, 93.8, 21.5, "Project header", "Details, progress and files. Upload or pick from Files."),
          spot(2.9, 34, 75.2, 9.4, "Search and view", "Search tasks and switch between List and Board."),
          spot(2.9, 45.6, 75.2, 53, "Board", "Tasks grouped by stage."),
          spot(79.1, 32.4, 17.5, 18, "Team", "Members and their open tasks."),
          spot(79.1, 52.4, 17.5, 10.9, "Activity", "Recent changes in the project."),
        ],
      },
      {
        label: "Task details",
        image: task5,
        spots: [
          spot(66.1, 21.6, 32.4, 17.3, "Attachments", "Upload files or add them from Arazen Files."),
          spot(66.1, 48.4, 32.4, 9.5, "Stage, priority and due date", "Update the task status and deadline."),
          spot(66.1, 59.8, 32.4, 9.3, "Categories", "Label the task."),
          spot(66.1, 71.3, 32.4, 10.2, "Assignees", "Add or remove people."),
          spot(66.1, 85.3, 32.4, 11.3, "Completion", "Progress percentage reviewed by AI."),
        ],
      },
      {
        label: "New task",
        image: task6,
        spots: [
          spot(75.3, 18, 10.5, 6.9, "Choose type", "Create a project, task or subtask."),
          spot(75.4, 27.2, 23, 9.3, "Task name", "Describe what needs to be done."),
          spot(75.4, 38.8, 23, 10.4, "Project", "Select a project or add one with the plus button."),
          spot(75.4, 63.3, 23, 9.8, "Assignees", "Choose who will do the task."),
          spot(75.4, 75.5, 23, 9.2, "Priority, stage and due date", "Set how urgent it is and when it is due."),
          spot(87.3, 89.8, 11.6, 5.3, "Create task", "Save the new task."),
        ],
      },
    ],
  },
  sections: [
    {
      id: "getting-started",
      title: "Getting started",
      icon: Rocket,
      desc: "Learn how projects and tasks are organised.",
      articles: [
        article("overview", "What is Projects & Tasks?",
          "It brings your projects, tasks and their owners into one place.",
          ["Open Tasks from the bottom dock.", "Review the summary cards.", "Click Open tasks on a project card."],
          "AI reviews each update and marks the completion percentage."),
        article("create-project", "Create a project",
          "Start a new project for your team.",
          ["Open the Projects tab.", "Click New project.", "Enter the project details and save."]),
      ],
    },
    {
      id: "manage-tasks",
      title: "Manage tasks",
      icon: ListChecks,
      desc: "Track and update work.",
      articles: [
        article("task-board", "Use the task board",
          "See tasks by stage.",
          ["Open a project.", "Select Board or List.", "Click a task to see its details."]),
        article("update-task", "Update a task",
          "Keep the status and owners current.",
          ["Click the task.", "Set the stage, priority and due date.", "Add categories, assignees and attachments."]),
      ],
    },
    {
      id: "create-tasks",
      title: "Create tasks",
      icon: PlusCircle,
      desc: "Add new work to a project.",
      articles: [
        article("new-task", "Create a task",
          "Add a task to a project or keep it under General.",
          ["Click Create task.", "Enter the task name and select a project.", "Choose assignees, priority, stage and due date.", "Click Create task to save."]),
      ],
    },
  ],
};