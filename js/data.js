/**
 * Portfolio data — aligned with resume
 */
const portfolioData = {
  name: "Sharanya N",
  role: "Computer Science Engineer & UI/UX Designer",
  aboutShort:
    "Computer Science Engineering student specializing in IoT, Cybersecurity, and UI/UX design, building intelligent digital solutions.",
  aboutLong:
    "Passionate Computer Science professional driven by web development, UI/UX design, and cybersecurity fundamentals. Eager to leverage technical expertise in creating secure, high-performance, and user-centric applications. During my internship at Edufyi Tech Solutions, I gained hands-on experience in UI/UX design, prototyping, and responsive user experiences.",
  profileImage: "assets/images/profile.jpeg.jpg.jpeg",
  resume: "assets/resume/resume_3.pdf",
  phone: "+91-6362813866",
  phoneTel: "+916362813866",
  email: "sharureddy13@gmail.com",
  github: "https://github.com/Sharanya03-stack",
  linkedin: "https://www.linkedin.com/in/sharanya-n-203b7932a",
  location: "Bangalore, India",

  education: {
    institution: "Sri Sairam College of Engineering, Bangalore",
    degree: "Bachelor of Engineering (B.E.) in Computer Science Engineering",
    specialization: "Specialization: CSE (IoT, Cybersecurity including Blockchain)",
    period: "2024 – 2028",
  },

  experience: {
    role: "UI/UX Design Intern",
    company: "Edufyi Tech Solutions",
    period: "Aug 2025 – Oct 2025",
    description:
      "Designed user-friendly interfaces for web and mobile applications. Created wireframes and interactive prototypes using Figma. Improved application usability through user-centered design principles.",
    tags: ["Figma", "UI Design", "UX Research", "Responsive Design", "Prototyping"],
  },

  softSkills: [
    "Problem Solving",
    "Leadership",
    "Communication",
    "Team Work",
    "Time Management",
    "Creativity",
  ],

  skills: [
    {
      category: "Programming & Core",
      icon: "fa-solid fa-code",
      items: ["C", "Python", "C++", "Data Structures", "OOP", "Problem solving"],
    },
    {
      category: "Web & Frameworks",
      icon: "fa-solid fa-laptop-code",
      items: [
        "HTML5",
        "CSS3",
        "JavaScript (ES6+)",
        "React",
        "Node.js",
        "Express.js",
        "FastAPI",
        "Tailwind CSS",
      ],
    },
    {
      category: "Database & Cloud",
      icon: "fa-solid fa-database",
      items: ["MongoDB", "Vercel", "Supabase", "Cloudinary", "Firebase"],
    },
    {
      category: "Animation & Tools",
      icon: "fa-solid fa-palette",
      items: ["GSAP", "Wireframing", "AOS", "Figma", "UI/UX Design", "Git", "GitHub", "VS Code", "Orange"],
    },
  ],

  projects: [
    {
      id: 1,
      title: "APEX University | Browser Battle",
      shortTitle: "Browser Battle",
      image: "assets/images/project1.jpeg.jpg.jpeg",
      shortDescription:
        "Multi-page responsive university portal with GSAP animations, Chart.js dashboards, and modern SaaS branding.",
      description:
        "Designed and engineered a multi-page responsive web application featuring a modern SaaS aesthetic and corporate-academic branding. Implemented complex JavaScript animations using GSAP, including ScrollTrigger clip-path reveals, smooth staggered load timelines, and an interactive custom cursor. Embedded dynamic data visualization components using Chart.js to display multi-year placement statistics and interactive recruitment tickers.",
      features: [
        "GSAP ScrollTrigger animations",
        "Chart.js placement statistics",
        "Responsive multi-page layout",
        "Google Translate integration",
        "Interactive custom cursor",
        "Cross-browser optimized UI",
      ],
      technologies: ["JavaScript (ES6+)", "GSAP", "Tailwind CSS", "HTML5", "Chart.js", "AOS"],
      challenges: "Balancing rich GSAP animations with smooth performance across devices.",
      solution: "Used ScrollTrigger with optimized timelines, lazy-loaded charts, and responsive breakpoints.",
      github: "https://github.com/Sharanya03-stack/browser-battle",
      live: "https://github.com/Sharanya03-stack/browser-battle",
    },
    {
      id: 2,
      title: "CI/CD Triage Agent",
      shortTitle: "CI/CD Triage Agent",
      image: "assets/images/project2.jpeg.jpg.jpeg",
      shortDescription:
        "AI-powered pipeline failure diagnosis and recovery assistant with real-time log analysis and Chart.js dashboards.",
      description:
        "Built an intelligent CI/CD pipeline failure diagnosis and recovery system designed to streamline DevOps workflows. Automatically executes comprehensive log analysis, pinpoints precise root causes, and categorizes system issues in real-time. Developed an intuitive interactive chatbot interface providing context-aware troubleshooting assistance for developers.",
      features: [
        "Automated log analysis",
        "AI failure categorization",
        "Interactive chatbot interface",
        "Chart.js pipeline metrics",
        "FastAPI backend services",
        "Real-time recovery suggestions",
      ],
      technologies: ["Python", "FastAPI", "JavaScript", "HTML", "CSS", "Chart.js"],
      challenges: "Integrating AI analysis with real-time CI/CD pipeline events.",
      solution: "Built modular FastAPI services with async processing and structured log parsing.",
      github: "https://github.com/Sharanya03-stack/AI-agent",
      live: "https://github.com/Sharanya03-stack/AI-agent",
    },
    {
      id: 3,
      title: "Zero Degree Cafe & Brewery",
      shortTitle: "Zero Degree Cafe",
      image: "assets/images/project3.jpeg.jpg.jpeg",
      shortDescription:
        "Luxury restaurant website with dark hero layout, menu filtering, reservation modals, and Ken Burns animations.",
      description:
        "Built a high-performance, mobile-responsive web UI using HTML5, Tailwind CSS, and JavaScript, featuring custom Google Fonts for a high-end luxury aesthetic. Integrated an ultra-dark hero layout with dynamic SVG accents, Ken Burns image-zoom CSS keyframe animations, and layered z-index hierarchy for depth.",
      features: [
        "Ultra-dark luxury hero layout",
        "Dynamic menu category filtering",
        "Table reservation modal forms",
        "Shopping bag slider UI",
        "Ken Burns image animations",
        "Mobile-first responsive design",
      ],
      technologies: ["HTML5", "Tailwind CSS", "JavaScript"],
      challenges: "Creating an immersive dining experience through web design.",
      solution: "Implemented glassmorphism, micro-interactions, and optimized image loading.",
      github: "https://github.com/Sharanya03-stack/zero-degree",
      live: "https://github.com/Sharanya03-stack/zero-degree",
    },
    {
      id: 4,
      title: "House Hunt (StayFind)",
      shortTitle: "House Hunt",
      image: "assets/images/project4.jpeg.jpg.jpeg",
      shortDescription:
        "Full-stack rental platform with role-based auth, Supabase/PostgreSQL, Cloudinary uploads, and React UI.",
      description:
        "Developed a responsive MERN/Supabase web application featuring role-based authentication for property owners and house hunters. Built robust Express.js backend services with JWT authentication, custom middleware, and modular routing. Managed data persistence with Supabase/PostgreSQL and integrated Cloudinary for image asset uploads.",
      features: [
        "Role-based authentication",
        "JWT secured Express API",
        "Supabase/PostgreSQL persistence",
        "Cloudinary image uploads",
        "React Context state management",
        "Advanced property search & filters",
      ],
      technologies: ["React", "Node.js", "Express.js", "Supabase", "PostgreSQL", "Tailwind CSS"],
      challenges: "Building scalable property search with smooth UX across devices.",
      solution: "Used React Context, Axios interceptors, and modular API routing for performance.",
      github: "https://github.com/Sharanya03-stack/house-hunt1.0",
      live: "https://github.com/Sharanya03-stack/house-hunt1.0",
    },
    {
      id: 5,
      title: "Skill Sync",
      shortTitle: "Skill Sync",
      image: "assets/images/project5.jpeg.jpg.jpeg",
      shortDescription:
        "Student industry-readiness platform with skill-gap analysis, learning roadmaps, and intuitive UI/UX.",
      description:
        "Developed a comprehensive platform engineered to help students align their technical skill sets directly with fast-evolving industry requirements. Implemented advanced skill-gap analysis algorithms that map current student proficiencies against emerging market tech stacks. Delivered customized technology learning recommendations and structured roadmaps for career development.",
      features: [
        "Skill-gap analysis engine",
        "Industry-aligned recommendations",
        "Personalized learning roadmaps",
        "Accessible intuitive UI",
        "Career development tracking",
        "Responsive web interface",
      ],
      technologies: ["Web Technologies", "UI/UX Design", "JavaScript", "CSS"],
      challenges: "Mapping diverse student skills to rapidly changing industry requirements.",
      solution: "Built structured skill profiles with recommendation logic and clean navigation patterns.",
      github: "https://github.com/Sharanya03-stack",
      live: "https://github.com/Sharanya03-stack",
    },
  ],
};
