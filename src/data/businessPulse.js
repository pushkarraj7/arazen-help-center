import {
  Rocket, LayoutDashboard, BarChart3, FileText, BellRing, SlidersHorizontal, Activity,
} from "lucide-react";

export const businessPulse = {
  title: "Business Pulse",
  icon: Activity,
  sections: [
    {
      id: "getting-started",
      title: "Getting started",
      icon: Rocket,
      desc: "Learn what Business Pulse is and how to open it.",
      articles: [
        {
          id: "what-is-business-pulse",
          title: "What is Business Pulse?",
          intro: "Business Pulse gives you a live overview of your key business numbers in one dashboard.",
          steps: [
            "Open Business Pulse from the main menu.",
            "Review the summary cards at the top of the page.",
            "Scroll down to see charts and trends.",
          ],
          tip: "Data refreshes automatically, so you always see the latest numbers.",
        },
        {
          id: "open-first-time",
          title: "Open Business Pulse for the first time",
          intro: "Set up your view in a minute the first time you open it.",
          steps: [
            "Click Business Pulse in the main menu.",
            "Choose the workspace you want to track.",
            "Pick a date range and click Apply.",
          ],
        },
      ],
    },
    {
      id: "dashboard",
      title: "Dashboard & widgets",
      icon: LayoutDashboard,
      desc: "Add, move and resize widgets to build your own view.",
      articles: [
        {
          id: "add-widget",
          title: "Add a widget",
          intro: "Widgets show a single metric or chart on your dashboard.",
          steps: [
            "Click Customize at the top right.",
            "Click Add widget and choose a metric.",
            "Click Save to place it on your dashboard.",
          ],
        },
        {
          id: "rearrange-widgets",
          title: "Rearrange and resize widgets",
          intro: "Organize the dashboard so the most important metrics come first.",
          steps: [
            "Click Customize.",
            "Drag a widget to a new position.",
            "Drag the bottom corner to resize it, then click Save.",
          ],
        },
        {
          id: "date-range",
          title: "Change the date range",
          intro: "Look at today, last week, last month or any custom period.",
          steps: [
            "Click the date selector at the top.",
            "Choose a preset or pick custom dates.",
            "Click Apply. All widgets update together.",
          ],
        },
      ],
    },
    {
      id: "metrics",
      title: "Metrics & KPIs",
      icon: BarChart3,
      desc: "Understand how each number is calculated.",
      articles: [
        {
          id: "understand-metrics",
          title: "Understand your key metrics",
          intro: "Each card shows a value, a trend arrow and the change from the previous period.",
          steps: [
            "Hover over a card to see how it is calculated.",
            "Green means improvement, red means decline.",
            "Click a card to see the detailed breakdown.",
          ],
        },
        {
          id: "compare-periods",
          title: "Compare with a previous period",
          intro: "See how you are doing compared to earlier.",
          steps: [
            "Turn on Compare in the date selector.",
            "Choose the previous period or the same period last year.",
            "Comparison values appear on every widget.",
          ],
        },
      ],
    },
    {
      id: "reports",
      title: "Reports & exports",
      icon: FileText,
      desc: "Create, download and schedule reports.",
      articles: [
        {
          id: "generate-report",
          title: "Generate a report",
          intro: "Turn your dashboard into a shareable report.",
          steps: [
            "Click Reports at the top right.",
            "Choose the metrics and date range.",
            "Click Generate.",
          ],
        },
        {
          id: "export-report",
          title: "Export a report",
          intro: "Download your report to share outside the OS.",
          steps: [
            "Open the report you want.",
            "Click Export.",
            "Choose PDF or CSV and download.",
          ],
        },
        {
          id: "schedule-report",
          title: "Schedule reports",
          intro: "Get a report in your inbox on a regular basis.",
          steps: [
            "Open a report and click Schedule.",
            "Choose daily, weekly or monthly.",
            "Add recipients and click Save.",
          ],
        },
      ],
    },
    {
      id: "alerts",
      title: "Alerts & notifications",
      icon: BellRing,
      desc: "Get notified when a metric changes.",
      articles: [
        {
          id: "create-alert",
          title: "Create a metric alert",
          intro: "Be notified when a number goes above or below a limit you set.",
          steps: [
            "Open the metric you want to watch.",
            "Click Set alert.",
            "Enter the condition and click Save.",
          ],
          tip: "Use alerts for numbers you cannot afford to miss.",
        },
        {
          id: "manage-notifications",
          title: "Manage notifications",
          intro: "Choose how and when you receive alerts.",
          steps: [
            "Go to Business Pulse settings.",
            "Open Notifications.",
            "Turn alerts on or off for each channel.",
          ],
        },
      ],
    },
    {
      id: "settings",
      title: "Settings & access",
      icon: SlidersHorizontal,
      desc: "Control who can view and what data is shown.",
      articles: [
        {
          id: "who-can-view",
          title: "Choose who can view Business Pulse",
          intro: "Limit access to the people who need it.",
          steps: [
            "Open Business Pulse settings.",
            "Click Access.",
            "Add or remove members and set their role.",
          ],
        },
        {
          id: "data-sources",
          title: "Connect data sources",
          intro: "Bring in data from other parts of the OS.",
          steps: [
            "Open Business Pulse settings.",
            "Click Data sources.",
            "Select a source and click Connect.",
          ],
        },
      ],
    },
  ],
};