import { Megaphone, Rocket, Users, PenSquare } from "lucide-react";

import campaign1 from "../assets/tour/campaign-1.png";
import campaign2 from "../assets/tour/campaign-2.png";
import campaign3 from "../assets/tour/campaign-3.png";
import campaign31 from "../assets/tour/campaign-31.png";
import campaign4 from "../assets/tour/campaign-4.png";

const spot = (x, y, w, h, title, desc) => ({ x, y, w, h, title, desc });
const article = (id, title, intro, steps, tip) => ({ id, title, intro, steps, tip });

export const campaigns = {
  title: "Campaigns",
  icon: Megaphone,
  tour: {
    screens: [
      {
        label: "Campaigns",
        image: campaign1,
        spots: [
          spot(91.1, 7.6, 7.8, 5, "Create campaign", "Start a new campaign."),
          spot(7.7, 16.8, 83.7, 7.7, "Summary", "Campaigns, running, sent and replies."),
          spot(7.8, 29, 10.9, 36.4, "Channels", "Filter by WhatsApp, Email, Meta Ads or Google Ads."),
          spot(7.8, 67, 10.9, 28.8, "Insights and audiences", "Ads performance, messaging analytics and audiences."),
          spot(20.3, 31.2, 33.3, 5.6, "Search and filters", "Find and sort campaigns."),
        ],
      },
      {
        label: "1. Setup",
        image: campaign2,
        spots: [
          spot(14.8, 39, 71.3, 8.3, "Campaign name", "Enter a clear name."),
          spot(14.8, 48.8, 47.5, 12.3, "Channel", "Choose where the campaign runs."),
          spot(79.2, 64.9, 6.9, 4, "Continue", "Go to the next step."),
          spot(11.9, 72.6, 75.2, 27, "Next steps", "Each step unlocks after the one above."),
        ],
      },
      {
        label: "2. Audience",
        image: campaign3,
        spots: [
          spot(6.7, 51, 82.5, 8.3, "Contact sources", "Saved audience, file upload, contacts, database or AI command."),
          spot(6.7, 61.3, 82.5, 17.3, "Upload a file", "Drop an Excel or CSV file with up to 5,000 contacts."),
          spot(7.2, 80.4, 10.2, 3.2, "Sample file", "Download the sample Excel."),
          spot(79.2, 16.4, 11.2, 4.2, "Audience count", "Number of contacts added."),
        ],
      },
      {
        label: "Map and import",
        image: campaign31,
        spots: [
          spot(6.9, 37.4, 33.9, 16.4, "Map columns", "Match your columns to name, number, email and company."),
          spot(6.9, 54.7, 13.3, 4.8, "Validation", "Valid, invalid and duplicate rows."),
          spot(6.9, 61.2, 87.7, 13.7, "Review rows", "Untick any contact you want to leave out."),
          spot(86.1, 76.2, 8.5, 4.7, "Import", "Add the selected contacts."),
        ],
      },
      {
        label: "3. Content",
        image: campaign4,
        spots: [
          spot(6.6, 17.6, 66.1, 7.3, "AI Generate", "Describe the message and let AI draft it."),
          spot(6.6, 30.7, 66.1, 27.9, "Send from", "Connect the Cloud API or link a number by QR."),
          spot(6.6, 59, 66.1, 12.8, "Message", "Write and personalise with fields such as {{first_name}}."),
          spot(6.6, 73.7, 66.1, 11.2, "Files", "Add shared Drive, OneDrive or Dropbox links."),
          spot(74, 17.6, 23.9, 66.5, "Live preview", "See how a contact receives the message."),
        ],
      },
    ],
  },
  sections: [
    {
      id: "getting-started",
      title: "Getting started",
      icon: Rocket,
      desc: "Create your first campaign.",
      articles: [
        article("create-campaign", "Create a campaign",
          "A campaign has four steps: Setup, Audience, Content, and Schedule and launch.",
          ["Click Create campaign.", "Enter a name and choose a channel.", "Add your audience.", "Prepare the content.", "Schedule and launch the campaign."]),
      ],
    },
    {
      id: "audience",
      title: "Audience",
      icon: Users,
      desc: "Add the people you want to reach.",
      articles: [
        article("upload-contacts", "Upload contacts from a file",
          "Import contacts from Excel or CSV.",
          ["Select Upload Excel / CSV.", "Drop your file. The first row must contain column names.", "Map the columns.", "Review the valid rows.", "Click Import contacts, then Continue."],
          "Download the sample Excel to see the expected format."),
      ],
    },
    {
      id: "content",
      title: "Content",
      icon: PenSquare,
      desc: "Write and preview your message.",
      articles: [
        article("write-message", "Prepare a WhatsApp message",
          "Connect a number, write the message and check the preview.",
          ["Connect the Cloud API or scan the QR code.", "Write the message or use AI Generate.", "Add file links if needed.", "Check the live preview and click Continue."],
          "The official Cloud API is recommended for large audiences."),
      ],
    },
  ],
};