import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "hrms",
    title: "HRMS – HR Management System",
    category: "HRMS · Business App",
    summary: "Employee management, attendance and working-hours calculation.",
    description:
      "A human resource management system to manage employee records, daily attendance with check-in and check-out times, leave, and automatic working-hours calculation. Managers get a dashboard with who is present today, weekly working-hours charts and downloadable reports.",
    image: "/images/projects/hrms.svg",
    imageLight: "/images/projects/hrms-light.svg",
    tags: ["HRMS", "Attendance", "Working Hours", "Leave Management", "Dashboard"],
    year: 2025,
    featured: true,
    results: ["Attendance tracking", "Auto working-hours calculation", "Leave management"],
  },
  {
    slug: "cctv-camera-analytics",
    title: "CCTV Camera Analytics",
    category: "AI · Computer Vision",
    summary: "AI tracks human movement across all cameras and detects who is working.",
    description:
      "An AI-powered CCTV camera analytics system that checks all office cameras at once. It tracks each person's movement from camera to camera across the whole office, and detects how many people are present, whether each person is working on a laptop or idle, and which desks are empty. It also counts people entering and leaving, and shows everything on a live dashboard.",
    image: "/images/projects/cctv-analytics.svg",
    imageLight: "/images/projects/cctv-analytics-light.svg",
    tags: ["AI", "CCTV Analytics", "Human Movement Tracking", "Multi-Camera", "Computer Vision", "People Counting", "Laptop Detection", "Live Dashboard"],
    year: 2025,
    featured: true,
    results: ["Movement tracking across all cameras", "People count per camera", "Laptop usage detection", "Working / idle status"],
  },
  {
    slug: "web3-multichain-wallet",
    title: "Web3 Multi-Chain Wallet",
    category: "Web3 · Mobile & Web",
    summary: "Secure multi-chain crypto wallet for mobile and web.",
    description:
      "A non-custodial Web3 wallet that supports multiple blockchains in one app. Users can create or import wallets, send and receive tokens, switch networks, view balances and transaction history, and connect to dApps — available as both a mobile app and a web app.",
    image: "/images/projects/web3-wallet.svg",
    imageLight: "/images/projects/web3-wallet-light.svg",
    tags: ["Blockchain", "Web3", "Multi-Chain", "React Native", "Next.js", "Ethers.js"],
    year: 2025,
    featured: true,
    results: ["Multi-chain support", "Mobile + Web apps", "dApp connect"],
  },
  {
    slug: "stock-management-delivery",
    title: "Stock Management & Delivery System",
    category: "Business App · Web & Mobile",
    summary: "Stock conversion, inventory maintenance and delivery tracking.",
    description:
      "A business application available as both a web app and a mobile app. An end-to-end inventory platform to maintain stock levels, convert stock between units and products, and manage deliveries. Includes low-stock alerts, stock in/out history, delivery assignment and status tracking, and reports for business owners. All inventory, stock and delivery data is stored in a MySQL database, with a blockchain network used to record stock and delivery transactions.",
    image: "/images/projects/stock-management.svg",
    imageLight: "/images/projects/stock-management-light.svg",
    tags: ["Web App", "Mobile App", "Inventory", "Delivery Tracking", "Node.js", "MySQL", "Blockchain Network"],
    year: 2025,
    featured: true,
    results: ["Web + Mobile apps", "Real-time stock levels", "Delivery tracking", "Stock conversion"],
  },
  {
    slug: "commercial-web-custom-apps",
    title: "Commercial Websites & Custom Apps",
    category: "Web · UI/UX · Mobile",
    summary: "Commercial websites, customized app UIs and mobile apps.",
    description:
      "Design and development of commercial business websites, customized application user interfaces tailored to each client's brand and workflow, and cross-platform mobile apps — from first wireframe to launch.",
    image: "/images/projects/commercial-apps.svg",
    imageLight: "/images/projects/commercial-apps-light.svg",
    tags: ["Next.js", "UI/UX Design", "Mobile App", "Responsive"],
    year: 2024,
    featured: true,
    results: ["Commercial websites", "Custom UI design", "Mobile apps"],
  },
];
