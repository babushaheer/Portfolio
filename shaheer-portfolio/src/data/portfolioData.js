export const portfolioData = {
  profile: {
    name: "Ahammed Shaheer",
    role: "Senior UI Architect & Principal Frontend Engineer",
    tagline:
      "12+ years architecting scalable ReactJS and TypeScript design systems and enterprise portals, now bridging frontend engineering with Generative AI and executive data intelligence.",
    location: "Dubai, UAE (Open to Relocation & Remote)",
    availability: "1 Month Notice",
    email: "babushaheer@gmail.com",
    phone: "+971 50 405 8244",
    linkedin: "https://www.linkedin.com/in/ahammedshaheer/",
    github: "https://github.com", // Add your GitHub profile URL here
    resumePdf: "/AHAMMED_SHAHEER_UI_Architect_CV.pdf",
  },

  stats: [
    { label: "Years Experience", value: "12+" },
    { label: "Enterprise Portals", value: "5+" },
    { label: "UI Efficiency Gain", value: "30%" },
    { label: "AI Certifications", value: "3" },
  ],

  careerJourney: [
    {
      id: "01",
      period: "2024 – Present",
      role: "Senior UI Architect & AI Analyst",
      company: "Wipro Ltd. · Dubai",
      summary:
        "Engineering end-to-end financial intelligence solutions combining automated ETL pipelines, Power BI, and Aleria AI for natural language executive querying.",
      tools: ["Aleria AI", "MS Power BI", "OpenAI API", "Agentic AI", "RAG & Vector DB", "ETL"],
    },
    {
      id: "02",
      period: "2016 – 2023",
      role: "Senior UI Lead & Frontend Architect",
      company: "Wipro Ltd. · Dubai",
      summary:
        "Architected reusable ReactJS component libraries, design systems, and custom BI visualization modules for flagship UAE & Qatar government and logistics portals.",
      tools: ["ReactJS", "Design Systems", "REST APIs", "MicroStrategy SDK", "Figma"],
    },
    {
      id: "03",
      period: "2013 – 2015",
      role: "UI/UX Developer",
      company: "Jconnect Infotech · Bangalore",
      summary:
        "Built responsive single-page and multi-page web applications, translating wireframes into cross-browser interfaces backed by A/B usability testing.",
      tools: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Photoshop", "Wireframing"],
    },
  ],

  projects: [
        {
      id: "fab",
      logos: ["/logos/fab.png"],
      title: "First Abu Dhabi Bank (FAB)",
      subtitle: "Executive Power BI Design System & Aleria AI Intelligence",
      metric: "Board-Level AI Querying",
      category: "AI & Executive BI Design",
      confidential: false, // Safe to show since these are design mockups with sample figures
      liveUrl: "https://bankfab.com",
      media: {
        type: "image",
        src: "/images/fab-global-map-ui.jpg",
        caption: "Global Executive Overview — Interactive Geo-Analytics & KPI Strip",
        gallery: [
          {
            src: "/images/fab-global-map-ui.jpg",
            caption: "Executive Landing View: Global footprint map with quick-glance Revenue, Loans, Cost, NPAT & Deposit cards",
          },
          {
            src: "/images/fab-aleria-architecture.svg",
            caption: "AI Integration Architecture: Automated ETL → Power BI → Aleria AI Natural Language Query Engine",
          },
          {
            src: "/images/fab-kpi-light-ui.jpg",
            caption: "Financial Performance Dashboard: YTD/MTD toggle with Cost/Income, RORAE, NIM, and Risk gauges",
          },
          {
            src: "/images/fab-regional-sunburst-ui.jpg",
            caption: "Regional Revenue Breakdown: Hierarchical sunburst visualization across UAE, MENA, Europe, Asia & Americas",
          },
          {
            src: "/images/fab-dark-sidebar-ui.jpg",
            caption: "CFO Navigation Layout: High-contrast dark left filter rail paired with multi-year deposit & loan analytics",
          },
          {
            src: "/images/fab_aleria.png",
            caption: "Aleria AI Natural Language Executive Query Interface",
          },
        ],
      },
      challenge:
        "Executive leadership needed cohesive, high-clarity Power BI dashboards across global banking divisions plus conversational self-service access to financial metrics via Aleria AI.",
      architecture:
        "Designed modular light and dark executive Power BI UI layouts with custom hierarchical charts, connected via automated ETL pipelines to Aleria AI for natural language prompt querying.",
      impact:
        "Unified executive reporting across regional banking KPIs and enabled board stakeholders to query financial insights using conversational prompts.",
      tags: ["MS Power BI UI/UX", "Aleria AI", "ETL Pipelines", "Executive Dashboards", "Natural Language Querying"],
    },

    {
      id: "nafis",
      logos: ["/logos/mohre.jpg", "/logos/nafis.png"],
      title: "NAFIS (UAE National Employment Portal)",
      subtitle: "Scalable ReactJS Design System & Enterprise Portal",
      metric: "+30% Dev Velocity",
      category: "Government & Enterprise UI",
      confidential: false,
      liveUrl: "https://nafis.gov.ae",
      media: {
        type: "image",
        src: "/images/nafis-design-system.svg",
        caption: "MoHRE & NAFIS Portal Ecosystem — Shared ReactJS Design System",
      },
      challenge:
        "Multiple teams building features across a high-traffic national employment platform risked UI inconsistency, duplicated code, and slower page loads.",
      architecture:
        "Led the frontend design system architecture using ReactJS, establishing a shared library of accessible, reusable UI components and standardized state/API patterns.",
      impact:
        "Improved frontend development efficiency by 30% and accelerated core portal page load performance.",
      tags: ["ReactJS", "Design Systems", "Component Library", "Web Performance", "REST APIs"],
    },
    {
      id: "rta",
      logos: ["/logos/rta.jpg"],
      title: "RTA Dubai (Roads & Transport Authority)",
      subtitle: "Passenger Sentiment Big Data Analytics UI",
      metric: "Real-Time Sentiment BI",
      category: "Data Visualization & GovTech",
      confidential: true,
      liveUrl: "https://rta.ae",
      media: {
        type: "svg",
        src: "/images/rta-sentiment-architecture.svg",
        caption: "Big Data Text-Mining → MicroStrategy Embedding SDK → Custom HTML5/JS Visuals",
      },
      challenge:
        "Data scientists produced massive passenger sentiment and text-mining datasets that were too complex for operational decision-makers to interpret directly.",
      architecture:
        "Partnered with data scientists and product managers to build custom responsive JavaScript/HTML5 charting modules integrated via the MicroStrategy Embedding SDK.",
      impact:
        "Translated raw text-mining and sentiment outputs into intuitive, high-performance web analytics portals.",
      tags: ["JavaScript (ES6+)", "HTML5/CSS3", "MicroStrategy SDK", "Data Visualization", "UX Strategy"],
    },
    {
      id: "qatar-post",
      logos: ["/logos/qatar-post.jpg"],
      title: "Qatar Post",
      subtitle: "National Postal Service Portal Modernization",
      metric: "Unified Portal UI",
      category: "Enterprise Web Platform",
      confidential: false,
      liveUrl: "https://www.qatarpost.qa/",
      media: {
        type: "image",
        src: "/images/qatar-post-preview.png", // Save your Qatar Post screenshot here
        caption: "Qatar Post — Responsive Web Portal & Reusable UI Framework",
      },
      challenge:
        "Legacy frontend templates slowed down feature rollouts and created cross-browser inconsistencies across customer-facing postal workflows.",
      architecture:
        "Standardized frontend engineering practices with modular HTML5, CSS3, JavaScript, and Bootstrap templates built for cross-browser reliability.",
      impact:
        "Significantly cut UI development turnaround times across national postal service modules.",
      tags: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Responsive Design"],
    },
    {
      id: "dubai-trade",
      logos: ["/logos/dubai-trade.jpg"],
      title: "Dubai Trade",
      subtitle: "Digital Trade & Logistics Workflow Automation",
      metric: "National Logistics Scale",
      category: "Logistics & API Integration",
      confidential: false,
      liveUrl: "https://dubaitrade.ae",
      media: {
        type: "image",
        src: "/images/dubai-trade-preview.png", // Save your Dubai Trade screenshot here
        caption: "Dubai Trade — Streamlined Digital Trade & Logistics Interface",
      },
      challenge:
        "Complex multi-step trade and logistics workflows required tight synchronization between backend APIs and intuitive customer-facing forms.",
      architecture:
        "Engineered frontend workflows with RESTful API integrations and leveraged AI-assisted developer tooling to accelerate feature delivery.",
      impact:
        "Streamlined digital trade operations and aligned user interfaces with strict business and stakeholder requirements.",
      tags: ["RESTful APIs", "Frontend Architecture", "AI-Assisted Dev", "Agile/Scrum"],
    },
  ],

  skills: [
    {
      category: "Frontend Architecture",
      items: ["ReactJS & TypeScript", "JavaScript (ES6+)", "Micro-Frontends & Modular Architecture", "Design Systems", "Component Libraries", "Tailwind CSS", "HTML5 / CSS3"],
    },
    {
      category: "Senior Engineering Practice",
      items: ["State Management (Redux / Context)", "Web Performance & Core Web Vitals", "WCAG Accessibility", "Unit & E2E Testing (Jest / Playwright)", "RESTful APIs", "CI/CD"],
    },
    {
      category: "Generative AI & Intelligent Systems",
      items: ["Aleria AI", "Agentic AI", "OpenAI API", "Prompt Engineering", "RAG & Vector DB", "Natural Language UI"],
    },
    {
      category: "Leadership, Data & BI",
      items: ["Technical Leadership & Stakeholder Alignment", "Microsoft Power BI", "MicroStrategy SDK", "ETL Pipelines", "Executive Dashboards", "Docker & Kubernetes Basics", "Figma", "Git / GitHub"],
    },
  ],

  certifications: [
    {
      title: "AI A-Z: Agentic AI, Gen AI, Prompt Engineering and RL",
      credentialId: "UC-08a42a02-0ffa-448d-9f2e-f0ce6f7a21ec",
      skills: ["Agentic AI", "Generative AI", "Prompt Engineering", "Reinforcement Learning"],
    },
    {
      title: "Generative AI Architectures with LLM, Prompt, RAG, Vector DB",
      credentialId: "UC-35eb3a34-d43e-4516-a178-9a084252db22",
      skills: ["RAG", "Vector Databases", "LLM Architecture"],
    },
    {
      title: "AI-900 / AI-901 Azure AI Fundamentals",
      credentialId: "UC-4a89f34c-a9f7-415c-a01b-02d5e38ef12f",
      skills: ["Microsoft Azure AI", "Machine Learning", "NLP", "Computer Vision"],
    },
  ],

  education: {
    degree: "B.E. in Computer Science and Programming",
    institution: "Anna University, Chennai, India",
    period: "2008 – 2012",
  },
};
