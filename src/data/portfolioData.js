export const personalInfo = {
  name: "G.Yesobhu",
  fullName: "Gundlapally Yesobhu",
  title: "Full-Stack Developer",
  bio: "I'm a passionate MERN stack developer who builds meaningful digital experiences — from full-stack web apps to faith-driven mobile applications.",
  email: "gundlapallijoseph225@gmail.com",
  github: "https://github.com/Evanjosephj",
  linkedin: "www.linkedin.com/in/yesobhu",
  location: "Hyderabad, India",
};

export const projects = [
  {
    id: 1,
    title: "Train Booking App",
    description:
      "A full-stack MERN application for booking train tickets. Features user authentication with JWT, seat selection, booking management, and REST APIs built with Express.",
    tech: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    type: "Full Stack",
    color: "#6366f1",
    github: "#",
    live: "#",
    icon: "train",        // ← icon key, mapped in Projects.js
  },
  {
    id: 2,
    title: "SoulGuide",
    description:
      "A faith-based mobile app built with React Native and Expo targeting Google Play Store. Features devotional flows, spiritual habit tracking, and community features.",
    tech: ["React Native", "Expo", "JavaScript"],
    type: "Mobile App",
    color: "#f59e0b",
    github: "#",
    live: "#",
    icon: "mobile",
  },
  {
    id: 3,
    title: "AI Financial Platform",
    description:
      "A multi-agent AI financial analysis platform using the Agno framework. Features intelligent agents for market analysis and portfolio insights.",
    tech: ["FastAPI", "React", "Python", "Agno"],
    type: "AI Platform",
    color: "#10b981",
    github: "#",
    live: "#",
    icon: "ai",
  },
];

export const skills = [
  {
    category: "Frontend",
    color: "#6366f1",
    items: [
      { name: "React",        icon: "FaReact" },
      { name: "React Native", icon: "TbBrandReactNative" },
      { name: "JavaScript",   icon: "SiJavascript" },
      { name: "HTML5",        icon: "FaHtml5" },
      { name: "CSS3",         icon: "FaCss3Alt" },
    ],
  },
  {
    category: "Backend",
    color: "#f59e0b",
    items: [
      { name: "Node.js",   icon: "FaNodeJs" },
      { name: "Express",   icon: "SiExpress" },
      { name: "REST APIs", icon: "TbApi" },
      { name: "FastAPI",   icon: "SiFastapi" },
      { name: "Python",    icon: "FaPython" },
    ],
  },
  {
    category: "Database",
    color: "#10b981",
    items: [
      { name: "MongoDB",  icon: "SiMongodb" },
      { name: "Mongoose", icon: "SiMongoose" },
      { name: "SQL",      icon: "BsDatabase" },
    ],
  },
  {
    category: "Tools",
    color: "#ec4899",
    items: [
      { name: "Git",     icon: "FaGit" },
      { name: "GitHub",  icon: "FaGithub" },
      { name: "VS Code", icon: "VscVscode" },
      { name: "Expo",    icon: "SiExpo" },
      { name: "Postman", icon: "SiPostman" },
    ],
  },
];