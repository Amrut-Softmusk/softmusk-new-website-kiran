// Internship tracks and workshop topics. Shared by the pages, JSON-LD and /llms.txt.

export const INTERNSHIP_DURATION = { label: "6 months", iso: "P6M" } as const;

export const INTERNSHIP_TRACKS = [
  {
    title: "React & IIoT Hardware",
    description:
      "Build robust frontend architectures using React and integrate them directly with Industrial IoT (IIoT) sensors via WebSockets. You won't just build UI; you will build interfaces that control physical hardware in real-time.",
  },
  {
    title: "Next.js Full-Stack",
    description:
      "Master server-side rendering, secure API routes, and robust authentication boundaries. Connect your robust frontend to a heavily optimized PostgreSQL database using Prisma ORM.",
  },
  {
    title: "Cloud & DevOps",
    description:
      "Your code doesn't matter if it can't run in production. Containerize your applications using Docker, build robust CI/CD pipelines, and deploy globally across AWS Infrastructure.",
  },
  {
    title: "UI/UX Product Design",
    description:
      "Design isn't just making things look pretty. Build comprehensive design systems in Figma, sync them with Tailwind CSS tokens, and ensure engineering handoffs are absolutely seamless.",
  },
] as const;

export const WORKSHOP_TOPICS = [
  "Next.js and React",
  "Full-stack web development",
  "Cloud deployment (AWS, Vercel)",
  "UI/UX with Tailwind CSS and Framer Motion",
] as const;

/** Value the registration form stores for a diploma track, e.g. "Diploma – Cybersecurity". */
export const diplomaProgram = (title: string) => `Diploma – ${title}`;

export const DIPLOMA_GROUPS = [
  { id: "it", label: "Computer Science & IT", short: "CS / IT diploma" },
  { id: "electronics", label: "Electronics & Electrical", short: "Electronics diploma" },
] as const;

export type DiplomaGroupId = (typeof DIPLOMA_GROUPS)[number]["id"];

export const DIPLOMA_TRACKS = [
  {
    slug: "fullstack",
    group: "it",
    title: "Full Stack Development",
    description:
      "Build complete web apps end to end: responsive pages in HTML, CSS and React, REST APIs in Node.js, and data stored in a real SQL database.",
    skills: ["React", "Node.js", "SQL", "Git"],
    image: "/images/diploma/fullstack.jpg",
  },
  {
    slug: "cloud",
    group: "it",
    title: "Cloud Computing",
    description:
      "Learn how apps run online: Linux servers, virtual machines, storage and networking on AWS, then deploy your own project to the cloud.",
    skills: ["AWS", "Linux", "Docker", "Networking"],
    image: "/images/diploma/cloud.jpg",
  },
  {
    slug: "cybersecurity",
    group: "it",
    title: "Cybersecurity",
    description:
      "See how systems are attacked and defended: network security basics, ethical hacking labs, vulnerability scanning and secure coding habits.",
    skills: ["Kali Linux", "Wireshark", "Nmap", "OWASP"],
    image: "/images/diploma/cybersecurity.jpg",
  },
  {
    slug: "aiml",
    group: "it",
    title: "AI & Machine Learning",
    description:
      "Train your first models in Python: prepare data, apply classic machine learning and neural networks, and turn a model into a small AI app.",
    skills: ["Python", "scikit-learn", "TensorFlow", "OpenCV"],
    image: "/images/diploma/aiml.jpg",
  },
  {
    slug: "data-science",
    group: "it",
    title: "Data Science",
    description:
      "Turn raw data into answers: clean and explore datasets with Python and SQL, build charts and dashboards, and present what you find.",
    skills: ["Python", "Pandas", "SQL", "Power BI"],
    image: "/images/diploma/data-science.jpg",
  },
  {
    slug: "iiot",
    group: "electronics",
    title: "Industrial IoT (IIoT)",
    description:
      "Connect sensors and machines to the cloud: microcontrollers, sensor interfacing, MQTT messaging and live monitoring dashboards.",
    skills: ["ESP32", "Arduino", "MQTT", "Sensors"],
    image: "/images/diploma/iiot.jpg",
  },
  {
    slug: "ev",
    group: "electronics",
    title: "Electric Vehicles (EV)",
    description:
      "Learn the building blocks of an electric vehicle: battery packs and BMS, motors and controllers, charging systems and basic diagnostics.",
    skills: ["Battery & BMS", "BLDC Motors", "Charging", "Diagnostics"],
    image: "/images/diploma/ev.jpg",
  },
  {
    slug: "plc",
    group: "electronics",
    title: "PLC & Industrial Automation",
    description:
      "Program the controllers that run factories: ladder logic, wiring sensors and actuators, HMI screens and the basics of SCADA.",
    skills: ["Ladder Logic", "HMI", "SCADA", "Wiring"],
    image: "/images/diploma/plc.jpg",
    badge: "Free · Stipend",
  },
] as const satisfies readonly {
  slug: string;
  group: DiplomaGroupId;
  title: string;
  description: string;
  skills: readonly string[];
  image: string;
  badge?: string;
}[];

/**
 * Internship domains for students of VTU-affiliated colleges (they apply through VTU Internyet).
 * `listed` marks the domain Softmusk currently has on its VTU Internyet page.
 */
export const VTU_TRACKS = [
  {
    slug: "full-stack",
    keyword: "CS VTU internship",
    title: "Full Stack Development",
    branches: "CSE · ISE · AI & ML · CSE (Data Science)",
    description:
      "Build a complete web app the way our client teams do: React front ends, Node.js and Next.js APIs, a SQL database, authentication and a real deployment, reviewed in pull requests by senior developers.",
    skills: ["React", "Next.js", "Node.js", "PostgreSQL", "Git"],
    image: "/images/domains/nextjs_postgres.jpg",
    listed: true,
  },
  {
    slug: "cloud-devops",
    keyword: "Cloud & DevOps internship",
    title: "Cloud & DevOps",
    branches: "CSE · ISE · AI & ML",
    description:
      "Run software in production: Linux servers, Docker containers, CI/CD pipelines and AWS deployments, plus the monitoring and backups that keep client systems online.",
    skills: ["AWS", "Linux", "Docker", "CI/CD"],
    image: "/images/domains/cloud_devops.jpg",
    listed: false,
  },
  {
    slug: "electronics-iiot",
    keyword: "Electronics VTU internship",
    title: "Electronics & Industrial IoT",
    branches: "ECE · EEE · Instrumentation",
    description:
      "Connect hardware to software: interface sensors with ESP32 and Arduino boards, send readings over MQTT and build live dashboards for the IIoT systems we deliver to factories.",
    skills: ["ESP32", "Sensors", "MQTT", "React"],
    image: "/images/domains/react_iiot.jpg",
    listed: false,
  },
  {
    slug: "ui-ux",
    keyword: "UI/UX internship",
    title: "UI/UX Product Design",
    branches: "All branches",
    description:
      "Design the screens our developers build: user flows, wireframes and design systems in Figma, handed off cleanly to Tailwind CSS components.",
    skills: ["Figma", "Design systems", "Prototyping", "Tailwind CSS"],
    image: "/images/domains/ui_ux.jpg",
    listed: false,
  },
] as const;
