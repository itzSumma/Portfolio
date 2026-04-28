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
  name: "Your Name",
  designation: "Frontend Developer",
  bio: "I am a passionate Frontend Developer with a deep interest in crafting pixel-perfect, accessible, and user-centric web experiences. My journey started with a curiosity for how things work on the internet, which quickly turned into a professional pursuit of modern web technologies.",
  journey: "My programming journey began during my college years when I first discovered HTML and CSS. I was fascinated by the ability to create something visual out of code. Since then, I've dived deep into the JavaScript ecosystem, mastering React and Next.js to build complex, high-performance applications.",
  hobbies: "Outside of coding, I am an avid sports enthusiast, particularly fond of cricket and football. I also enjoy landscape painting, which helps me maintain a creative balance and a keen eye for detail in my UI designs.",
  contact: {
    email: "your.email@example.com",
    phone: "+880 1234 567890",
    whatsapp: "+880 1234 567890",
    social: {
      github: "https://github.com/yourusername",
      linkedin: "https://linkedin.com/in/yourusername",
      twitter: "https://twitter.com/yourusername",
      facebook: "https://facebook.com/yourusername",
    },
  },
  skills: [
    { name: "React / Next.js", level: 90, category: "Frontend" },
    { name: "TypeScript", level: 85, category: "Frontend" },
    { name: "Tailwind CSS", level: 95, category: "Frontend" },
    { name: "JavaScript (ES6+)", level: 90, category: "Frontend" },
    { name: "Node.js / Express", level: 75, category: "Backend" },
    { name: "MongoDB / PostgreSQL", level: 70, category: "Backend" },
    { name: "Git / GitHub", level: 85, category: "Tools" },
    { name: "Docker", level: 60, category: "Tools" },
    { name: "Figma", level: 80, category: "Tools" },
  ] as Skill[],
  experience: [
    {
      company: "Tech Solutions Inc.",
      role: "Frontend Developer",
      period: "2023 - Present",
      description: "Leading the frontend development of a high-traffic e-commerce platform using Next.js and Tailwind CSS. Focused on optimizing performance and improving core web vitals.",
    },
    {
      company: "Creative Web Agency",
      role: "Junior Developer",
      period: "2021 - 2023",
      description: "Collaborated with designers to translate Figma mockups into responsive React components. Gained significant experience in state management and API integration.",
    },
  ] as Experience[],
  education: [
    {
      institution: "State University of Technology",
      degree: "B.Sc. in Computer Science & Engineering",
      period: "2017 - 2021",
      details: "Graduated with Honors. Focused on Software Engineering, Data Structures, and Web Technologies. Completed a thesis on progressive web applications.",
    },
    {
      institution: "City Central College",
      degree: "Higher Secondary Certificate (HSC)",
      period: "2015 - 2017",
      details: "Science Group. Excelled in Mathematics and Computer Science basics.",
    },
  ] as Education[],
  projects: [
    {
      id: "project-1",
      name: "E-Commerce Titan",
      shortDescription: "A full-featured e-commerce platform with real-time inventory.",
      description: "E-Commerce Titan is a comprehensive shopping solution designed for high scalability. It features a custom-built shopping cart, secure payment gateway integration, and a real-time admin dashboard for order tracking.",
      image: "/projects/ecommerce.jpg",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Redux Toolkit", "Stripe API"],
      liveLink: "https://ecommerce-titan.example.com",
      githubLink: "https://github.com/yourusername/ecommerce-titan",
      challenges: "One of the primary challenges was implementing a seamless real-time inventory update system without compromising page load speeds. I solved this by utilizing Next.js Server Actions and optimistic UI updates.",
      futurePlans: "In the future, I plan to integrate an AI-powered recommendation engine to personalize the user shopping experience based on browsing history.",
    },
    {
      id: "project-2",
      name: "TaskFlow Manager",
      shortDescription: "A collaborative task management tool for remote teams.",
      description: "TaskFlow is a productivity-focused application that allows teams to organize tasks into boards, set deadlines, and communicate in real-time. It uses WebSockets for instant updates across all clients.",
      image: "/projects/taskflow.jpg",
      techStack: ["React", "Node.js", "Socket.io", "MongoDB", "Express"],
      liveLink: "https://taskflow.example.com",
      githubLink: "https://github.com/yourusername/taskflow",
      challenges: "Managing concurrent edits on the same task board was a significant hurdle. I implemented a robust locking mechanism and conflict resolution strategy using Socket.io and shared state.",
      futurePlans: "I intend to add a 'Focus Mode' with integrated Pomodoro timers and music playlists to help users maintain peak productivity.",
    },
    {
      id: "project-3",
      name: "Weather Pulse",
      shortDescription: "A sleek weather dashboard with 7-day forecasts and air quality data.",
      description: "Weather Pulse provides accurate, localized weather information using high-precision APIs. It features beautiful dynamic backgrounds that change based on current weather conditions and time of day.",
      image: "/projects/weather.jpg",
      techStack: ["React", "OpenWeatherMap API", "Framer Motion", "Tailwind CSS"],
      liveLink: "https://weather-pulse.example.com",
      githubLink: "https://github.com/yourusername/weather-pulse",
      challenges: "Designing an intuitive UI that presents a lot of data (humidity, UV index, wind speed, etc.) without overwhelming the user was the main design challenge. I used a modular grid layout with expandable cards.",
      futurePlans: "I plan to add severe weather alerts via push notifications and an interactive globe view for global weather patterns.",
    },
  ] as Project[],
};
