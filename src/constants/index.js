import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  html,
  css,
  git,
  carrent,
  jobit,
  tripguide,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "education",
    title: "Education",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "certifications",
    title: "Certifications",
  },
  {
    id: "skills",
    title: "Skills",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "C/C++ Programmer",
    icon: mobile,
  },
  {
    title: "Application Developer",
    icon: backend,
  },
  {
    title: "Problem Solver",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML",
    icon: html,
  },
  {
    name: "CSS",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "Git",
    icon: git,
  },
];

const education = [
  {
    title: "BTech in Computer Science Engineering",
    institution: "Bansal Institute of Science & Technology, Bhopal",
    status: "Pursuing Bachelor's degree in Computer Science Engineering.",
    date: "Pursuing",
    iconBg: "#383E56",
    points: [
      "Currently pursuing Bachelor's degree in Computer Science Engineering.",
      "Focusing on core programming, web development, data structures, and computer science fundamentals.",
    ],
  },
  {
    title: "Higher Secondary (12th Grade)",
    institution: "Govt. CM Rise School, Chhatarpur (MP)",
    status: "Completed",
    date: "75.6%",
    iconBg: "#E6DEDD",
    points: [
      "Completed Higher Secondary Education from Govt. CM Rise School, Chhatarpur (MP).",
      "Achieved 75.6% overall percentage.",
    ],
  },
  {
    title: "High School (10th Grade)",
    institution: "Govt. CM Rise School, Chhatarpur (MP)",
    status: "Completed",
    date: "78.6%",
    iconBg: "#383E56",
    points: [
      "Completed High School Education from Govt. CM Rise School, Chhatarpur (MP).",
      "Achieved 78.6% overall percentage.",
    ],
  },
];

const projects = [
  {
    name: "Tic Tac Toe Game",
    category: "Game Development",
    description:
      "Developed a two-player game using programming logic, loops, and conditional statements.",
    tags: [
      {
        name: "programming-logic",
        color: "blue-text-gradient",
      },
      {
        name: "game-dev",
        color: "green-text-gradient",
      },
      {
        name: "conditionals",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "",
  },
  {
    name: "Simple Calculator",
    category: "Application Development",
    description:
      "Created a calculator to perform basic arithmetic operations using programming fundamentals and UI logic.",
    tags: [
      {
        name: "app-development",
        color: "blue-text-gradient",
      },
      {
        name: "ui-logic",
        color: "green-text-gradient",
      },
      {
        name: "arithmetic-ops",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "",
  },
  {
    name: "Room Management Web Page",
    category: "Web Development",
    description:
      "Built a web-based room management system using HTML, CSS, and JavaScript to manage users and room details.",
    tags: [
      {
        name: "html",
        color: "blue-text-gradient",
      },
      {
        name: "css",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "",
  },
];

const certifications = [
  {
    title: "C Programming Certification",
    organization: "Certification",
    date: "",
    description: "Certification in C programming language.",
  },
  {
    title: "Cyber Security Overview",
    organization: "Infosys Springboard",
    date: "January 2026",
    description: "Completed an overview course on Cyber Security.",
  },
  {
    title: "Python Coder",
    organization: "Kaggle",
    date: "November 2025",
    description: "Certification in Python programming from Kaggle.",
  },
  {
    title: "Group Communication Certification",
    organization: "Certification",
    date: "",
    description: "Certification in group communication skills.",
  },
  {
    title: "5-Day AI Agents Intensive Course",
    organization: "Google",
    date: "2025",
    description: "Completed an intensive course on AI agents offered by Google.",
  },
];

const skillsData = [
  {
    category: "Programming Languages",
    skills: ["C", "C++", "Python"],
  },
  {
    category: "Web Development",
    skills: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js"],
  },
  {
    category: "Frameworks & Libraries",
    skills: ["React.js", "Tailwind CSS"],
  },
  {
    category: "Databases",
    skills: ["SQL", "MongoDB"],
  },
  {
    category: "Core Concepts",
    skills: ["DSA", "Operating System", "DBMS", "OOP"],
  },
  {
    category: "Developer Tools",
    skills: ["Git", "GitHub", "Postman"],
  },
  {
    category: "Interpersonal Skills",
    skills: ["Communication", "Teamwork", "Leadership", "Time Management"],
  },
];

const contactInfo = {
  name: "Shivam Ahirwar",
  email: "ahirwarshivam150@gmail.com",
  phone: "9001963280",
  linkedin: "linkedin.com/in/shivam-ahirawar",
  linkedinUrl: "https://linkedin.com/in/shivam-ahirawar",
};

export {
  services,
  technologies,
  education,
  projects,
  certifications,
  skillsData,
  contactInfo,
};
