import { Settings2, Users, ShieldCheck, CreditCard, Palette } from "lucide-react";

export const controlCenter = {
  title: "Control Center",
  icon: Settings2,
  sections: [
    {
      id: "users", title: "Users & roles", icon: Users,
      desc: "Manage people and access.",
      articles: [
        { id: "add-user", title: "Add a user", intro: "Give someone access to the OS.",
          steps: ["Open Control Center.", "Click Users, then Add user.", "Enter their details and role."] },
        { id: "manage-roles", title: "Manage roles and permissions", intro: "Control what each role can do.",
          steps: ["Open Roles.", "Select a role.", "Turn permissions on or off and save."] },
      ],
    },
    {
      id: "security", title: "Security", icon: ShieldCheck,
      desc: "Protect your account.",
      articles: [
        { id: "password-rules", title: "Set password rules", intro: "Require stronger passwords.",
          steps: ["Open Security.", "Click Password policy.", "Set your rules and save."] },
        { id: "sessions", title: "Manage active sessions", intro: "See where your account is signed in.",
          steps: ["Open Security.", "Click Sessions.", "Sign out any session you don't recognise."] },
      ],
    },
    {
      id: "billing", title: "Account & billing", icon: CreditCard,
      desc: "Plans and payments.",
      articles: [
        { id: "account-details", title: "Update account details", intro: "Keep your company information current.",
          steps: ["Open Account.", "Edit your details.", "Click Save."] },
        { id: "view-billing", title: "View invoices and billing", intro: "See past payments.",
          steps: ["Open Billing.", "Click Invoices.", "Download the one you need."] },
      ],
    },
    {
      id: "customization", title: "Customization", icon: Palette,
      desc: "Make the OS yours.",
      articles: [
        { id: "branding", title: "Change branding", intro: "Add your logo and colors.",
          steps: ["Open Customization.", "Upload your logo.", "Choose your colors and save."] },
        { id: "defaults", title: "Set default preferences", intro: "Choose language, timezone and more.",
          steps: ["Open Preferences.", "Select your defaults.", "Click Save."] },
      ],
    },
  ],
};