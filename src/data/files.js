import { Files, Rocket, Upload, Search } from "lucide-react";

import files1 from "../assets/tour/files-1.png";

const spot = (x, y, w, h, title, desc) => ({ x, y, w, h, title, desc });
const article = (id, title, intro, steps, tip) => ({ id, title, intro, steps, tip });

export const files = {
  title: "Files",
  icon: Files,
  tour: {
    screens: [
      {
        label: "Files",
        image: files1,
        spots: [
          spot(0.7, 6.8, 7.3, 3.4, "Storage used", "See how much of your storage is in use."),
          spot(8.2, 15.3, 9.8, 34.3, "Favorites", "Home, Recent, Starred, your files, team files and shared files."),
          spot(8.2, 51, 9.8, 21.8, "Categories", "Browse documents, images, videos, audio and archives."),
          spot(8.2, 73.3, 9.8, 18.9, "Sources", "Files from email, WhatsApp and Arazen."),
          spot(20.4, 21.2, 26.6, 4.4, "File actions", "Create a folder, upload, fetch from a URL or download."),
          spot(52, 15, 13.6, 4.4, "Search", "Find a file in the current location."),
          spot(57, 21.2, 16.4, 4.4, "Sort and filter", "Filter by category and change the sort order."),
          spot(20.4, 28, 31.7, 22.3, "Your files", "Each card shows the size, date and sharing."),
          spot(74.8, 14.1, 16.7, 56, "File details", "Select a file to preview details, versions and actions."),
        ],
      },
    ],
  },
  sections: [
    {
      id: "getting-started",
      title: "Getting started",
      icon: Rocket,
      desc: "Learn where your files are.",
      articles: [
        article("overview", "What is Files?",
          "Files keeps your uploads and attachments in one place.",
          ["Open Files from the bottom dock.", "Choose a location from the left panel.", "Select a file to see its details."]),
      ],
    },
    {
      id: "add-files",
      title: "Add files",
      icon: Upload,
      desc: "Upload and organise your files.",
      articles: [
        article("upload", "Upload a file",
          "Add files from your device or from a link.",
          ["Click Upload and choose your files.", "To add from a link, click Fetch from URL.", "Check that the file appears in the list."]),
        article("new-folder", "Create a folder",
          "Keep related files together.",
          ["Open the location you want.", "Click New folder.", "Enter a name and confirm."]),
      ],
    },
    {
      id: "find-files",
      title: "Find files",
      icon: Search,
      desc: "Search, sort and filter.",
      articles: [
        article("search", "Find a file",
          "Narrow down the list quickly.",
          ["Type the file name in the search box.", "Use All categories or Filters to narrow the results.", "Switch between grid and list view."]),
      ],
    },
  ],
};