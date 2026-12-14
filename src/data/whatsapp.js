import { MessageCircle, Rocket, Link2 } from "lucide-react";

import wa1 from "../assets/tour/whatsapp-1.png";
import wa2 from "../assets/tour/whatsapp-2.png";
import wa3 from "../assets/tour/whatsapp-3.jpeg";

const spot = (x, y, w, h, title, desc) => ({ x, y, w, h, title, desc });
const article = (id, title, intro, steps, tip) => ({ id, title, intro, steps, tip });

export const whatsapp = {
  title: "WhatsApp",
  icon: MessageCircle,
  tour: {
    screens: [
      {
        label: "Connection options",
        image: wa1,
        spots: [
          spot(82.4, 7.3, 16.4, 5, "Open and settings", "Open WhatsApp or manage providers and settings."),
          spot(79.4, 16.7, 7.3, 5.1, "Connection status", "Shows whether a number is connected."),
          spot(12.6, 42.8, 24.2, 55.1, "Arazen AI Assistant", "Use commands and approvals from your WhatsApp."),
          spot(37.6, 42.8, 24.1, 55.1, "Business Meta API", "Official option for customer chats, templates and campaigns."),
          spot(62.6, 42.8, 24.1, 55.1, "Personal WhatsApp", "Link by QR code. Your admin can disable this option."),
        ],
      },
      {
        label: "Secure pairing",
        image: wa2,
        spots: [
          spot(18, 27.8, 21, 34.2, "Assistant number", "Open WhatsApp or copy the number, then send the message."),
          spot(39.6, 29.8, 18.3, 30.3, "One-time code", "Copy the code or generate a new one if it expires."),
          spot(18, 64, 40.6, 21.8, "Scan with your phone", "Opens WhatsApp with the message ready to send."),
          spot(41.8, 90.2, 16.8, 5.7, "Confirm the link", "Check the connection after sending the message."),
          spot(60.5, 14.2, 22, 53.2, "What you can do", "Ask questions, receive alerts, manage work and approve actions."),
          spot(61.5, 69.9, 20.2, 15.3, "Authorized numbers", "Verified numbers appear here."),
        ],
      },
      {
        label: "Connected",
        image: wa3,
        spots: [
          spot(26.9, 13.9, 6.2, 6.5, "Connected", "Your number is linked."),
          spot(6.4, 49.2, 26.7, 15, "Verified number", "The number verified with the Arazen Assistant."),
          spot(16.8, 84.8, 10, 7.8, "Open WhatsApp", "Start chatting with the assistant."),
          spot(27.3, 84.8, 5.8, 7.8, "Unlink", "Disconnect your number."),
        ],
      },
    ],
  },
  sections: [
    {
      id: "getting-started",
      title: "Getting started",
      icon: Rocket,
      desc: "Choose how WhatsApp connects to Arazen.",
      articles: [
        article("options", "Which connection should you choose?",
          "Each option works on its own and has different capabilities.",
          ["Choose Arazen AI Assistant for commands and approvals.", "Choose Business Meta API for customer chats and campaigns.", "Choose Personal WhatsApp for chats and groups, if your admin allows it."]),
      ],
    },
    {
      id: "connect",
      title: "Connect WhatsApp",
      icon: Link2,
      desc: "Link and manage your number.",
      articles: [
        article("link-assistant", "Link your number to the assistant",
          "Pairing takes about a minute.",
          ["Open WhatsApp from the bottom dock.", "Click Go to the code.", "Send the one-time message to the assistant number, or scan the QR code.", "Click Check connection."],
          "No password or verification code is entered into Arazen."),
        article("unlink", "Unlink your number",
          "Disconnect a linked number at any time.",
          ["Open the WhatsApp page.", "Find the connected assistant card.", "Click Unlink."]),
      ],
    },
  ],
};