export interface Project {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  image: string;
  techStack: string[];
  liveLink: string;
  githubLink: string;
  challenges: string;
  futurePlans: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: "Frontend" | "Backend" | "Tools";
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  details: string;
}

export const portfolioData = {
  name: "Sharmin Sultana Summa",
  designation: "Frontend Developer",
  bio: "I am a passionate Frontend Developer student with a deep interest in crafting pixel-perfect, accessible, and user-centric web interfaces. I focus on learning modern web technologies and building real-world projects that solve problems.",
  journey: "My programming journey began with a curiosity for how things work on the internet. I've since dived deep into the React ecosystem, mastering Tailwind CSS and JavaScript to build clean and functional applications.",
  hobbies: "Outside of coding, I enjoy exploring new UI trends and contributing to open-source projects. I maintain a creative balance by staying active in the developer community.",
  contact: {
    email: "itzsumma11@gmail.com",
    phone: "+880 1874 760967",
    whatsapp: "https://wa.me/8801874760967",
    social: {
      github: "https://github.com/itzSumma",
      linkedin: "https://www.linkedin.com/in/sultana-summa/",
      twitter: "https://twitter.com/itzSumma",
      facebook: "https://facebook.com/itzSumma",
    },
  },
  skills: [
    { name: "HTML", level: 95, category: "Frontend" },
    { name: "CSS", level: 90, category: "Frontend" },
    { name: "JavaScript", level: 85, category: "Frontend" },
    { name: "React", level: 90, category: "Frontend" },
    { name: "Tailwind CSS", level: 95, category: "Frontend" },
    { name: "Git", level: 85, category: "Tools" },
    { name: "GitHub", level: 90, category: "Tools" },
  ] as Skill[],
  experience: [
    {
      company: "Learning & Projects",
      role: "Frontend Developer Student",
      period: "2023 - Present",
      description: "Building responsive web applications using React and Tailwind CSS. Focused on clean code and modern UI/UX principles.",
    },
  ] as Experience[],
  education: [
    {
      institution: "Professional Development",
      degree: "Frontend Web Development",
      period: "2023 - 2024",
      details: "Self-driven learning focused on React, Next.js, and modern CSS frameworks.",
    },
  ] as Education[],
  projects: [
    {
      id: "keen-keeper",
      name: "Keen Keeper",
      shortDescription: "Task/record management system for organizing daily work.",
      description: "Keen Keeper is a comprehensive task and record management system designed to help users organize their daily workflow efficiently. It features a clean interface and intuitive controls for managing tasks.",
      image: "/projects/keen-keeper.jpg",
      techStack: ["React", "Tailwind CSS"],
      liveLink: "https://keen-keeper.example.com",
      githubLink: "https://github.com/itzSumma/Keen-Keeper",
      challenges: "Implementing a smooth drag-and-drop interface for task organization while maintaining state consistency.",
      futurePlans: "Adding cloud synchronization and team collaboration features.",
    },
    {
      id: "digitools",
      name: "DigiTools",
      shortDescription: "A collection of useful digital tools web application.",
      description: "DigiTools is a versatile web application that provides a collection of essential digital tools in one place. From unit converters to formatting utilities, it's designed to be a developer's Swiss Army knife.",
      image: "/projects/digitools.jpg",
      techStack: ["React", "JavaScript"],
      liveLink: "https://digitools.example.com",
      githubLink: "https://github.com/itzSumma/DigiTools",
      challenges: "Ensuring high performance and quick load times for a wide variety of independent utility modules.",
      futurePlans: "Expanding the toolset with more advanced developer utilities like regex testers and code minifiers.",
    },
    {
      id: "qurbani-hat",
      name: "Qurbani Hat",
      shortDescription: "E-commerce style platform for Qurbani related services/products.",
      description: "Qurbani Hat is a specialized e-commerce platform dedicated to Qurbani services and products. It provides a seamless shopping experience for users looking for religious services and related livestock.",
      image: "/projects/qurbani-hat.jpg",
      techStack: ["React", "Next.js"],
      liveLink: "https://qurbani-hat.example.com",
      githubLink: "https://github.com/itzSumma/Qurbani-Hat",
      challenges: "Managing complex product categories and providing a smooth checkout flow for specialized services.",
      futurePlans: "Integrating real-time tracking for animal delivery and expanding to more service regions.",
    },
  ] as Project[],
};
