export const profile = {
  name: "Kishore N",
  role: "QA Automation Engineer",
  location: "Sholinghur, Tamil Nadu",
  relocate: "Open to relocate",
  notice: "45 days notice period",
  email: "kishoren15404@gmail.com",
  phone: "9345926753",
  linkedin: "https://www.linkedin.com/in/kishore-n-qa",
  github: "https://github.com/KISHORE15404",
  resume: "/Kishore_N_QA_Resume.pdf",
  photo: "/photo.jpg",
  summary:
    "QA Automation Engineer with 1+ year of experience designing and executing manual and automated test suites for enterprise SaaS platforms and developer tools, including AI-driven VS Code extensions. I build scalable automation frameworks with Playwright, TypeScript and the Page Object Model, covering API, UI, accessibility and performance testing, and ship them through CI/CD with GitHub Actions and Allure reporting.",
  taglines: [
    "Playwright + TypeScript",
    "CI/CD with GitHub Actions",
    "API & Performance Testing",
    "Accessibility Testing",
  ],
};

export const stats = [
  { value: 370, suffix: "+", label: "Automated E2E & functional tests" },
  { value: 300, suffix: "+", label: "Test cases designed" },
  { value: 700, suffix: "+", label: "Defects tracked in JIRA" },
  { value: 92, suffix: "+", label: "Tests in nightly CI suite" },
];

export const skillGroups = [
  {
    title: "Automation & Frameworks",
    items: ["Playwright (UI/API)", "Page Object Model", "Data-Driven Testing", "Allure Reports"],
  },
  { title: "Programming Languages", items: ["TypeScript", "Python"] },
  {
    title: "API Testing",
    items: ["REST API Testing", "API Automation", "Postman", "Collection Runner", "Environment Variables"],
  },
  { title: "Performance Testing", items: ["k6", "Load Testing", "Performance Testing"] },
  {
    title: "Testing Methodologies",
    items: [
      "Manual Testing",
      "Test Case Design",
      "STLC",
      "Regression",
      "Functional",
      "End-to-End",
      "Sanity",
      "Smoke",
      "Cross-Browser",
      "Accessibility",
      "Defect Lifecycle",
      "VS Code Extension Testing",
    ],
  },
  { title: "CI/CD & Version Control", items: ["GitHub Actions", "Git", "GitHub"] },
  { title: "Databases & Defect Tracking", items: ["SQL (MySQL)", "JIRA"] },
  { title: "IDE & Tools", items: ["VS Code", "AI-Assisted SDLC Tools"] },
];

export const experience = {
  company: "DigitalT3",
  role: "QA Engineer (Manual & Automation)",
  mode: "Remote",
  period: "Aug 2025 – Present",
  points: [
    {
      title: "Automation Framework & Execution",
      text: "Developed and maintained a scalable Playwright + TypeScript automation suite using the Page Object Model, automating 370+ E2E and functional test cases.",
    },
    {
      title: "Reporting & CI/CD Pipeline",
      text: "Integrated automated suites into GitHub Actions to run on every commit, with Allure Reports giving detailed execution visibility, failure trends and stack traces.",
    },
    {
      title: "Developer Tools & Extension Testing",
      text: "Manual and automated testing of enterprise SaaS platforms and AI-driven VS Code extensions, validating editor integration, session context and UI behaviours.",
    },
    {
      title: "Defect Management & QA Coordination",
      text: "Designed and maintained 300+ test cases and tracked 700+ defects in JIRA through triage, verification and regression cycles; primary QA point of contact in daily client sync-ups.",
    },
  ],
};

export const project = {
  name: "ShopEase QA Framework",
  repo: "https://github.com/KISHORE15404/shopease-qa-framework",
  report: "https://kishore15404.github.io/shopease-qa-framework/",
  stack: ["Playwright", "TypeScript", "GitHub Actions", "Allure Reports", "GitHub Pages", "FastAPI"],
  description:
    "An end-to-end test automation framework in Playwright/TypeScript covering API, UI (Chromium/Firefox/WebKit), accessibility and performance testing for a FastAPI-based AI support assistant.",
  highlights: [
    "Two-tier CI/CD in GitHub Actions: a fast PR-smoke suite and a nightly full suite (92+ tests) sharded across parallel jobs with isolated environments for rate-limiting and fault-injection scenarios.",
    "Diagnosed and fixed a CI configuration defect that silently disabled bug-injection testing; verified the fix through live GitHub Actions runs.",
    "Automated Allure report generation and publishing to GitHub Pages for continuous, public test visibility.",
    "Authored 13 formal bug reports from exploratory and automated testing, including root-cause analysis of environment and dependency issues.",
  ],
  pipeline: [
    { label: "Commit", sub: "push / PR" },
    { label: "PR Smoke", sub: "fast feedback" },
    { label: "Nightly Suite", sub: "92+ tests, sharded" },
    { label: "Allure Report", sub: "GitHub Pages" },
  ],
};

export const education = {
  degree: "B.Tech – Artificial Intelligence & Data Science",
  school: "Annai Mira College of Engineering and Technology, Vellore",
  period: "Oct 2021 – Jun 2025",
  grade: "CGPA 8.3",
};

export const certifications = [
  {
    title: "Playwright 101 Certification",
    issuer: "TestMu AI (formerly LambdaTest)",
    date: "",
    url: "https://www.testmuai.com/certified/P101-SDBZQJ/",
  },
  {
    title: "Postman Essential Training",
    issuer: "LinkedIn Learning",
    date: "Aug 2026",
    url: "https://www.linkedin.com/learning/certificates/80eb7a25551526e080c55514256ee3fe7828be3adb10a13bf81a56603f4dd352?trk=share_certificate",
  },
  {
    title: "Databases and SQL for Data Science",
    issuer: "IBM / Coursera",
    date: "Oct 2024",
    url: "https://www.coursera.org/account/accomplishments/verify/G36BOLES5AU5?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course",
  },
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "credentials", label: "Education" },
  { id: "contact", label: "Contact" },
];
