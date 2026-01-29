export type MediaItem = {
  type: "image" | "video";
  src: string;
  caption: string;
};

export type Problem = {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  href: string; // Internal MDX route
  links: {
    live?: string;
    github?: string;
    publication?: string;
  };
  gallery: MediaItem[]; // <--- New Field
};

export const problems: Problem[] = [
  {
    id: "eduprime",
    title: "Assessment & Analytics Platform",
    category: "Production System",
    description:
      "A full-fledged assessment and analytics platform used in production by an education institute.",
    tags: ["Full Stack", "System Design", "Analytics", "RBAC"],
    href: "/problems/eduprime",
    links: {
      live: "https://www.eduprimeglobalacademy.com/",
    },
    gallery: [
      {
        type: "image",
        src: "/images/eduprime-dashboard.png",
        caption: "Educator Dashboard: Real-time analytics & student tracking",
      },
      {
        type: "image",
        src: "/images/eduprime-exam.png",
        caption: "Student Runtime: Distraction-free exam interface",
      },
      {
        type: "image",
        src: "/images/eduprime-arch.png",
        caption: "System Architecture: 3-Surface Model",
      },
    ],
  },
  {
    id: "distributed-systems",
    title: "Distributed Systems & Streaming",
    category: "Backend Engineering",
    description:
      "Event-driven systems exploring streaming, fault tolerance, and producer–consumer architectures.",
    tags: ["Kafka", "Event Streaming", "Fault Tolerance"],
    href: "/problems/distributed-systems",
    links: {
      github: "https://github.com/pandey0/mini-Kafka",
    },
    gallery: [
      {
        type: "image",
        src: "/images/kafka-arch.png",
        caption: "Architecture: Producer-Broker-Consumer decoupling",
      },
      {
        type: "image",
        src: "/images/kafka-terminal.png",
        caption: "Terminal Logs: Partition rebalancing in action",
      },
      {
        type: "image",
        src: "/images/alerts-flow.png",
        caption: "Alerts Pipeline: Real-time trigger logic",
      },
    ],
  },
  {
    id: "research",
    title: "Multimodal Posture Monitoring",
    category: "Applied Research",
    description:
      "Peer-reviewed research combining sensors, computer vision, and machine learning for real-time health monitoring.",
    tags: ["Computer Vision", "Machine Learning", "Real-Time", "MQTT"],
    href: "/problems/research",
    links: {
      publication:
        "https://link.springer.com/chapter/10.1007/978-981-97-4228-8_6",
    },
    gallery: [
      {
        type: "image",
        src: "/images/research-setup.png",
        caption: "Hardware Setup: Ultrasonic sensors + Camera rig",
      },
      {
        type: "image",
        src: "/images/cv-output.png",
        caption: "OpenCV Output: Facial landmark detection",
      },
      {
        type: "image",
        src: "/images/paper-abstract.png",
        caption: "Publication: Springer abstract & methodology",
      },
    ],
  },
  {
    id: "shopmerge",
    title: "3D Commerce UX",
    category: "Frontend Engineering",
    description:
      "An interactive 3D e-commerce product experience focused on reducing purchase friction.",
    tags: ["Next.js", "React Three Fiber", "3D UX", "Performance"],
    href: "/problems/shopmerge",
    links: {
      live: "https://shopmerge.vercel.app/",
      github: "https://github.com/pandey0/shopmerge",
    },
    gallery: [
      {
        type: "video",
        src: "/images/shopmerge-demo.mp4",
        caption: "Interaction Demo: Orbit controls & state management",
      },
      {
        type: "image",
        src: "/images/shopmerge-mobile.png",
        caption: "Mobile View: Responsive 3D canvas",
      },
    ],
  },
  {
    id: "dhan",
    title: "Transactional Banking System (Dhan)",
    category: "Full-Stack / Backend Systems",
    description:
      "A role-based digital banking system with secure authentication, transactional workflows, and administrative oversight.",
    tags: ["Transactions", "RBAC", "Data Integrity", "Full Stack"],
    href: "/problems/dhan",
    links: {
      github: "https://github.com/pandey0/dhanproduction",
    },
    gallery: [
      {
        type: "image",
        src: "/images/dhan-flow.png",
        caption: "Transaction Flow: Atomic transfer logic",
      },
      {
        type: "image",
        src: "/images/dhan-admin.png",
        caption: "Admin Panel: User oversight & audit logs",
      },
    ],
  },
  {
    id: "gyaani",
    title: "Gamified AI Learning (Gyaani)",
    category: "Realtime & AI Product",
    description:
      "A competitive ed-tech platform featuring AI-generated quizzes, real-time multiplayer battles, and an in-app economy.",
    tags: ["Supabase", "GenAI", "Realtime"],
    href: "/problems/gyaani",
    links: {
      live: "https://gyaani24x7.in/",
    },
    gallery: [
      {
        type: "image",
        src: "/images/gyaani-lobby.png",
        caption: "Multiplayer Lobby: Real-time user sync",
      },
      {
        type: "image",
        src: "/images/gyaani-quiz.png",
        caption: "Quiz Interface: AI-generated questions",
      },
      {
        type: "image",
        src: "/images/gyaani-leaderboard.png",
        caption: "Live Leaderboard: WebSocket updates",
      },
    ],
  },
];