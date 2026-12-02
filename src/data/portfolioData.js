export const PROFILE = {
  name: 'Sarvada Anvekar',
  shortName: 'Sarvada',
  logo: 'SARVADA.',
  title: 'Full Stack Developer & Creative Thinker',
  degree: 'Computer Science Engineering Graduate',
  location: 'India · Open to Remote & Relocation',
  availability: 'Open to Full-Time Roles & Internships (2026)',
  email: 'sarvadaanvekar1234@gmail.com',
  github: 'https://github.com/sarvadaanvekar17-bit',
  linkedin: 'https://www.linkedin.com/in/sarvada-anvekar-2879b1274',
  headline: 'Full Stack Developer & Creative Thinker',
  rotatingPhrases: [
    'Full Stack Web Applications',
    'AI-Powered Engineering Tools',
    'Interactive Creative Interfaces',
    'Practical Digital Experiences',
  ],
  subheadline:
    "I'm a Computer Science Engineering graduate passionate about web development and AI engineering—turning complex ideas into fast, playful, practical digital experiences.",
  aboutIntro:
    "Hi! I'm Sarvada Anvekar, a Computer Science Engineering graduate who loves bridging solid backend systems with expressive, tactile frontend experiences. Whether I'm architecting REST/WebSocket APIs, experimenting with RAG and LLM interfaces, or sculpting motion in Three.js and CSS3, I build practical software that feels genuinely exciting to use.",
  personaPitch: {
    recruiter: {
      badge: '30-Second Recruiter Brief',
      summary:
        'CS Engineering graduate ready to ship clean React/JavaScript frontends, Java & Spring Boot backend services, Python scripts, and Generative AI features.',
      bullets: [
        'Frontend craft: HTML5, CSS3, JavaScript & React with responsive motion UI',
        'Backend engineering: Java, Spring Boot & Python APIs with Git/GitHub workflows',
        'Applied curiosity in Generative AI for practical, human-centered tools',
      ],
    },
    engineer: {
      badge: 'Systems & Architecture Lens',
      summary:
        'Focused on clean architecture across the stack: semantic HTML5/CSS3, modular React components, structured Java & Spring Boot services, and reliable Git collaboration.',
      bullets: [
        'RESTful service design with Java & Spring Boot layered architecture',
        'Modular React + modern JavaScript (ES6+) interfaces with custom CSS3',
        'Python automation & Generative AI experimentation with clean version control',
      ],
    },
    creative: {
      badge: 'Creative Playground Lens',
      summary:
        'Every interface is an opportunity for tactile delight—3D Three.js visuals, GSAP scroll choreography, Framer Motion spring physics, and playful interactive tools.',
      bullets: [
        'Interactive 3D Three.js Neural Orb & draggable sticker toys in the hero',
        'Live client-side AI Twin + Attention Token Visualizer right on the page',
        'Custom #FFF9F0 -> #F49B91 -> #FFD6C2 atmospheric CSS3 design system',
      ],
    },
  },
};

export const HERO_STICKERS = [
  { id: 'react', label: 'React.js', emoji: '⚛️', color: '#DCCBFA' },
  { id: 'js', label: 'JavaScript', emoji: '⚡', color: '#F49B91' },
  { id: 'ai', label: 'LLM Agents', emoji: '✨', color: '#FFD6C2' },
  { id: 'three', label: 'Three.js', emoji: '🧊', color: '#DCCBFA' },
  { id: 'gsap', label: 'GSAP Scroll', emoji: '🌀', color: '#392B40' },
  { id: 'motion', label: 'Framer Motion', emoji: '🎛️', color: '#FFD6C2' },
];

export const PROJECTS = [
  {
    id: 'bitebox',
    title: 'BiteBox',
    tagline: 'Food Ordering App',
    category: 'Web App',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    year: '2026',
    description:
      'A multi-page food ordering website for browsing dishes, exploring the menu by category, managing a shopping cart, and placing orders through an interactive ordering flow.',
    features: [
      'Food browsing across categorized menu sections',
      'Dedicated menu interface with dish details and pricing',
      'Shopping cart management with add-to-cart actions',
      'Interactive ordering experience with a night-mode toggle',
    ],
    screenshot: '/screenshots/bitebox.webp',
    gradient: 'linear-gradient(135deg, rgba(255,214,194,0.55), rgba(244,155,145,0.4), rgba(220,203,250,0.5))',
    demoUrl: 'https://bitebox-blush-omega.vercel.app/',
    repoUrl: 'https://github.com/sarvadaanvekar17-bit/bitebox',
  },
  {
    id: 'cosmora',
    title: 'COSMORA',
    tagline: 'Space Explorer',
    category: 'Interactive Experience',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5', 'Canvas'],
    year: '2026',
    description:
      'An immersive space exploration site covering planets, galaxies, missions and cosmic facts — complete with an animated starfield, planetary orrery and a cosmic quiz.',
    features: [
      'Solar system explorer with planet dossiers',
      'Galaxy discovery gallery and mission showcase',
      'Animated space-themed interface with canvas starfield, nebulae and cursor glow',
      'Scale-comparison slider, cosmic quiz and weekly dispatch signup',
    ],
    screenshot: '/screenshots/cosmora.webp',
    gradient: 'linear-gradient(135deg, rgba(255,214,194,0.5), rgba(244,155,145,0.42), rgba(220,203,250,0.55))',
    demoUrl: 'https://cosmoraspaceexplorer.vercel.app/',
    repoUrl: 'https://github.com/sarvadaanvekar17-bit/COSMORA_SpaceExplorer',
  },
  {
    id: 'uspar',
    title: 'US.par',
    tagline: 'Travel App',
    category: 'Web App',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5'],
    year: '2026',
    description:
      'A travel booking website for discovering curated destinations, comparing itineraries and prices, and managing bookings through a multi-page booking flow.',
    features: [
      'Destination discovery with curated trips and ratings',
      'Booking flow with destination, date and traveller selection',
      'Responsive multi-page interface with login and signup pages',
      'Traveler stories, concierge highlights and trip management views',
    ],
    screenshot: '/screenshots/uspar.webp',
    gradient: 'linear-gradient(135deg, rgba(255,214,194,0.55), rgba(220,203,250,0.5), rgba(244,155,145,0.4))',
    demoUrl: 'https://uspar-travel-app.vercel.app/',
    repoUrl: 'https://github.com/sarvadaanvekar17-bit/US.par-Travel-App',
  },
];

export const EDUCATION = [
  {
    id: 'btech',
    degree: 'B.Tech — Computer Science Engineering',
    institution: "Shree Siddheshwar Women's College of Engineering, Solapur",
    period: '2022 — 2026',
    description:
      'Core CS coursework covering data structures, algorithms, object-oriented programming, operating systems, databases and web development, alongside hands-on project work.',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'data-analysis-python',
    title: 'Data Analysis with Python',
    issuer: 'Cognizant · IBM SkillsNetwork',
    year: '2024',
    description:
      'Completed a scheduled certification covering Python-based data analysis workflows and practical analytics exercises.',
  },
];

export const SKILLS = [
  {
    name: 'HTML5',
    category: 'Frontend',
    symbol: '</>',
    accent: '#D98E73',
    usedIn: 'Semantic & accessible web structures',
    note: 'Clean document semantics, accessible landmarks, forms, and Canvas integration.',
  },
  {
    name: 'CSS3',
    category: 'Frontend',
    symbol: '#',
    accent: '#8A6D80',
    usedIn: 'Custom design systems & glassmorphism',
    note: 'CSS custom properties, Flexbox, Grid, keyframe motion, 3D transforms & responsive layouts.',
  },
  {
    name: 'JavaScript',
    category: 'Frontend',
    symbol: 'JS',
    accent: '#E2705F',
    usedIn: 'Interactive logic, APIs & animations',
    note: 'Modern ES6+ syntax, DOM orchestration, async data flows & interactive browser tooling.',
  },
  {
    name: 'React',
    category: 'Frontend',
    symbol: '⚛',
    accent: '#8A6D80',
    usedIn: 'Component-driven UIs & Creative Playground',
    note: 'Reusable hooks, state management, Framer Motion transitions & modular UI architecture.',
  },
  {
    name: 'Java',
    category: 'Backend',
    symbol: '☕',
    accent: '#D98E73',
    usedIn: 'Object-oriented systems & DSA',
    note: 'Strong OOP foundations, collections, exception handling & clean backend service logic.',
  },
  {
    name: 'Spring Boot',
    category: 'Backend',
    symbol: '🍃',
    accent: '#E2705F',
    usedIn: 'REST APIs & backend microservices',
    note: 'Layered controllers/services, dependency injection, data persistence & API endpoints.',
  },
  {
    name: 'Python',
    category: 'Programming',
    symbol: '🐍',
    accent: '#8A6D80',
    usedIn: 'Problem solving, scripting & AI workflows',
    note: 'Algorithmic problem solving, data processing scripts & AI prototyping.',
  },
  {
    name: 'Git',
    category: 'Tools',
    symbol: '⎇',
    accent: '#D98E73',
    usedIn: 'Daily version control & branching',
    note: 'Clean commit history, feature branches, rebasing & collaborative conflict resolution.',
  },
  {
    name: 'GitHub',
    category: 'Tools',
    symbol: '◈',
    accent: '#8A6D80',
    usedIn: 'Repositories, PRs & project hosting',
    note: 'Pull requests, issue tracking, code reviews & deployment workflows.',
  },
  {
    name: 'Generative AI',
    category: 'Additional',
    symbol: '✦',
    accent: '#E2705F',
    usedIn: 'AI-powered web features & prompt engineering',
    note: 'Exploring LLM workflows, prompt design, RAG concepts & practical AI-assisted apps.',
  },
];

export const TIMELINE = [
  {
    id: 'grad',
    period: '2022 — 2026',
    badge: 'Academic Foundation',
    title: 'B.E. / B.Tech in Computer Science & Engineering',
    subtitle: 'Core CS, Java, Python, Algorithms & DBMS',
    description:
      'Built strong fundamentals in data structures, object-oriented programming, operating systems, and database management while applying concepts to real web software.',
    highlights: [
      'Solved algorithmic problems in Java & Python alongside core CS coursework',
      'Active builder in hackathons, coding clubs & collaborative project teams',
    ],
  },
  {
    id: 'fullstack',
    period: '2024 — 2025',
    badge: 'Full Stack Craft',
    title: 'Shipping End-to-End Web Products',
    subtitle: 'HTML5 · CSS3 · JavaScript · React · Spring Boot',
    description:
      'Moved from static pages into full-stack applications—connecting responsive React interfaces with structured Java & Spring Boot REST APIs via Git & GitHub.',
    highlights: [
      'Built modular frontend interfaces with custom CSS3, Framer Motion & GSAP',
      'Designed RESTful backend services using Java and Spring Boot',
    ],
  },
  {
    id: 'ai-eng',
    period: '2025 — Present',
    badge: 'Generative AI Focus',
    title: 'Bridging Full Stack Engineering & Generative AI',
    subtitle: 'Generative AI · Python · Interactive Web UX',
    description:
      'Exploring how thoughtful product engineering makes Generative AI practical, transparent, and genuinely delightful inside everyday web applications.',
    highlights: [
      'Experimenting with prompt engineering, RAG workflows & streaming UI patterns',
      'Building interactive web playgrounds that blend 3D graphics, motion & AI',
    ],
  },
];

export const AI_TWIN_PRESETS = [
  {
    id: 'hire',
    label: 'Why hire Sarvada?',
    question: 'Why should our team hire Sarvada as a Full Stack / AI Engineer?',
    sources: ['CS_Degree.md', 'FullStack_Projects.js', 'UX_Craft.json'],
    answer:
      "Sarvada brings a rare combination for an early-career engineer: solid Computer Science fundamentals, full-stack capability (HTML5, CSS3, JavaScript, and React on the frontend; Java, Spring Boot, and Python on the backend), Git/GitHub discipline, and genuine curiosity in Generative AI.",
  },
  {
    id: 'stack',
    label: 'Favorite Web + AI stack',
    question: 'What is your core technology stack?',
    sources: ['Skills_Playground.js'],
    answer:
      "Frontend: HTML5, CSS3, JavaScript, and React (plus Framer Motion, GSAP & Three.js for interactive experiences). Backend & Programming: Java, Spring Boot, and Python. Tools & AI: Git, GitHub, and Generative AI workflows.",
  },
  {
    id: 'playground',
    label: 'Why "Creative Playground"?',
    question: 'Why design your portfolio as a Creative Playground?',
    sources: ['Design_Identity.md', 'ThreeNeuralOrb.jsx'],
    answer:
      "Resumes tell you what tools someone lists; a playground lets you feel how they think. Every detail here—the Three.js 3D Neural Orb, draggable stickers, GSAP scroll choreography, persona switcher, command palette, and live token visualizer—demonstrates frontend engineering craft without bloated frameworks.",
  },
  {
    id: 'next',
    label: 'What are you learning next?',
    question: 'What are you currently exploring in Generative AI?',
    sources: ['Roadmap_2026.md'],
    answer:
      "Right now I'm diving deeper into practical Generative AI applications—combining structured Spring Boot / Python backends with responsive React interfaces that make AI workflows transparent and easy to use.",
  },
];
