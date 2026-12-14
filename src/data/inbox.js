import { Inbox, Rocket, Mail, PenSquare } from "lucide-react";

import inbox1 from "../assets/tour/inbox-1.png";
import inbox2 from "../assets/tour/inbox-2.png";
import inbox3 from "../assets/tour/inbox-3.png";

const spot = (x, y, w, h, title, desc) => ({ x, y, w, h, title, desc });
const article = (id, title, intro, steps, tip) => ({ id, title, intro, steps, tip });

export const inbox = {
  title: "Inbox",
  icon: Inbox,
  tour: {
    screens: [
      {
        label: "Connect email",
        image: inbox1,
        spots: [
          spot(1.1, 23.8, 11, 4.3, "Mail and workflows", "Switch between your mail and mail workflows."),
          spot(18.6, 22.6, 40.8, 6.7, "Mail summary", "Synced emails, replies needed, AI reviews and actions."),
          spot(65.8, 23.5, 24.5, 4.9, "Mail tools", "Open Mail Assist, choose the AI mode or manage mail rules."),
          spot(90.9, 23.5, 7.3, 4.9, "Compose", "Write a new email."),
          spot(1.2, 30.9, 14.2, 57.4, "Folders", "Search mail and move between folders."),
          spot(16.3, 30.9, 37.6, 57.4, "Connect an account", "If no account is linked, add one under Connections."),
        ],
      },
      {
        label: "Read and act",
        image: inbox2,
        spots: [
          spot(84.6, 6.6, 14.2, 4.5, "Email account", "Choose which connected account to view."),
          spot(2.9, 23.7, 12.2, 65, "Folders", "Needs Attention, Needs Reply, Important, AI Reviewed and more."),
          spot(15.9, 23.7, 37.2, 65, "Email list", "Sort by Newest or Priority and select an email."),
          spot(54.7, 38, 37.5, 35.5, "Arazen Detected", "Contact, intent, category, next action and a summary."),
          spot(54.7, 75.3, 37.5, 12.2, "Mail Assist", "Prepare a task and reply. Nothing is added or sent until you click."),
          spot(93, 27.1, 2.3, 59.7, "Email actions", "Reply, forward, star, archive, delete and more."),
        ],
      },
      {
        label: "Compose",
        image: inbox3,
        spots: [
          spot(56.9, 10, 41.9, 10.2, "Recipients and subject", "Enter the recipient and subject. Add Cc or Bcc if needed."),
          spot(56.9, 22.1, 41.9, 8.5, "Formatting", "Style text, add lists, links and images."),
          spot(56.9, 30.6, 41.9, 28.1, "Message", "Write your email here."),
          spot(56.9, 92.3, 5.4, 5, "Send", "Send the email."),
          spot(62.8, 92.3, 5.3, 5, "Attach", "Add files."),
          spot(68.5, 90.9, 7.2, 7.7, "Write with AI", "Get help drafting the message."),
          spot(76.2, 90.9, 5.5, 7.7, "Save draft", "Keep the email for later."),
        ],
      },
    ],
  },
  sections: [
    {
      id: "getting-started",
      title: "Getting started",
      icon: Rocket,
      desc: "Set up your inbox.",
      articles: [
        article("connect-email", "Connect your email account",
          "Link an account to see your mail in Arazen.",
          ["Open Inbox from the bottom dock.", "Go to Connections and add your email account.", "Return to Inbox and wait for your mail to sync."]),
      ],
    },
    {
      id: "manage-mail",
      title: "Manage mail",
      icon: Mail,
      desc: "Find and act on important emails.",
      articles: [
        article("needs-attention", "Handle emails that need attention",
          "Start with the emails that matter most.",
          ["Select Needs Attention.", "Sort by Newest or Priority.", "Open an email and review Arazen Detected."]),
        article("mail-assist", "Use Mail Assist",
          "Prepare a task and reply from an email.",
          ["Open an email.", "Click Prepare task & reply.", "Review the result before adding or sending it."],
          "Nothing is added or sent until you click."),
      ],
    },
    {
      id: "compose",
      title: "Compose",
      icon: PenSquare,
      desc: "Write and send emails.",
      articles: [
        article("send-email", "Send a new email",
          "Write a message and send it from your connected account.",
          ["Click Compose.", "Add the recipient and subject.", "Write your message and attach files if needed.", "Click Send."],
          "Closing the window keeps your draft."),
      ],
    },
  ],
};