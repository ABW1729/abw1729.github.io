import {
  nitk,
  oracle,
  greentrust,
  ethglobal,
  polkadot,
  ethindia,
  placeholder,
  khoj,
  globalAi,
  metlife,
  maq,
  wiresharkTracer,
  xv6Scheduler,
  disasterResponse,
} from "../assets";

import {
  AiFillGithub,
  AiFillInstagram,
  AiFillLinkedin,
  AiFillMail,
  AiOutlineTwitter,
  AiFillHtml5,
} from "react-icons/ai";

import { VscAzure } from "react-icons/vsc";
import { BiLogoVisualStudio } from "react-icons/bi";

import {
  SiDjango,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiGraphql,
  SiPython,
  SiCplusplus,
  SiC,
  SiPostman,
  SiGit,
  SiMysql,
  SiOpenai,
  SiNextdotjs,
  SiTypescript,
  SiSpringboot,
  SiFastapi,
  SiSqlalchemy,
  SiLangchain,
  SiElasticsearch,
  SiDocker,
  SiJenkins,
  SiPrometheus,
  SiGrafana,
  SiLinux,
  SiPnpm,
  SiGnubash,
  SiJunit5,
  SiWireshark,
  SiQemu,
  SiSocketdotio,
  SiLeetcode,
} from "react-icons/si";

import { FaAws, FaDatabase, FaRobot } from "react-icons/fa";

import { DiCss3, DiJava } from "react-icons/di";

export const resumeLink = "https://drive.google.com/file/d/1z9-1UGTj4t0y8DMibtynS-DdDSG5WBQO/view?usp=sharing";
export const callToAction = "https://www.linkedin.com/in/aniketwani1/";
export const repoLink = "https://github.com/ABW1729";

export const navLinks = [
  {
    id: "skills",
    title: "Skills & Experience",
  },
  {
    id: "education",
    title: "Education",
  },
  {
    id: "achievements",
    title: "Achievements",
  },
  {
    id: "projects",
    title: "Projects",
  },

  {
    id: "contactMe",
    title: "Contact Me",
  },
];

// Add your past academic experiences here
export const educationList = [
  {
    id: "education-1",
    icon: nitk,
    title: "Visvesvaraya National Institute of Technology",
    degree: "B.Tech Computer Science and Engineering",
    duration: "Dec 2021 - May 2025",
    content1: "CGPA: 7.88",
    content2:
      "Relevant Courses: Data Structures and Algorithms, Computer Networks, Operating Systems, Databases, Automata Theory, System and Network Security",
  },
];

// Add your past achievements here for example - rankings in hackathons/events
export const achievements = [
  {
    id: "a-1",
    icon: metlife,
    event: "MetLife Hack4Job Hackathon",
    position: "Runner Up",
    content1: "Secured Runner Up position in MetLife Hack4Job Hackathon",
    content2: "",
    content3: "",
  },
  {
    id: "a-2",
    icon: globalAi,
    event: "InterNIT CyberSecurity Hackathon",
    position: "Finalist",
    content1: "Ranked Top 10 amongst 100+ teams",
    content2:
      "Developed a fraud detection model to target different types of UPI and Financial Frauds",
    content3: "",
  },
  {
    id: "a-3",
    icon: ethglobal,
    event: "Amazon Hackon '24 | A nationwide hackathon by Amazon",
    position: "Finalist",
    content1: "Amongst Top 60 teams selected for Finals",
    content2: "",
    content3: "",
  },
  {
    id: "a-4",
    icon: ethindia,
    event: "Hacksagon 25 | National Level Hackathon | IIITM Gwalior and IEEE",
    position: "Finalist",
    content1: "Top 50 Overall Finalists",
    content2: "Top 15 teams in Blockchain and Cryptography Track",
    content3: "",
  },
  {
    id: "a-5",
    icon: polkadot,
    event: "CloudSEK CyberSecurity Hackathon '24",
    position: "",
    content1: "Ranked Amongst Top 50 out of 500+ teams",
    content2: "",
    content3: "",
  },
];

// Add your software developments skills here for example - programming languages, frameworks etc.
export const skills = [
  {
    title: "Programming Languages",
    items: [
      {
        id: "pl-1",
        icon: SiPython,
        name: "Python",
      },
      {
        id: "pl-2",
        icon: DiJava,
        name: "Java",
      },
      {
        id: "pl-3",
        icon: SiTypescript,
        name: "TypeScript",
      },
      {
        id: "pl-4",
        icon: SiJavascript,
        name: "JavaScript",
      },
      {
        id: "pl-5",
        icon: FaDatabase,
        name: "SQL",
      },
      {
        id: "pl-6",
        icon: SiGnubash,
        name: "Bash",
      },
      {
        id: "pl-7",
        icon: SiCplusplus,
        name: "C++",
      },
      {
        id: "pl-8",
        icon: SiC,
        name: "C",
      },
      {
        id: "pl-9",
        icon: AiFillHtml5,
        name: "HTML",
      },
      {
        id: "pl-10",
        icon: DiCss3,
        name: "CSS",
      },
    ],
  },
  {
    title: "Frameworks/Libraries",
    items: [
      {
        id: "f-1",
        icon: SiSpringboot,
        name: "Spring Boot",
      },
      {
        id: "f-2",
        icon: SiReact,
        name: "ReactJS",
      },
      {
        id: "f-3",
        icon: SiNextdotjs,
        name: "Next.js",
      },
      {
        id: "f-4",
        icon: SiFastapi,
        name: "FastAPI",
      },
      {
        id: "f-5",
        icon: SiDjango,
        name: "Django",
      },
      {
        id: "f-6",
        icon: SiGraphql,
        name: "GraphQL",
      },
      {
        id: "f-7",
        icon: SiSqlalchemy,
        name: "SQLAlchemy",
      },
      {
        id: "f-8",
        icon: SiLangchain,
        name: "LangChain",
      },
      {
        id: "f-9",
        icon: FaRobot,
        name: "Agentic AI",
      },
      {
        id: "f-10",
        icon: SiJunit5,
        name: "JUnit",
      },
      {
        id: "f-11",
        icon: SiTailwindcss,
        name: "Tailwind CSS",
      },
    ],
  },
  {
    title: "Tools & Cloud",
    items: [
      {
        id: "t-1",
        icon: VscAzure,
        name: "Azure",
      },
      {
        id: "t-2",
        icon: FaAws,
        name: "AWS",
      },
      {
        id: "t-3",
        icon: SiDocker,
        name: "Docker",
      },
      {
        id: "t-4",
        icon: SiJenkins,
        name: "Jenkins",
      },
      {
        id: "t-5",
        icon: SiElasticsearch,
        name: "Elasticsearch",
      },
      {
        id: "t-6",
        icon: SiPrometheus,
        name: "Prometheus",
      },
      {
        id: "t-7",
        icon: SiGrafana,
        name: "Grafana",
      },
      {
        id: "t-8",
        icon: SiLinux,
        name: "Linux",
      },
      {
        id: "t-9",
        icon: SiPnpm,
        name: "pnpm",
      },
      {
        id: "t-10",
        icon: SiMysql,
        name: "MySQL",
      },
      {
        id: "t-11",
        icon: SiGit,
        name: "Git",
      },
      {
        id: "t-12",
        icon: AiFillGithub,
        name: "GitHub",
      },
      {
        id: "t-13",
        icon: SiPostman,
        name: "Postman",
      },
      {
        id: "t-14",
        icon: BiLogoVisualStudio,
        name: "VS Code",
      },
    ],
  },
];

// Add your current/past professional work experience here
export const experiences = [
  {
    organisation: "MetLife GCC",
    logo: metlife,
    link: "https://www.metlife.com/",
    positions: [
      {
        title: "Associate Software Engineer - Full Stack",
        duration: "Dec 2025 - Present",
        content: [
          {
            text: "Built full-stack features for an Actuarial Data Platform using Java, Spring Boot, GraphQL, React, and TypeScript.",
            link: "",
          },
          {
            text: "Added Elasticsearch + Azure Cosmos DB search, cutting average query latency by 50% and p99 by 60ms.",
            link: "",
          },
          {
            text: "Automated JUnit & Mockito test suites to sustain 80%+ coverage across critical microservices.",
            link: "",
          },
        ],
      },
    ],
  },
  {
    organisation: "MAQ Software",
    logo: maq,
    link: "https://maqsoftware.com/",
    positions: [
      {
        title: "Software Engineer 1",
        duration: "Jul 2025 - Dec 2025",
        content: [
          {
            text: "Built FastAPI & SQLAlchemy data pipelines for Microsoft Fabric Lakehouse, improving uptime with connection pooling and retries.",
            link: "",
          },
          {
            text: "Shipped LLM-powered NL-to-SQL workflows using LangChain & MCP tools to cut manual querying for analytics teams.",
            link: "",
          },
        ],
      },
    ],
  },
  {
    organisation: "Stratex Consulting Services",
    logo: oracle,
    link: "https://www.stratexcs.com/",
    positions: [
      {
        title: "Software Engineer Intern",
        duration: "Jun 2024 - Dec 2024",
        content: [
          {
            text: "Built and tuned 50+ Django REST APIs (25% faster response times) with AWS S3 multipart uploads.",
            link: "",
          },
          {
            text: "Automated Jenkins/Docker CI/CD and set up Prometheus & Grafana observability, lowering MTTR by 60%.",
            link: "",
          },
        ],
      },
    ],
  },
];

// Add information about all the projects to be listed out in your portfolio
export const projects = [
  {
    id: "project-1",
    title: "Wireshark Network Packet Tracer",
    github: "https://github.com/ABW1729/network_capture_app",
    link: "",
    image: wiresharkTracer,
    content:
      "Real-time packet analyzer built with Python, Scapy, FastAPI, NextJS, and WebSockets. Decodes TCP/UDP/HTTP/DNS/ARP traffic asynchronously and streams live dashboards at sub-second latency",
    stack: [
      {
        id: "icon-1",
        icon: SiPython,
        name: "Python",
      },
      {
        id: "icon-2",
        icon: SiWireshark,
        name: "Scapy / PyShark",
      },
      {
        id: "icon-3",
        icon: SiFastapi,
        name: "FastAPI",
      },
      {
        id: "icon-4",
        icon: SiNextdotjs,
        name: "Next.js",
      },
      {
        id: "icon-5",
        icon: SiSocketdotio,
        name: "WebSockets",
      },
    ],
  },
  {
    id: "project-2",
    title: "xv6 Lottery Scheduling Implementation",
    github: "https://github.com/ABW1729/xv6_lottery_scheduling",
    link: "",
    image: xv6Scheduler,
    content:
      "Replaced xv6's round-robin policy with a RISC-V Lottery Ticket Scheduler in C and QEMU. Added custom syscalls, trap handling, and configurable ticket policies to evaluate fairness and CPU utilization",
    stack: [
      {
        id: "icon-1",
        icon: SiC,
        name: "C",
      },
      {
        id: "icon-2",
        icon: SiLinux,
        name: "xv6 / OS Kernel",
      },
      {
        id: "icon-3",
        icon: SiQemu,
        name: "QEMU / RISC-V",
      },
    ],
  },
  {
    id: "project-3",
    title: "Event Management Application",
    github: "https://github.com/ABW1729/Axis",
    link: "",
    image: khoj,
    content:
      "Designed Backend of AXIS-24(Technical Fest of VNIT Nagpur) website using REST APIs, NextJS as primary stack. Used Server Side Rendering for better User Experience along with MongoDB for persisting unstructured data. Added Authentication using Next Auth and used Google OAuth 2 for SSO. Integrated with Frontend for seamless Event Registration and provided a dedicated Admin Console for efficient Management",
    stack: [
      {
        id: "icon-1",
        icon: SiNextdotjs,
        name: "NextJS",
      },
      {
        id: "icon-2",
        icon: SiTypescript,
        name: "Typescript",
      },
      {
        id: "icon-3",
        icon: SiReact,
        name: "React.js",
      },
      {
        id: "icon-4",
        icon: SiTailwindcss,
        name: "TailwindCSS",
      },
      {
        id: "icon-5",
        icon: SiJavascript,
        name: "Javascript",
      },
      {
        id: "icon-6",
        icon: SiPostman,
        name: "Postman",
      },
    ],
  },
  {
    id: "project-4",
    title: "Trading Simulation using ML",
    github: "https://github.com/ABW1729/Trading-Simulation-using-Sentiment-Analysis",
    link: "",
    image: greentrust,
    content:
      "Scraped news data from popular Indian News websites including Economic Times, MoneyControl, and Livemint. Used FinBERT and general purpose large language models including OpenAI, Gemini, and GPT-4 for sentiment analysis. Used Reinforcement Learning to simulate trading over different risk return profiles. Analysed returns using financial metrics like Sharpe Ratio, Calmar Ratio and Max Drawdown",
    stack: [
      {
        id: "icon-1",
        icon: SiPython,
        name: "Python",
      },
      {
        id: "icon-2",
        icon: SiOpenai,
        name: "OpenAI",
      },
      {
        id: "icon-3",
        icon: SiGit,
        name: "Github",
      },
    ],
  },
  {
    id: "project-5",
    title: "Disaster Response and Coordination",
    github: "https://github.com/ABW1729/Disaster-Management-System",
    link: "https://disaster-management-system-black.vercel.app/",
    image: disasterResponse,
    content:
      "This platform utilizes a robust client-server architecture to provide real-time disaster monitoring and resource coordination. Integrated with external services like Google Gemini for AI-driven image and location analysis, the Twitter API for live social media feeds, and scrapes FEMA for official alerts. Delivers live updates via WebSockets for immediate situational awareness and efficient response efforts",
    stack: [
      {
        id: "icon-2",
        icon: SiTypescript,
        name: "Typescript",
      },
      {
        id: "icon-3",
        icon: SiReact,
        name: "React.js",
      },
      {
        id: "icon-5",
        icon: SiJavascript,
        name: "Javascript",
      },
      {
        id: "icon-6",
        icon: SiPostman,
        name: "Postman",
      },
    ],
  },
];

// Add links to blogs here
export const blogPosts = [
  {
    id: "post-1",
    title: "Blog Post 01 - Title",
    link: "#",
    date: new Date().toLocaleDateString(), // Can be edited to any string format
    image: "https://via.placeholder.com/600/92c952",
    tags: [
      {
        id: "tag-1",
        name: "tag 01",
      },
      {
        id: "tag-2",
        name: "tag 03",
      },
      {
        id: "tag-3",
        name: "tag 03",
      },
    ],
  },
];

// Highlight your GitHub stats like - Organisation, Issues Opened, Pull Requests etc.
export const stats = [
  {
    id: "stats-1",
    title: "Organisations",
    value: "2+",
  },
  {
    id: "stats-2",
    title: "Issues Opened",
    value: "6+",
  },
  {
    id: "stats-3",
    title: "Pull Requests",
    value: "6+",
  },
];

// List out the extra curricular activities you have indulged in like - student clubs, joining research groups etc.
export const extraCurricular = [
  {
    id: 1,
    organisation: "",
    title: "",
    duration: "",
    content: [
      {
        text: "",
        link: "",
      },
      {
        text: "",
        link: "",
      },
    ],
    logo: placeholder,
  },
];

// Links to your social media profiles
export const socialMedia = [
  {
    id: "social-media-1",
    icon: AiFillLinkedin,
    link: "https://www.linkedin.com/in/aniketwani1/",
  },
  {
    id: "social-media-2",
    icon: AiFillGithub,
    link: "https://www.github.com/ABW1729/",
  },
  {
    id: "social-media-3",
    icon: SiLeetcode,
    link: "https://leetcode.com/aniketwani1729",
  },
  {
    id: "social-media-4",
    icon: AiFillMail,
    link: "mailto:aniketwani1729@gmail.com",
  },
  {
    id: "social-media-5",
    icon: AiOutlineTwitter,
    link: "https://www.twitter.com/ABW1729/",
  },
  {
    id: "social-media-6",
    icon: AiFillInstagram,
    link: "https://www.instagram.com/abw1729/",
  },
];

// Your professional summary
export const aboutMe = {
  name: "Aniket Wani",
  githubUsername: "",
  tagLine:
    "NIT Nagpur CSE'25 | Associate Software Engineer - Full Stack at MetLife GCC | System Design",
  intro: "Problem Solver | Developer | Learner",
};

// LeetCode profile stats summary
export const leetcodeStats = {
  username: "aniketwani1729",
  url: "https://leetcode.com/aniketwani1729",
  badge: "Knight",
  rating: 1862,
  topPercentage: "6.11%",
  contests: 12,
  solved: 299,
  easy: 120,
  medium: 156,
  hard: 23,
};

// GitHub profile stats summary
export const githubStats = {
  username: "ABW1729",
  url: "https://github.com/ABW1729",
  repos: 39,
  contributions: 47,
  topStack: "Py · JS · TS",
};

// The maximum number of PRs to be displayed in the Open Source Contributions section.
export const itemsToFetch = 20;

// Add names of GitHub repos you'd like to display open source contributions from in the 'org/repo' format.
export const includedRepos = [
  "publiclab/plots2",
  "zulip/zulip",
  "paritytech/polkadot-sdk",
];
