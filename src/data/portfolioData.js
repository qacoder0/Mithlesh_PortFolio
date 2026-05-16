/** Public path for “Home” (no `#home` in the address bar). */
export const HOME_PATH = import.meta.env.BASE_URL;

export const navLinks = [
  { id: "home", label: "Home", href: HOME_PATH },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
  { id: "resume", label: "Resume", href: "#resume" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const hero = {
  /** Served from `public/` — bundled as `/profile.png` */
  photo: "/profile.png",
  badge: "QA AUTOMATION ENGINEER | FULL STACK DEVELOPER",
  greeting: "Hi, I'm",
  name: "Mithlesh Kanaujia",
  title: "Automation Tester with Developer Skills",
  summary:
    "I design reliable test automation frameworks and build full-stack features that ship with confidence. From API contracts to UI flows, I focus on quality, speed, and maintainable code.",
  location: "Noida, India",
  email: "mkumardev28@gmail.com",
  phone: "+91  63079 04972",
  youtubeUrl: "https://www.youtube.com/watch?v=ZTdFStt6yjY&list=PLzLrj1DFimS77ouYaWt1KzxsV8ITSy31F",
  linkedinUrl: "https://linkedin.com",
  resumeUrl: "#resume",
};

export const stats = [
  { value: "4+", label: "Years Experience" },
  { value: "10+", label: "Projects Completed" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "20+", label: "Technologies" },
];

export const featuredCards = [
  {
    id: "study",
    icon: "book",
    title: "Study Materials",
    description:
      "Notes, cheat sheets, and curated resources for automation, Java, and web development.",
    cta: "Explore Now",
    href: "https://www.qacoder.in/home",
  },
  {
    id: "youtube",
    icon: "youtube",
    title: "YouTube Channel",
    description:
      "Practical tutorials on test automation, CI/CD, and building real-world projects.",
    cta: "Visit Channel",
    href: "https://www.youtube.com/watch?v=ZTdFStt6yjY&list=PLzLrj1DFimS77ouYaWt1KzxsV8ITSy31F",
    thumbnail: true,
  },
];

export const skillCategories = [
  {
    id: "automation",
    title: "Automation Testing",
    accent: "green",
    icon: "test",
    items: [
      "Selenium",
      "Playwright",
      "TestNG",
      "JUnit",
      "Cypress",
      "API Testing",
      "Postman",
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    accent: "blue",
    icon: "server",
    items: ["Java", "Spring Boot", "REST APIs", "MySQL", "MongoDB", "Microservices"],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    accent: "purple",
    icon: "layout",
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Tailwind CSS"],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    accent: "orange",
    icon: "tool",
    items: ["Git", "Jenkins", "Maven", "Gradle", "Docker", "Jira", "Azure DevOps"],
  },
];

export const about = {
  paragraphs: [
    "I am a QA Automation Engineer with a strong developer mindset. I enjoy turning ambiguous requirements into executable checks—whether that is a Playwright suite, a Spring Boot service, or a React dashboard.",
    "Over the years I have partnered with product and engineering teams to shorten feedback loops, stabilize releases, and keep regressions rare. I care about readable tests, meaningful reporting, and documentation that helps the next person.",
    "When I am not automating, I am learning something new—cloud fundamentals, performance basics, or sharpening system design intuition.",
  ],
};

export const sectionTeasers = {
  projects: {
    title: "Featured Projects",
    linkLabel: "View All Projects",
    href: "#projects",
  },
  experience: {
    title: "Experience Timeline",
    linkLabel: "View Full History",
    href: "#experience",
  },
};
