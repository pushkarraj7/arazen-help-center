import { Files, Upload, Folder, Share2, Lock } from "lucide-react";

export const filesHelp = {
  title: "Files",
  icon: Files,
  sections: [
    {
      id: "upload", title: "Upload files", icon: Upload,
      desc: "Add files to your workspace.",
      articles: [
        { id: "upload-files", title: "Upload files", intro: "Add documents, images and more.",
          steps: ["Open Files.", "Click Upload or drag files into the page.", "Wait for the upload to finish."] },
        { id: "supported-types", title: "Supported file types and size", intro: "Know what you can upload.",
          steps: ["Open Files.", "Click Upload.", "Check the supported types and size limit shown in the dialog."] },
      ],
    },
    {
      id: "folders", title: "Folders & organization", icon: Folder,
      desc: "Keep files tidy.",
      articles: [
        { id: "create-folder", title: "Create a folder", intro: "Group related files together.",
          steps: ["Click New folder.", "Enter a name.", "Click Create."] },
        { id: "move-files", title: "Move or rename files", intro: "Reorganize any time.",
          steps: ["Select a file.", "Click Move or Rename.", "Choose the new location or name."] },
      ],
    },
    {
      id: "sharing", title: "Sharing", icon: Share2,
      desc: "Share files with others.",
      articles: [
        { id: "share-file", title: "Share a file", intro: "Give teammates access to a file.",
          steps: ["Select the file.", "Click Share.", "Add people and choose View or Edit."] },
        { id: "share-link", title: "Create a share link", intro: "Share with anyone using a link.",
          steps: ["Click Share on a file.", "Turn on Link sharing.", "Copy the link."] },
      ],
    },
    {
      id: "permissions", title: "Permissions & security", icon: Lock,
      desc: "Control access.",
      articles: [
        { id: "permissions", title: "Manage file permissions", intro: "Decide who can view or edit.",
          steps: ["Open the file's Share settings.", "Find the person.", "Change their permission or remove access."] },
        { id: "restore", title: "Restore deleted files", intro: "Recover files deleted by mistake.",
          steps: ["Open Trash.", "Select the file.", "Click Restore."] },
      ],
    },
  ],
};