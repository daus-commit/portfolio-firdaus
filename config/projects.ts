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
        "Developed an immersive virtual reality educational simulation as my Final Year Project (FYP), tailored specifically to fulfill a client's training requirements for the Islamic Korban ritual.",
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
        "Developed and deployed the official landing website for Beambox Malaysia using the Joomla CMS framework to deliver an impactful, easily maintainable digital web presence.",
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
        "Developed and deployed the official landing website for Barokah Bersatu Enterprise, a civil works and renovation contractor in Shah Alam, using Next.js with full Bahasa Melayu and English support.",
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
        "Developed an open-source Laravel 12 administrative template designed to give developers a secure, feature-rich starting point for modern web applications.",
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
        "Engineered an open-source administrative template utilizing the Yii2 Advanced framework to provide a highly secure and divided tier-based application layout (frontend, backend, common).",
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
        "Designed a professional, large-format event banner for a formal occasion at SRAI D’MYS Seksyen 7, balancing aesthetics with clear informational hierarchy.",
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
        "Developed a frontend-focused Laravel 12 final report web application designed for Malaysian higher education (IPTA/IPTS) students.",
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
];

export const featuredProjects = Projects.slice(0, 3);
