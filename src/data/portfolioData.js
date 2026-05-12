import avatarImg from '../assets/IMG_5574.jpg';

// Portfolio Data - Easy to customize
export const personalInfo = {
  name: "Naif Basha R",
  title: "MERN Stack Developer",
  tagline: "Building full-stack web and mobile applications",
  bio: "MERN stack developer with hands-on experience building full-stack web and mobile applications. Skilled in REST API design, JWT authentication, and React/React Native UI development with a track record of shipping production-ready features. Currently pursuing MCA (85.75%) at MEASI Institute, combining strong academics with real-world project delivery.",
  email: "naifbasha2003@gmail.com",
  phone: "+91-95000-04821",
  location: "Chennai, Tamil Nadu - 600033",
  avatar: avatarImg,
  resume: "/resume.pdf",
  social: {
    github: "https://github.com/NaifBasha29",
    linkedin: "https://www.linkedin.com/in/naif-basha-r-a77810183/",
    instagram: "https://www.instagram.com/___B_ASH_A___/",
    email: "mailto:naifbasha2003@gmail.com",
  },
};

export const skills = [
  // Languages
  { name: "JavaScript (ES6+)", level: 90, category: "Languages", icon: "javascript" },
  { name: "Python", level: 75, category: "Languages", icon: "python" },

  // Frontend
  { name: "React.js", level: 90, category: "Frontend", icon: "react" },
  { name: "React Native", level: 80, category: "Frontend", icon: "react" },
  { name: "HTML5", level: 95, category: "Frontend", icon: "html5" },
  { name: "CSS3", level: 90, category: "Frontend", icon: "css3" },
  { name: "Tailwind CSS", level: 85, category: "Frontend", icon: "tailwind" },

  // Backend
  { name: "Node.js", level: 85, category: "Backend", icon: "nodejs" },
  { name: "Express.js", level: 85, category: "Backend", icon: "express" },
  { name: "REST API Design", level: 85, category: "Backend", icon: "express" },
  { name: "JWT Authentication", level: 80, category: "Backend", icon: "nodejs" },

  // Database
  { name: "MongoDB", level: 80, category: "Database", icon: "mongodb" },
  { name: "MongoDB Atlas", level: 75, category: "Database", icon: "mongodb" },

  // Tools & Platforms
  { name: "Git", level: 90, category: "Tools", icon: "git" },
  { name: "GitHub", level: 88, category: "Tools", icon: "git" },
  { name: "Postman", level: 85, category: "Tools", icon: "postman" },
  { name: "Linux", level: 75, category: "Tools", icon: "linux" },
];

export const projects = [
  {
    id: 1,
    title: "RxHub – Pharmacy Management System",
    description:
      "A multi-role pharmacy platform supporting pharmacist, admin, and customer workflows with role-based access control. Features automated inventory monitoring with low-stock and expiry alerts, plus a companion React Native mobile app for prescription uploads and real-time order tracking.",
    image:
      "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=600&h=400&fit=crop",
    technologies: ["React", "Node.js", "Express", "MongoDB", "React Native"],
    liveUrl: "",
    githubUrl: "https://github.com/NaifBasha29",
    featured: true,
    period: "Jan 2026 – Apr 2026",
    codeSnippet: `// Role-Based Access Control Middleware
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: 'Access denied'
      });
    }
    next();
  };
};

// Usage: authorize('admin', 'pharmacist')`,
  },
  {
    id: 2,
    title: "Bcrypt Generator Web App",
    description:
      "A browser-based BCrypt hashing tool supporting configurable salt rounds, validated across 50+ input cases for correctness. Includes password verification and a brute-force recovery module using a 1,000+ entry wordlist for authentication testing and security education.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop",
    technologies: ["HTML", "JavaScript"],
    liveUrl: "",
    githubUrl: "https://github.com/NaifBasha29",
    featured: true,
    period: "Dec 2025",
    codeSnippet: `// BCrypt Hash Generator
const generateHash = async (password, rounds) => {
  const salt = await bcrypt.genSalt(rounds);
  const hash = await bcrypt.hash(password, salt);
  
  return { hash, salt, rounds };
};

// Verify password against hash
const verifyPassword = async (password, hash) => {
  return await bcrypt.compare(password, hash);
};`,
  },
];

export const experiences = [
  {
    id: 1,
    role: "Software Consultant Intern",
    company: "SMAART Healthcare",
    location: "Chennai, India",
    period: "Sep 2025 – Apr 2026",
    description:
      "Led healthcare software projects across clinical modules, collaborating with cross-functional engineering teams to ship production features and resolve integration issues.",
    achievements: [
      "Led 3+ healthcare software projects across clinical modules, improving feature usability and cutting bug report frequency by 25% through structured testing cycles",
      "Collaborated with a cross-functional team of 5+ engineers to ship new application features, reducing manual clinical workflow steps by an estimated 30%",
      "Diagnosed and resolved integration issues across 4+ modules, improving system reliability and eliminating recurring manual workarounds",
    ],
  },
  {
    id: 2,
    role: "MERN Stack Development Trainee",
    company: "Futuro Focus",
    location: "Chennai, India",
    period: "Jul 2025 – Aug 2025",
    description:
      "Built a full-stack MERN application with CRUD operations, JWT-secured REST endpoints, and role-based access control.",
    achievements: [
      "Built a full-stack MERN application managing 50+ inventory records with CRUD operations, JWT-secured REST endpoints, and a responsive React frontend",
      "Implemented role-based access control for 3 user roles (admin, pharmacist, customer) and added form validation, cutting invalid data submissions by 40%",
    ],
  },
  {
    id: 3,
    role: "Web Development Intern",
    company: "Object Automation System Solutions (P) Ltd",
    location: "Chennai, India",
    period: "Jul 2022 – Aug 2022",
    description:
      "Developed responsive web pages using HTML, CSS, JavaScript, and WordPress, optimising across multiple browsers and mobile devices.",
    achievements: [
      "Developed and delivered 5+ responsive web pages using HTML, CSS, JavaScript, and WordPress, meeting all client deadlines within a 2-month internship",
      "Optimised pages across 3 major browsers (Chrome, Firefox, Safari) and mobile devices, improving load performance by eliminating render-blocking elements",
    ],
  },
];

export const education = [
  {
    id: 1,
    degree: "Master of Computer Applications (MCA)",
    college: "MEASI Institute of Information Technology",
    period: "2024 – 2026",
    description:
      "85.75% (till Sem 3) — Chennai, India",
  },
  {
    id: 2,
    degree: "Bachelor of Computer Applications (BCA)",
    college: "Patrician College of Arts and Science",
    period: "2021 – 2024",
    description:
      "75% — Chennai, India",
  },
  {
    id: 3,
    degree: "Higher Secondary Certificate (HSC)",
    college: "Justice Basheer Ahmed Sayeed Memorial Matric. Hr Sec School",
    period: "2020 – 2021",
    description:
      "75.9% — Chennai, India",
  },
];

export const certifications = [
  { name: "Software Consultant Internship", issuer: "SMAART Healthcare", year: "2025" },
  { name: "MERN Stack Development Training", issuer: "Futuro Focus", year: "2025" },
  { name: "WordPress Web Development Internship", issuer: "Object Automation Network Solutions", year: "2022" },
  { name: "IoT Internship", issuer: "Pantech Solutions", year: "" },
  { name: "Python Ethical Hacking Workshop", issuer: "VELGROW Academy", year: "" },
];

export const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];
