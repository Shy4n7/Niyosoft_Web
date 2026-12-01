export type IconName = "phone" | "globe" | "cart" | "card" | "wrench" | "grid" | "bot" | "chart" | "bolt" | "server" | "database" | "film" | "pen" | "mic";

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  points: readonly string[];
  icon: IconName;
};

export const services: readonly Service[] = [
  {
    slug: "mobile-apps",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    summary: "Android and iOS apps designed around how your customers actually use their phones, including native Android apps.",
    points: ["Customer-facing apps", "Admin and staff apps", "Push notifications", "Play Store and App Store publishing"],
    icon: "phone",
  },
  {
    slug: "websites",
    title: "Website Development",
    shortTitle: "Websites",
    summary: "Fast, search-friendly websites and web apps that look right on every screen and are easy to keep updated.",
    points: ["Company and product sites", "Web apps and customer portals", "SEO setup", "Domain and hosting setup"],
    icon: "globe",
  },
  {
    slug: "online-ordering",
    title: "E-commerce & Online Ordering",
    shortTitle: "Online Ordering",
    summary: "Let customers browse, order and get home delivery, with an order flow your team can manage.",
    points: ["Product catalogue", "Cart and checkout", "Order tracking", "Delivery management"],
    icon: "cart",
  },
  {
    slug: "payments",
    title: "Payment Integration",
    shortTitle: "Payments",
    summary: "Secure online payments built into your app or website through trusted payment gateways.",
    points: ["UPI, cards and wallets", "Payment gateway setup", "Payment confirmations", "Refund handling"],
    icon: "card",
  },
  {
    slug: "custom-software",
    title: "Custom Business Software",
    shortTitle: "Custom Software",
    summary: "Software shaped to your workflow, replacing paperwork, spreadsheets and outdated systems with one reliable system.",
    points: ["Billing and GST invoicing", "Inventory and stock", "Customer credit and ledgers", "Multi-computer and desktop apps", "Data migration from old software"],
    icon: "grid",
  },
  {
    slug: "ai-chatbots",
    title: "AI Chatbots & Assistants",
    shortTitle: "AI Chatbots",
    summary: "Chatbots that answer questions from your documents, products or data, on your website or WhatsApp.",
    points: ["Website and WhatsApp chatbots", "Answers from your PDFs and data", "Ask your database in plain language", "Prompt design and testing", "Secure, staff-only access"],
    icon: "bot",
  },
  {
    slug: "business-insights",
    title: "Business Insights & Forecasting",
    shortTitle: "Insights",
    summary: "Dashboards and predictions that show what is selling, what to reorder and what looks wrong.",
    points: ["Sales dashboards", "Demand forecasting", "Unusual activity alerts", "Reports on your phone"],
    icon: "chart",
  },
  {
    slug: "automation",
    title: "Automation & WhatsApp Integration",
    shortTitle: "Automation",
    summary: "Let routine work run itself, with statements, reminders and alerts sent automatically.",
    points: ["WhatsApp bills and statements", "Payment reminders", "Daily summaries", "Automated reports"],
    icon: "bolt",
  },
  {
    slug: "erp-consulting",
    title: "ERP & SAP Consulting",
    shortTitle: "ERP & SAP",
    summary: "Business know-how that connects how your company sells, stocks and bills with what the software should do.",
    points: ["SAP Sales and Distribution advice", "Tally and ERP workflow mapping", "Order-to-cash process design", "Fitting software to how traders really work"],
    icon: "server",
  },
  {
    slug: "data-engineering",
    title: "Data Engineering & ETL",
    shortTitle: "Data & ETL",
    summary: "Move, clean and organise your business data so reports, dashboards and AI tools can rely on it.",
    points: ["Data migration and cleaning", "ETL pipelines", "Combining data from several systems", "Report-ready data"],
    icon: "database",
  },
  {
    slug: "ad-films",
    title: "Ad Films & Promo Videos",
    shortTitle: "Ad Films",
    summary: "Commercial films, shop videos and reels that show your business at its best, planned, shot and edited for you.",
    points: ["Commercial ad films", "Shop and product films", "Social media reels", "Scripting, shooting and editing"],
    icon: "film",
  },
  {
    slug: "ux-design",
    title: "UX & Product Design",
    shortTitle: "UX Design",
    summary: "Clear, easy-to-use screens for websites and apps, designed around your customers before a line of code is written.",
    points: ["User research and wireframes", "UI design for web and mobile", "Website design and branding", "Usability testing"],
    icon: "pen",
  },
  {
    slug: "podcast-video",
    title: "Podcast & Video Content",
    shortTitle: "Podcasts & Video",
    summary: "Podcasts and founder videos that build trust in your business, produced, edited and repurposed for every channel.",
    points: ["Podcast production", "Founder and business videos", "Video editing and repurposing", "Brand storytelling"],
    icon: "mic",
  },
  {
    slug: "it-support",
    title: "Software Installation & IT Support",
    shortTitle: "IT Support",
    summary: "Setup, installation and ongoing support so your systems keep running without interruptions.",
    points: ["Software installation", "System setup", "Troubleshooting", "Maintenance"],
    icon: "wrench",
  },
];
