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
    },},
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
  },},
  {
    id: "gyaani",
    title: "Gamified AI Learning (Gyaani)",
    category: "Realtime & AI Product",
    description: "A competitive ed-tech platform featuring AI-generated quizzes, real-time multiplayer battles, and an in-app economy.",
    tags: ["Supabase", "GenAI", "Realtime"],
    href: "/problems/gyaani",
    links: {
      // Replace with actual links if available, or keep generic for now
      live: "https://gyaani24x7.in/", 
    }
  },
];
