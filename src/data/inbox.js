import { Inbox, Rocket, Search, Bell, Tag } from "lucide-react";

export const inbox = {
  title: "Inbox",
  icon: Inbox,
  sections: [
    {
      id: "getting-started", title: "Getting started", icon: Rocket,
      desc: "Learn how Inbox works.",
      articles: [
        { id: "what-is-inbox", title: "What is Inbox?", intro: "Inbox brings all your messages and notifications into one place.",
          steps: ["Click Inbox in the main menu.", "Select a conversation on the left.", "Read and reply on the right."] },
        { id: "send-message", title: "Send a message", intro: "Start a new conversation with a teammate.",
          steps: ["Click New message.", "Choose the recipient.", "Type your message and press Send."] },
      ],
    },
    {
      id: "organize", title: "Organize messages", icon: Tag,
      desc: "Keep your inbox clean.",
      articles: [
        { id: "labels", title: "Use labels", intro: "Labels help you group related conversations.",
          steps: ["Open a conversation.", "Click Label.", "Choose or create a label."] },
        { id: "archive", title: "Archive or delete conversations", intro: "Clear what you no longer need.",
          steps: ["Select a conversation.", "Click Archive or Delete.", "Find archived items under the Archived tab."] },
      ],
    },
    {
      id: "search", title: "Search & filters", icon: Search,
      desc: "Find any message fast.",
      articles: [
        { id: "search-messages", title: "Search messages", intro: "Search by name, keyword or date.",
          steps: ["Click the search bar at the top.", "Type your keyword.", "Select a result to open it."] },
        { id: "filters", title: "Filter conversations", intro: "Show only what you need.",
          steps: ["Click Filter.", "Choose unread, assigned or labelled.", "Click Apply."] },
      ],
    },
    {
      id: "notifications", title: "Notifications", icon: Bell,
      desc: "Control your alerts.",
      articles: [
        { id: "notification-settings", title: "Change notification settings", intro: "Choose what you get notified about.",
          steps: ["Open Inbox settings.", "Click Notifications.", "Turn each type on or off."] },
        { id: "mute", title: "Mute a conversation", intro: "Stop alerts from a busy thread.",
          steps: ["Open the conversation.", "Click the three dots.", "Select Mute."] },
      ],
    },
  ],
};