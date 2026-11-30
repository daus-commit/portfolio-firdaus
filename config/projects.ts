import { ValidCategory, ValidExpType, ValidSkills } from "./constants";

interface PagesInfoInterface {
  title: string;
  imgArr: string[];
  description?: string;
}

interface DescriptionDetailsInterface {
  paragraphs: string[];
  bullets: string[];
}

export interface ProjectInterface {
  id: string;
  type: ValidExpType;
  companyName: string;
  category: ValidCategory[];
  shortDescription: string;
  websiteLink?: string;
  githubLink?: string;
  techStack: ValidSkills[];
  startDate: Date;
  endDate: Date;
  companyLogoImg: any;
  descriptionDetails: DescriptionDetailsInterface;
  pagesInfoArr: PagesInfoInterface[];
}

export const Projects: ProjectInterface[] = [
  //First Project
    {
    id: "1",
    companyName: "VR Korban: Islamic Education",
    type: "Professional", // Swapped to Professional for the client context
    category: ["VR Game Dev", "3D Modeling", "Rendering"],
    shortDescription: "An immersive virtual reality educational application custom-developed for a client to teach the Islamic ritual of Korban on the Meta Quest 3.",
    websiteLink: "https://drive.google.com/file/d/16jeZyVsv1osiai6jKMlTjVYH8J6sR19l/view?usp=sharing",
    techStack: [
      "Unity Engine",
      "Blender",
      "Meta Quest 3",
      "Meta Horizon Developer Center",
    ],
    startDate: new Date("2025-08-11"),
    endDate: new Date("2026-05-22"),
    companyLogoImg: "/projects/portfolio/projectVR.png",
    pagesInfoArr: [
      {
        title: "Client-Commissioned VR Simulation",
        description: "An interactive, step-by-step 3D environment built to client technical specifications and educational guidelines.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "I developed an immersive virtual reality educational simulation as my Final Year Project (FYP), tailored specifically to fulfill a client's training requirements for the Islamic Korban ritual.",
        "The project focused on executing the client's instructional goals by designing optimized 3D scenes in Blender and building interactive educational mechanisms inside Unity for direct deployment on the Meta Quest 3."
      ],
      bullets: [
        "Collaborated closely with the client during the development phase to translate exact ritual guidelines into functional VR workflows.",
        "Modeled and textured custom, performance-optimized 3D assets in Blender according to client-approved design specifications.",
        "Engineered smooth interactive mechanics and player controls in Unity Engine to match client requirements for an intuitive user experience.",
        "Deployed and tested iterations via the Meta Horizon Developer Center to ensure stable standalone headset performance.",
      ],
    },
  },

  
  //Third Project
  {
    id: "2",
    companyName: "Landing Website for Beambox Malaysia",
    type: "Professional",
    category: ["Web Dev", "CMS", "UI/UX"],
    shortDescription:
      "A professionally developed, fully responsive corporate landing website for Beambox Malaysia, engineered using the Joomla Content Management System (CMS) with custom layouts and optimized web performance.",
    websiteLink: "https://beambox.my/index.php",
    techStack: [
      "Joomla CMS",
      "HTML5",
      "CSS3",
      "MySQL",
    ],
    startDate: new Date("2026-05-16"),
    endDate: new Date("2026-05-22"),
    companyLogoImg: "/projects/portfolio/beamboxCMS.png",
    pagesInfoArr: [
      {
        title: "Corporate Landing Page & Content Modules",
        description:
          "A modern, high-converting homepage featuring custom structured modules, smooth section navigation, responsive service showcases, and localized contact frameworks.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "I developed and deployed the official landing website for Beambox Malaysia using the Joomla CMS framework to deliver an impactful, easily maintainable digital web presence.",
        "The project focused on translating brand requirements into a clean, intuitive layout by customizing core Joomla modules, streamlining frontend extension rendering, and establishing a robust backend structure for straightforward content updates.",
      ],
      bullets: [
        "Architected a responsive corporate landing page using Joomla CMS, guaranteeing visual consistency and pixel-perfect rendering across mobile, desktop, and tablet viewports.",
        "Customized Joomla templates, custom styles, and core modules to match the corporate identity and layout requirements of Beambox Malaysia.",
        "Configured secure backend administrator flows and article categories to allow seamless client-side content management and rapid marketing adjustments.",
        "Optimized frontend performance parameters, including script loading behaviors and image asset delivery, to minimize page load times and boost user retention.",
      ],
    },
  },

//Third Project
    {
    id: "3",
    companyName: "Landing Website Barokah Bersatu Enterprise",
    type: "Professional",
    category: ["Web Dev", "Frontend", "3D/WebGL", "AI Integration"],
    shortDescription: "A bilingual (BM/EN) corporate landing website built with Next.js and Three.js, featuring an interactive 3D exploded-view building hero, an AI text helper via OpenRouter and contact forms via EmailJS.",
    websiteLink: "https://barokah-bersatu-enterprise.vercel.app",
    techStack: [
      "Next.js",
      "TypeScript",
      "Three.js",
      "Tailwind CSS",
      "OpenRouter.ai API",
      "EmailJS",
    ],
    startDate: new Date("2026-05-27"),
    endDate: new Date("2026-11-30"),
    companyLogoImg: "/projects/portfolio/barokah.png",
    pagesInfoArr: [
      {
        title: "Corporate Landing Page",
        description: "A blueprint-style homepage with an interactive 3D exploded view of a building, a radial mobile menu, a scroll progress timeline and automated client inquiries.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "I developed and deployed the official landing website for Barokah Bersatu Enterprise, a civil works and renovation contractor in Shah Alam, using Next.js with full Bahasa Melayu and English support.",
        "The homepage is designed like a construction drawing sheet. Its centrepiece is a Three.js scene that separates a building into five labelled layers (foundation and piles, ground slab, frame, walls, roof) to show how the company builds from the ground up. The site also uses EmailJS for client messages and OpenRouter.ai for AI text help inside the contact form."
      ],
      bullets: [
        "Built an interactive 3D hero with Three.js: an exploded building model that spreads apart on load, sways with the pointer, and highlights a layer when its label is hovered. Leader lines follow the model, and the scene respects reduced-motion settings and pauses when off screen.",
        "Lazy-loaded Three.js into its own chunk so the 3D scene does not add to the initial page load.",
        "Designed a radial navigation menu for mobile: the burger opens a ring of icon buttons around a central close button, with keyboard and Escape support.",
        "Added a scroll progress timeline that shows the current section while the user scrolls.",
        "Built bilingual routing (/ms, /en) with shared dictionaries so both languages stay in sync.",
        "Integrated the OpenRouter.ai API to provide AI text help in the contact form.",
        "Configured EmailJS to send form notifications and client messages without a dedicated mail server.",
        "Fixed hydration mismatches between the server-rendered HTML and lazily loaded client sections.",
      ],
    },
  },

    {
    id: "4",
    companyName: "Laravel 12 Admin Dashboard Template with AI Generator",
    type: "Personal",
    category: ["Web Dev", "Backend", "AI Integration", "MySQL"],
    shortDescription:
      "A robust, open-source Laravel 12 administrative starter template integrated with Filament CRUD, Spatie RBAC, and an AI generator powered by OpenRouter.ai.",
    githubLink: "https://github.com/daus-commit/template-laravel12-with-ai.git",
    techStack: [
      "Laravel",
      "Laravel Breeze(Auth)",
      "Spatie(RBAC)",
      "Filament(CRUD)",
      "MySQL",
      "Apache",
      "OpenRouter.ai API",
    ],
    startDate: new Date("2026-05-16"),
    endDate: new Date("2026-05-22"),
    companyLogoImg: "/projects/portfolio/laraveltemplate.png",
    pagesInfoArr: [
      {
        title: "Admin Dashboard & AI Generation Panel",
        description:
          "A modern, responsive administrative panel featuring full user management, dynamic database CRUD tables, and a dedicated interface for triggering LLM content generation.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "I developed an open-source Laravel 12 administrative template designed to give developers a secure, feature-rich starting point for modern web applications.",
        "The dashboard integrates powerful backend ecosystem tools like Filament and Spatie for seamless entity and permission management, alongside a native AI integration utilizing OpenRouter.ai to handle contextual LLM processing directly from the backend.",
      ],
      bullets: [
        "Architected a scalable Laravel 12 foundation equipped with Laravel Breeze for secure authentication and session management.",
        "Implemented deep backend security layers using Spatie Role-Based Access Control (RBAC) and custom middlewares to control dashboard layouts and route access.",
        "Utilized Filament to instantly scaffold robust, clean CRUD operations for database resource tables and system settings.",
        "Integrated the OpenRouter.ai API to construct a flexible AI content generator capable of leveraging diverse Large Language Models for automated text workflows.",
      ],
    },
  },


  {
    id: "5",
    companyName: "Yii2 Advanced Admin Dashboard Template",
    type: "Personal",
    category: ["Web Dev", "Backend", "MySQL"],
    shortDescription:
      "A powerful, production-ready administrative starter template built on the Yii2 Advanced framework, featuring a decoupled frontend/backend structure, comprehensive RBAC, and an AdminLTE dashboard interface.",
    githubLink: "https://github.com/daus-commit/template-yii2Advance.git", // Updated to reflect Yii2 context
    techStack: [
      "Yii2 Advanced",
      "muyuym(AdminLTE)",
      "mdmsoft(RBAC)",
      "Gii(CRUD)",
      "MySQL",
      "Apache",
    ],
    startDate: new Date("2026-05-16"),
    endDate: new Date("2026-05-22"),
    companyLogoImg: "/projects/portfolio/yiitemplate.png", // Updated logo path suggestion
    pagesInfoArr: [
      {
        title: "Advanced Admin Panel & Access Management",
        description:
          "A clean, responsive enterprise-grade dashboard featuring separated backend management, automated CRUD modules, and granular database visual role assignments.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "I engineered an open-source administrative template utilizing the Yii2 Advanced framework to provide a highly secure and divided tier-based application layout (frontend, backend, common).",
        "The project focuses on enterprise scalability, integrating AdminLTE for a professional presentation layer alongside mdmsoft/yii2-admin to manage complex authentication patterns visually directly from the backend dashboard.",
      ],
      bullets: [
        "Leveraged the Yii2 Advanced application structure to cleanly separate client-facing layers from administrative database endpoints.",
        "Integrated the mdmsoft (RBAC) extension to establish deep user authorization rules, route access control, and intuitive permission mapping.",
        "Utilized the native Yii2 Gii code generator tool to accelerate development workflows through clean, scaffolded CRUD modules and strict MVC design patterns.",
        "Implemented the muyuym AdminLTE wrapper to deliver a high-quality, fully responsive, and asset-managed user interface across all control modules.",
      ],
    },
  },
  

  {
    id: "6",
    companyName: "Banner Design for SRAI D’MYS Seksyen 7",
    type: "Professional",
    category: ["Design", "Graphic Design"],
    shortDescription: "Designed a high-quality, large-format event banner for a formal school occasion at SRAI D’MYS Seksyen 7.",
    websiteLink: "", // Left blank or can be removed if not applicable
    techStack: [
      "Canva",
      "Graphic Design",
      "Typography",
    ],
    startDate: new Date("2025-08-11"),
    endDate: new Date("2026-05-22"),
    companyLogoImg: "/projects/portfolio/canva1srai7.png",
    pagesInfoArr: [
      {
        title: "Event Banner Design",
        description: "A formal, high-resolution graphic layout optimized for large-scale print production.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "I designed a professional, large-format event banner for a formal occasion at SRAI D’MYS Seksyen 7, balancing aesthetics with clear informational hierarchy.",
        "The project involved picking appropriate color schemes, establishing clean typography layouts, and prepping final high-resolution assets ready for flawless commercial printing."
      ],
      bullets: [
        "Created a high-resolution, visually striking banner layout in Canva tailored specifically for a formal school event environment.",
        "Established clear typographic hierarchy to ensure event information remains easily readable from a distance.",
        "Prepped and exported print-ready files using accurate pixel dimensions and asset scaling to prevent large-format blur or pixelation.",
      ],
    },
  },


  {
    id: "7",
    companyName: "Final Report Platform for Malaysian Students",
    type: "Personal",
    category: ["Web Dev", "Frontend", "AI Integration"],
    shortDescription: "A Laravel 12 web application for Malaysian IPTA/IPTS students featuring an AI-assisted contact form that generates message drafts via OpenRouter.ai.",
    githubLink: "https://github.com/daus-commit/laporan-akhir-template.git",
    websiteLink: "https://laporanakhirf1027.onrender.com",
    techStack: [
      "Laravel 12",
      "HTML/Blade",
      "OpenRouter.ai API",
      "EmailJS",
      "Render",
    ],
    startDate: new Date("2026-05-16"),
    endDate: new Date("2026-05-22"),
    companyLogoImg: "/projects/portfolio/finalreport.png",
    pagesInfoArr: [
      {
        title: "Student Contact & Submission Form",
        description: "An interactive HTML/Blade form with a 'Generate by AI' button that instantly crafts message bodies based on the entered subject line.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "I developed a frontend-focused Laravel 12 final report web application designed for Malaysian higher education (IPTA/IPTS) students.",
        "To improve user experience, I integrated a partial AI generation feature directly inside the contact form. When a student fills in the subject field and clicks 'Generate by AI', the application sends an API request to the OpenRouter.ai gateway and automatically populates the message body with a context-aware text draft."
      ],
      bullets: [
        "Built a responsive final report web platform optimized for Malaysian university students using Laravel 12 and Blade templates.",
        "Implemented a practical AI helper inside the contact form to streamline communication workflows.",
        "Integrated the OpenRouter.ai API to securely process user-inputted subject lines and fetch dynamic LLM text outputs.",
        "Mapped the frontend trigger to seamlessly auto-fill form text fields upon successful API responses, enhancing interactive UX.",
      ],
    },
  },

//Sixth Project
  
  
  // {
  //   id: "portfolio-card",
  //   companyName: "Portfolio Card",
  //   type: "Personal",
  //   category: ["Web Dev", "Frontend", "3D Modeling"],
  //   shortDescription:
  //     "Forged an immersive 3D Portfolio Card utilizing the prowess of Three.js and Blender, where art and technology converge in an interactive masterpiece.",
  //   websiteLink: "https://card.namanbarkiya.xyz/",
  //   githubLink: "https://github.com/namanbarkiya/3d-portfolio-card",
  //   techStack: ["React", "Javascript", "HTML 5", "CSS 3"],
  //   startDate: new Date("2022-03-01"),
  //   endDate: new Date("2022-07-01"),
  //   companyLogoImg: "/projects/card/logo.png",
  //   pagesInfoArr: [
  //     {
  //       title: "Card Views",
  //       description: "Front and back views of the interactive 3D card",
  //       imgArr: ["/projects/card/card_2.webp", "/projects/card/card_3.webp"],
  //     },
  //     {
  //       title: "Interactive Elements",
  //       description:
  //         "Custom links embedded in the 3D model with interactive animations",
  //       imgArr: ["/projects/card/card_1.webp"],
  //     },
  //     {
  //       title: "3D Model Development",
  //       description: "Blender project showcasing the model creation process",
  //       imgArr: ["/projects/card/card_4.webp"],
  //     },
  //   ],
  //   descriptionDetails: {
  //     paragraphs: [
  //       "In my personal, I've ventured into the world of creativity, fashioning a distinctive portfolio card through the utilization of Three.js.",
  //       "This portfolio card transcends convention; it emerges as a captivating 3D model, adorned with meticulous lighting arrangements that conjure a spellbinding visual journey.",
  //       "To materialize this concept, I've harnessed the combined potential of Three.js and Blender, orchestrating a meticulous crafting of the central 3D model that serves as the cornerstone of the card's allure.",
  //       "Yet, the allure extends beyond aesthetics. I've ingeniously interwoven custom links directly into the fabric of Three.js components. Through the creation and seamless integration of novel components, these additions elegantly rest upon the card's surface, mirroring its rotations and delivering an interactive dimension to my portfolio.",
  //       "The portfolio card itself is an opus of motion, perpetually swaying in an auto-rotational dance that unfurls its multifaceted essence. As an enhancement, I've introduced an instinctive user interaction element. A simple, intuitive drag of the card in specific directions grants viewers a comprehensive vantage, enabling exploration from every conceivable angle.",
  //       "At its core, my personal epitomizes technical finesse, artistic expression, and interactive design. The amalgamation of Three.js, Blender's prowess, and the innovation of component integration has birthed not only a portfolio card, but a dynamic encounter leaving an indelible imprint on all who partake.",
  //     ],
  //     bullets: [
  //       "Conceptualized and realized a distinct portfolio card using Three.js, highlighting creative exploration.",
  //       "Crafted a mesmerizing 3D model enhanced by thoughtful lighting arrangements, resulting in a captivating visual voyage.",
  //       "Leveraged the synergy of Three.js and Blender to meticulously sculpt and refine the central 3D model, embodying meticulous attention to detail.",
  //       "Innovatively integrated custom links within Three.js components, introducing an interactive layer via seamlessly incorporated new elements.",
  //       "Enabled an auto-rotating feature for the portfolio card, perpetually showcasing its various facets to observers.",
  //       "Introduced an instinctual user interaction mechanism, allowing viewers to comprehensively explore the card's dimensions through simple, intuitive dragging motions.",
  //       "Represented a fusion of technical prowess, artistic ingenuity, and interactive design in a project that reshapes the boundaries of conventional portfolio representation.",
  //     ],
  //   },
  // },
  // {
  //   id: "the-super-focus",
  //   companyName: "TheSuperFocus",
  //   type: "Personal",
  //   category: ["Full Stack", "Web Dev", "UI/UX"],
  //   shortDescription:
  //     "Pomodoro-inspired productivity web app with real-time sessions and recurring payments.",
  //   techStack: [
  //     "Next.js",
  //     "React",
  //     "Node.js",
  //     "Socket.io",
  //     "Typescript",
  //     "MongoDB",
  //   ],
  //   startDate: new Date("2023-06-01"),
  //   endDate: new Date("2023-12-01"),
  //   companyLogoImg: "/logo.png",
  //   pagesInfoArr: [
  //     {
  //       title: "Realtime Focus Sessions",
  //       description:
  //         "Built real-time focus sessions using sockets to help people stay accountable and productive.",
  //       imgArr: ["/logo.png"],
  //     },
  //   ],
  //   descriptionDetails: {
  //     paragraphs: [
  //       "TheSuperFocus is a productivity web app inspired by the Pomodoro technique, built to help users stay focused and complete deep-work sessions.",
  //       "It includes real-time session support and a paid tier with recurring billing.",
  //     ],
  //     bullets: [
  //       "Built a Pomodoro-inspired productivity web app using real-time sockets.",
  //       "Integrated Razorpay for recurring payments, securing 10+ premium users.",
  //     ],
  //   },
  // },
  // {
  //   id: "built-design",
  //   companyName: "Builtdesign",
  //   type: "Professional",
  //   category: ["Web Dev", "Full Stack", "UI/UX"],
  //   shortDescription:
  //     "Developed and optimized a high-performing website catering to over 4000 users, emphasizing efficiency and maintainability.",
  //   websiteLink: "https://builtdesign.in",
  //   techStack: [
  //     "Next.js",
  //     "React",
  //     "Node.js",
  //     "MongoDB",
  //     "GraphQL",
  //     "Nest.js",
  //     "Typescript",
  //   ],
  //   startDate: new Date("2021-07-01"),
  //   endDate: new Date("2022-07-01"),
  //   companyLogoImg: "/projects/builtdesign/logo.png",
  //   pagesInfoArr: [
  //     {
  //       title: "Landing Page",
  //       description:
  //         "Modern and responsive landing page showcasing company services and portfolio",
  //       imgArr: [
  //         "/projects/builtdesign/landing_1.webp",
  //         "/projects/builtdesign/landing_3.webp",
  //         "/projects/builtdesign/landing_5.webp",
  //         "/projects/builtdesign/landing_6.webp",
  //         "/projects/builtdesign/landing_2.webp",
  //         "/projects/builtdesign/landing_4.webp",
  //       ],
  //     },
  //     {
  //       title: "Custom PDF Reader and optimizer",
  //       description:
  //         "Specialized PDF viewer with optimization features for improved performance and user experience",
  //       imgArr: ["/projects/builtdesign/pdf_opt.webp"],
  //     },
  //     {
  //       title: "Clients Dashboard",
  //       description:
  //         "Comprehensive client portal with project tracking, document management, and communication tools",
  //       imgArr: [
  //         "/projects/builtdesign/cli_dashboard_1.webp",
  //         "/projects/builtdesign/cli_dashboard_2.webp",
  //         "/projects/builtdesign/cli_dashboard_3.webp",
  //       ],
  //     },
  //     {
  //       title: "Admin Dashboard",
  //       description:
  //         "Powerful administrative interface for managing users, projects, and system settings",
  //       imgArr: ["/projects/builtdesign/logo.png"],
  //     },
  //   ],
  //   descriptionDetails: {
  //     paragraphs: [
  //       "During my time at Builtdesign, I had the opportunity to work on a dynamic and user-focused project that involved designing and optimizing a website catering to a user base of over 4000 individuals. My role as a full-stack web developer was to ensure a seamless experience for users by creating an efficient and maintainable platform.",
  //       "I collaborated closely with the product team to integrate cutting-edge features, employing technologies like Next.js and React with TypeScript for captivating front-end experiences. Additionally, I contributed significantly to the backend by utilizing Node.js, MongoDB, and GraphQL to design robust APIs and ensure smooth system functionality.",
  //       "This experience allowed me to enhance my skills in various areas of web development and deliver a high-quality product. I gained proficiency in front-end technologies such as Material UI and Tailwind CSS, as well as backend technologies including Nest.js and MySQL. The project's success in catering to a large user base and providing an intuitive user interface has further motivated me to pursue excellence in web development.",
  //     ],
  //     bullets: [
  //       "Developed and optimized a high-performing website catering to over 4000 users.",
  //       "Collaborated closely with the product team to implement cutting-edge features.",
  //       "Created an intuitive admin dashboard to efficiently manage and announce contest winners.",
  //       "Leveraged Next.js, React with TypeScript for captivating front-end experiences.",
  //       "Utilized Node.js, MongoDB, and GraphQL to design and manage databases.",
  //     ],
  //   },
  // },
  // {
  //   id: "the-super-quotes",
  //   companyName: "The Super Quotes",
  //   type: "Professional",
  //   category: ["Mobile Dev", "Full Stack", "UI/UX"],
  //   shortDescription:
  //     "Elevated The Super Quotes app with JavaScript, React Native, APIs, Redux magic, and Google Play Store debut.",
  //   websiteLink:
  //     "https://play.google.com/store/apps/details?id=com.thesuperlife",
  //   techStack: ["React Native", "Node.js", "MongoDB", "Javascript"],
  //   startDate: new Date("2021-07-01"),
  //   endDate: new Date("2022-07-01"),
  //   companyLogoImg: "/projects/superquotes/logo.png",
  //   pagesInfoArr: [
  //     {
  //       title: "Quotes View Page",
  //       description:
  //         "Elegantly designed quotes display with customizable themes and sharing options",
  //       imgArr: ["/projects/superquotes/app_2.webp"],
  //     },
  //     {
  //       title: "Quotes Download Component",
  //       description:
  //         "Feature allowing users to download quotes as beautiful images for social media sharing",
  //       imgArr: [
  //         "/projects/superquotes/app_4.webp",
  //         "/projects/superquotes/app_7.webp",
  //       ],
  //     },
  //     {
  //       title: "Account Management",
  //       description:
  //         "User profile management with favorites, history, and personalization settings",
  //       imgArr: ["/projects/superquotes/app_6.webp"],
  //     },
  //     {
  //       title: "Interest Selection and Update Page",
  //       description:
  //         "Interactive interface for users to select and update their quote preferences and interests",
  //       imgArr: [
  //         "/projects/superquotes/app_1.webp",
  //         "/projects/superquotes/app_3.webp",
  //       ],
  //     },
  //     {
  //       title: "Responsiveness",
  //       description:
  //         "Adaptive design ensuring optimal user experience across various device sizes and orientations",
  //       imgArr: ["/projects/superquotes/app_5.webp"],
  //     },
  //   ],
  //   descriptionDetails: {
  //     paragraphs: [
  //       `Venturing into the world of creativity at The Super Quotes was an exhilarating journey. As a passionate developer, I led the charge in crafting a compelling application from inception to completion, using the dynamic duo of JavaScript and React Native.`,
  //       `The heart of my achievement lay in the seamless integration of APIs, threading a tapestry of data flow that propelled the application's functionality to new heights.`,
  //       `With the wizardry of Redux, I choreographed a symphony of state management and performance optimization, orchestrating a ballet of responsiveness that wowed users with every interaction.`,
  //       `A crescendo awaited as I unveiled the culmination of my work on the grand stage of the Google Play Store. The app's debut marked an epoch, opening doors to an expansive audience eager to embrace the charm of The Super Quotes.`,
  //     ],
  //     bullets: [
  //       "Led the end-to-end development of a captivating application using JavaScript and React Native.",
  //       "Championed the integration of APIs, harmonizing data flow and enhancing application functionality.",
  //       "Conducted Redux magic to ensure state management and optimize performance, delivering a mesmerizing user experience.",
  //       "Premiered the application on the Google Play Store, capturing hearts and expanding its user base.",
  //     ],
  //   },
  // },
  // {
  //   id: "apex-shopping",
  //   companyName: "Apex Shopping App",
  //   type: "Personal",
  //   category: ["Mobile Dev", "Full Stack", "UI/UX"],
  //   shortDescription:
  //     "Developed a feature-rich mobile shopping application with admin panel, user authentication, and seamless product management using React Native and Firebase.",
  //   githubLink: "https://github.com/namanbarkiya/apex-shopping-app",
  //   techStack: ["React Native", "Javascript", "Redux", "Node.js", "express.js"],
  //   startDate: new Date("2021-07-14"),
  //   endDate: new Date("2022-07-01"),
  //   companyLogoImg: "/projects/apex/logo.png",
  //   pagesInfoArr: [
  //     {
  //       title: "Splash Screen",
  //       description: "Custom animated splash screen with app branding",
  //       imgArr: ["/projects/apex/app_7.webp"],
  //     },
  //     {
  //       title: "Login/Signup Authentication",
  //       description: "Secure user authentication system with Firebase",
  //       imgArr: ["/projects/apex/app_1.webp"],
  //     },
  //     {
  //       title: "All Products Explore Screen",
  //       description: "Interactive product browsing with categories and filters",
  //       imgArr: ["/projects/apex/app_3.webp"],
  //     },
  //     {
  //       title: "Admin Panel",
  //       description:
  //         "Comprehensive admin dashboard for product and order management",
  //       imgArr: ["/projects/apex/app_4.webp", "/projects/apex/app_6.webp"],
  //     },
  //     {
  //       title: "Sidenav Navigation",
  //       description: "Intuitive side navigation for easy app navigation",
  //       imgArr: ["/projects/apex/app_5.webp"],
  //     },
  //     {
  //       title: "Firebase Database",
  //       description:
  //         "Real-time database structure for efficient data management",
  //       imgArr: ["/projects/apex/db.webp"],
  //     },
  //   ],
  //   descriptionDetails: {
  //     paragraphs: [
  //       "The Apex Shopping App represents a comprehensive mobile e-commerce solution that I developed from the ground up using React Native and Firebase. This project showcases my ability to create a full-featured shopping application with both user and admin functionalities.",
  //       "The application features a robust authentication system, allowing users to securely sign up and log in. The product exploration interface is designed with user experience in mind, incorporating smooth navigation and intuitive filtering options.",
  //       "One of the key highlights is the admin panel, which provides complete control over product management, order processing, and inventory tracking. The integration with Firebase ensures real-time data synchronization and reliable data persistence.",
  //       "The app's architecture emphasizes scalability and performance, utilizing Redux for state management and following best practices for mobile app development. The UI/UX design focuses on providing a seamless shopping experience across different device sizes.",
  //     ],
  //     bullets: [
  //       "Implemented secure user authentication and authorization using Firebase",
  //       "Designed and developed an intuitive product browsing and shopping cart system",
  //       "Created a comprehensive admin panel for product and order management",
  //       "Integrated real-time data synchronization using Firebase Database",
  //       "Implemented state management using Redux for optimal performance",
  //       "Designed responsive UI components following mobile-first principles",
  //       "Incorporated smooth animations and transitions for enhanced user experience",
  //     ],
  //   },
  // },
  // {
  //   id: "builtdesign-blogs",
  //   companyName: "Builtdesign Blogs",
  //   type: "Professional",
  //   category: ["Web Dev", "Full Stack", "UI/UX"],
  //   shortDescription:
  //     "Crafted Builtdesign's vibrant Blogs Website using Netlify CMS and React for engaging content experiences.",
  //   websiteLink: "https://blog.builtdesign.in",
  //   techStack: ["Next.js", "React", "Node.js", "MongoDB", "Typescript"],
  //   startDate: new Date("2022-03-01"),
  //   endDate: new Date("2022-07-01"),
  //   companyLogoImg: "/projects/builtdesign-blogs/logo.png",
  //   pagesInfoArr: [
  //     {
  //       title: "Blog Landing Page",
  //       description:
  //         "Modern and responsive landing page showcasing featured articles",
  //       imgArr: ["/projects/builtdesign-blogs/blog_2.webp"],
  //     },
  //     {
  //       title: "Blog Listing",
  //       description:
  //         "Organized display of all blog posts with search and filtering",
  //       imgArr: ["/projects/builtdesign-blogs/blog_3.webp"],
  //     },
  //     {
  //       title: "Category Navigation",
  //       description: "Intuitive category-based navigation system",
  //       imgArr: ["/projects/builtdesign-blogs/blog_1.webp"],
  //     },
  //     {
  //       title: "Article View",
  //       description:
  //         "Clean and readable article layout with rich media support",
  //       imgArr: [
  //         "/projects/builtdesign-blogs/blog_4.webp",
  //         "/projects/builtdesign-blogs/blog_5.webp",
  //       ],
  //     },
  //   ],
  //   descriptionDetails: {
  //     paragraphs: [
  //       "As part of the Builtdesign platform, I developed a sophisticated blog website that serves as a content hub for the company's thought leadership and industry insights. The project leveraged Next.js and React to create a fast, SEO-friendly platform.",
  //       "The blog platform features a modern, responsive design that prioritizes readability and user engagement. I implemented a robust content management system using Netlify CMS, enabling the content team to easily publish and manage blog posts.",
  //       "The architecture includes server-side rendering for optimal performance and SEO, while MongoDB provides flexible content storage. TypeScript ensures code reliability and maintainability throughout the application.",
  //       "Key features include category-based navigation, search functionality, and a rich text editor for content creation. The platform supports various content types including images, code snippets, and embedded media.",
  //     ],
  //     bullets: [
  //       "Developed a modern blog platform using Next.js and React with TypeScript",
  //       "Implemented Netlify CMS for efficient content management",
  //       "Created a responsive design that prioritizes readability and user engagement",
  //       "Built server-side rendering for optimal performance and SEO",
  //       "Integrated MongoDB for flexible content storage and management",
  //       "Developed category-based navigation and search functionality",
  //       "Implemented rich text editing capabilities for content creation",
  //     ],
  //   },
  // },

  // {
  //   id: "cirql-dashboard",
  //   companyName: "Cirql Dashboard",
  //   type: "Personal",
  //   category: ["Web Dev", "Frontend", "UI/UX"],
  //   shortDescription:
  //     "Created a dashboard project using React and Tailwind CSS, focusing on UI design and routing implementation.",
  //   websiteLink: "https://cirql-ui.namanbarkiya.xyz/",
  //   techStack: ["React", "Tailwind CSS", "Google Auth"],
  //   startDate: new Date("2023-01-01"),
  //   endDate: new Date("2023-02-15"),
  //   companyLogoImg: "/projects/cirql/logo.png",
  //   pagesInfoArr: [
  //     {
  //       title: "Dashboard Home",
  //       description:
  //         "Main dashboard view with analytics widgets and data visualization",
  //       imgArr: ["/projects/cirql/web_1.png", "/projects/cirql/web_2.png"],
  //     },
  //     {
  //       title: "Profile Page",
  //       description:
  //         "User profile management interface with customization options",
  //       imgArr: ["/projects/cirql/web_3.png", "/projects/cirql/web_4.png"],
  //     },
  //   ],
  //   descriptionDetails: {
  //     paragraphs: [
  //       "For the 'Cirql Dashboard' personal, I aimed to enhance my UI design skills and deepen my understanding of routing within a React application.",
  //       "I utilized React and Tailwind CSS to craft an intuitive dashboard interface that provides users with an organized overview of data and functionalities. The UI components were thoughtfully designed to ensure a seamless user experience.",
  //       "Incorporating Google Sign-In Authentication further fortified the project by adding a layer of security and convenience. Users are required to authenticate before accessing certain routes, ensuring the safety of sensitive information.",
  //       "The routing system was meticulously implemented to enable smooth navigation between different sections of the dashboard, simulating real-world use cases.",
  //       "Through this project, I've gained valuable insights into UI/UX design principles and the implementation of secure and efficient routing in React applications.",
  //     ],
  //     bullets: [
  //       "Created a user-friendly dashboard project using React and Tailwind CSS.",
  //       "Implemented Google Sign-In Authentication to ensure secure access to sensitive routes.",
  //       "Designed UI components to provide an intuitive and visually pleasing experience.",
  //       "Focused on implementing a smooth routing system to simulate real-world use cases.",
  //       "Enhanced my skills in UI design, routing, and component architecture.",
  //     ],
  //   },
  // },
  // {
  //   id: "inscript-hindi-typing",
  //   companyName: "Inscript Hindi Typing",
  //   type: "Personal",
  //   category: ["Web Dev", "UI/UX"],
  //   shortDescription:
  //     "Developed a user-friendly website for Inscript Hindi typing, addressing the need for a simple tool for Hindi writers to convey data digitally.",
  //   websiteLink: "https://hindityping.namanbarkiya.xyz",
  //   githubLink: "https://github.com/namanbarkiya/inscript-hindi-keyboard",
  //   techStack: ["HTML 5", "CSS 3", "Javascript"],
  //   startDate: new Date("2022-05-01"),
  //   endDate: new Date("2022-06-15"),
  //   companyLogoImg: "/projects/hindi-keyboard/logo.png",
  //   pagesInfoArr: [
  //     {
  //       title: "Typing Interface",
  //       description: "Minimal and user-friendly Inscript Hindi typing area",
  //       imgArr: ["/projects/hindi-keyboard/web_1.png"],
  //     },
  //     {
  //       title: "Copy and Download the file",
  //       description:
  //         "Export functionality allowing users to copy text or download as a document file",
  //       imgArr: [
  //         "/projects/hindi-keyboard/web_2.png",
  //         "/projects/hindi-keyboard/web_3.png",
  //       ],
  //     },
  //   ],
  //   descriptionDetails: {
  //     paragraphs: [
  //       "The 'Inscript Hindi Typing Website' project emerged from the need to provide a simple and accessible tool for Hindi writers, especially those in digital news and media, who wished to convey data in Hindi.",
  //       "Recognizing the challenges posed by complex software in the market, I set out to create a minimalistic typing area that catered to the needs of a vast community of Hindi typists in India.",
  //       "The project was designed to address the specific requirements of users familiar with the Inscript keyboard layout, mapping English and Hindi alphabets for seamless typing. The intuitive interface allowed users to effortlessly switch between languages, streamlining the process of content creation.",
  //       "Leveraging HTML and CSS, I crafted the website's UI to ensure a user-friendly experience. Additionally, Local Storage was utilized to enable users to save and retrieve their work, enhancing convenience and productivity.",
  //       "The website's focus on user experience and simplicity proved to be a key factor in its popularity among Hindi writers. By offering a tool that reduced the barriers to entry, I contributed to the digital empowerment of Hindi typists who previously faced challenges in conveying their message effectively.",
  //       "This project marked one of my initial forays into web development and highlighted the transformative potential of technology in addressing real-world challenges.",
  //     ],
  //     bullets: [
  //       "Developed a user-friendly website for Inscript Hindi typing.",
  //       "Catered to the needs of Hindi writers in digital news and media.",
  //       "Created a minimalistic and intuitive typing interface for the Inscript keyboard layout.",
  //       "Mapped English and Hindi alphabets to provide a seamless typing experience.",
  //       "Utilized HTML and CSS to design a user-friendly UI.",
  //       "Implemented Local Storage to enable users to save and retrieve their work.",
  //       "Contributed to the digital empowerment of Hindi typists by offering a simple tool.",
  //       "Marked one of my first web development projects, showcasing technology's potential for addressing real-world needs.",
  //     ],
  //   },
  // },
];

export const featuredProjects = Projects.slice(0, 3);
