const projects = {
  jobportal: {
    id: "jobportal",
    title: "Job Portal (New Zealand)",
    subtitle: "Full-Featured Hiring Platform • Next.js + Laravel + Claude AI",
    category: ["fullstack", "backend", "ai"],
    categoryLabel: "Full Stack & AI",
    company: "BM Coder",
    period: "2026 – Present",
    liveUrl: "https://jobsite.ashishmishra.co.nz/",
    badge: "Production • New Zealand",
    icon: "fa-briefcase",
    accent: "#38bdf8",
    description:
      "Developed a New Zealand-based job portal using Next.js and Laravel, connecting employers with job seekers through a scalable hiring workflow. Integrated Claude AI into the engineering pipeline for automated error detection, fixes, and daily development reporting.",
    highlights: [
      "Architected RESTful Laravel backend APIs paired with a fast SSR/CSR Next.js frontend.",
      "Implemented employer job posting, advanced candidate search filters, application pipelines, and secure user authentication.",
      "Embedded Claude AI into the development workflow to automatically detect/fix bugs and generate daily dev reports."
    ],
    tech: ["Next.js", "Laravel", "PHP", "MySQL", "REST API", "Claude AI"],
    features: [
      { icon: "fa-search", title: "Smart Job Discovery", text: "Fast filtered search connecting New Zealand employers with verified candidates." },
      { icon: "fa-shield-alt", title: "Secure Authentication", text: "Role-separated employer and candidate auth with protected API endpoints." },
      { icon: "fa-file-signature", title: "Application Pipeline", text: "End-to-end job posting, resume submission, and candidate status tracking." },
      { icon: "fa-robot", title: "Claude AI DevOps", text: "Automated error detection, resolution suggestions, and daily team visibility reports." },
      { icon: "fa-bolt", title: "Next.js + Laravel", text: "Decoupled high-speed frontend backed by clean Laravel service architecture." },
      { icon: "fa-database", title: "Indexed Queries", text: "Optimized relational schema for high-volume job listings and searches." }
    ],
    galleryImages: []
  },

  livingstyles: {
    id: "livingstyles",
    title: "The Living Styles",
    subtitle: "Premium Shopify E-Commerce Storefront • New Zealand",
    category: ["ecommerce"],
    categoryLabel: "E-Commerce",
    company: "BM Coder",
    period: "2026 – Present",
    liveUrl: "https://thelivingstyles.co.nz/",
    badge: "Live Shopify Store",
    icon: "fa-store",
    accent: "#10b981",
    description:
      "Worked on a New Zealand e-commerce storefront offering premium cookware, kitchenware, bakeware, knives, and home essentials. Managed product catalogues, shopping workflows, checkout journeys, and Klaviyo email marketing automation.",
    highlights: [
      "Managed Shopify product catalogues, collections, product listings, and rich storefront content.",
      "Enhanced shopping workflows including product discovery, promotional offers, cart interactions, and checkout journeys.",
      "Configured Klaviyo email marketing campaigns and automated customer engagement flows."
    ],
    tech: ["Shopify", "Klaviyo", "E-Commerce", "Liquid", "Catalogue Ops", "CRO"],
    features: [
      { icon: "fa-boxes", title: "Catalogue & Collections", text: "Structured multi-category merchandising for cookware, bakeware, and home essentials." },
      { icon: "fa-shopping-bag", title: "Conversion Workflows", text: "Streamlined product discovery, cart drawer, promotional rules, and checkout flow." },
      { icon: "fa-envelope-open-text", title: "Klaviyo Automation", text: "Targeted email marketing flows, promotional blasts, and lifecycle campaigns." },
      { icon: "fa-tags", title: "Promotional Offers", text: "Dynamic discounting and seasonal campaign setup to lift average order value." },
      { icon: "fa-mobile-alt", title: "Storefront UX", text: "Polished product presentation tailored for New Zealand shoppers across devices." }
    ],
    galleryImages: []
  },

  hrmart: {
    id: "hrmart",
    title: "HR Mart",
    subtitle: "Multi-Role E-Commerce APIs, Razorpay & AI Automation",
    category: ["backend", "ecommerce", "ai"],
    categoryLabel: "Backend & AI",
    company: "Softnoesis Pvt. Ltd.",
    period: "2024 – 2025",
    liveUrl: "https://hrmart.co.in/",
    badge: "AI + Payments",
    icon: "fa-layer-group",
    accent: "#ff4d29",
    description:
      "Built and maintained backend modules and REST APIs for three distinct user roles (Vendor, Agent, Super Admin) on an e-commerce platform serving mobile-app customers, featuring Razorpay payments and Gemini + Groq AI automation.",
    highlights: [
      "Designed secure role-based API authentication and granular permissions across Vendor, Agent, and Super Admin.",
      "Integrated Razorpay for end-to-end online payment processing and vendor product sale transaction flows.",
      "Implemented Gemini AI and Groq AI to automate product-approval workflows and auto-generate product descriptions."
    ],
    tech: ["PHP", "Laravel", "REST API", "Razorpay", "Gemini AI", "Groq AI"],
    features: [
      { icon: "fa-users-cog", title: "3-Tier Role Architecture", text: "Dedicated modules and API permissions for Vendor, Agent, and Super Admin roles." },
      { icon: "fa-credit-card", title: "Razorpay Payments", text: "End-to-end payment gateway integration with webhook verification and order sync." },
      { icon: "fa-brain", title: "Gemini & Groq AI", text: "Automated product approval scoring and AI-generated product descriptions." },
      { icon: "fa-mobile-alt", title: "Mobile-First APIs", text: "High-throughput REST endpoints powering customer mobile applications." },
      { icon: "fa-shield-alt", title: "RBAC Security", text: "Token-authenticated routes with strict middleware permission enforcement." },
      { icon: "fa-tachometer-alt", title: "Faster Onboarding", text: "Cut manual product review effort and sped up vendor catalog launches." }
    ],
    galleryImages: ["hrmart.png", "hrmart2.png", "hrmart3.png"]
  },

  okasproperty: {
    id: "okasproperty",
    title: "Okas Property Group",
    subtitle: "Australian Real Estate Platform • React.js + Node.js",
    category: ["fullstack", "backend"],
    categoryLabel: "Full Stack",
    company: "Softnoesis Pvt. Ltd.",
    period: "2024 – 2025",
    liveUrl: "https://okasre.com.au/",
    badge: "Australia Real Estate",
    icon: "fa-building",
    accent: "#60a5fa",
    description:
      "Built a responsive React.js frontend and Node.js RESTful API for a live Australian real estate platform, delivering property listings, advanced multi-criteria search filters, and interactive maps used by buyers daily.",
    highlights: [
      "Engineered responsive React.js UI components with advanced search filters and interactive map views.",
      "Designed and built a Node.js & Express REST API managing property listings, client inquiries, and real-time retrieval.",
      "Optimized payload delivery and query indexing for fast daily browsing across desktop and mobile."
    ],
    tech: ["React.js", "Node.js", "Express.js", "REST API", "Maps API", "MongoDB"],
    features: [
      { icon: "fa-map-marked-alt", title: "Interactive Maps", text: "Location-aware property exploration with dynamic map pins and previews." },
      { icon: "fa-sliders-h", title: "Advanced Search Filters", text: "Instant filtering by suburb, price band, property type, and amenities." },
      { icon: "fa-server", title: "Node.js REST API", text: "Scalable Express backend handling listings, inquiries, and user actions." },
      { icon: "fa-bolt", title: "Real-Time Retrieval", text: "Fast API responses supporting prospective buyers searching daily." },
      { icon: "fa-laptop-code", title: "Responsive React UI", text: "Clean component architecture built with Hooks and Context API." }
    ],
    galleryImages: ["okas.png", "okas2.png", "okas3.png"]
  },

  talin: {
    id: "talin",
    title: "Talin",
    subtitle: "Modular Custom WordPress Website • ACF & Custom Post Types",
    category: ["wordpress"],
    categoryLabel: "WordPress & CMS",
    company: "Softnoesis Pvt. Ltd.",
    period: "2024 – 2025",
    liveUrl: "https://talin.co.in/",
    badge: "Custom WordPress",
    icon: "fa-cubes",
    accent: "#a855f7",
    description:
      "Built a custom, modular WordPress website for Talin where every section can be added, removed, or rearranged independently. Powered by Advanced Custom Fields (ACF) and Custom Post Types for zero-code client updates.",
    highlights: [
      "Architected reusable modular sections using Advanced Custom Fields (ACF) for complete admin control.",
      "Structured content with Custom Post Types and custom taxonomies for clean scalability.",
      "Delivered a fully responsive, SEO-friendly, high-speed WordPress theme across all viewports."
    ],
    tech: ["WordPress", "ACF", "Custom Theme", "Custom Post Types", "PHP", "SEO"],
    features: [
      { icon: "fa-th-large", title: "Modular Page Builder", text: "Sections can be added, removed, or reordered directly from WordPress admin." },
      { icon: "fa-edit", title: "100% Dynamic via ACF", text: "Non-technical editors update text, media, and layouts without touching code." },
      { icon: "fa-folder-tree", title: "Custom Post Types", text: "Cleanly organized content architecture with custom taxonomies and categories." },
      { icon: "fa-rocket", title: "Speed & SEO Focused", text: "Lightweight markup, semantic headings, and fast page load performance." },
      { icon: "fa-mobile-alt", title: "Cross-Device Responsive", text: "Pixel-accurate layouts across mobile, tablet, and desktop screens." }
    ],
    galleryImages: []
  },

  shakebug: {
    id: "shakebug",
    title: "Shakebug",
    subtitle: "Bug & Crash Reporting SaaS Backend • CodeIgniter 3",
    category: ["backend"],
    categoryLabel: "Backend & SaaS",
    company: "Softnoesis Pvt. Ltd.",
    period: "2024 – 2025",
    liveUrl: "https://www.shakebug.com/",
    badge: "SaaS Platform",
    icon: "fa-bug",
    accent: "#f59e0b",
    description:
      "Independently built the entire backend of Shakebug, a bug and crash reporting SaaS platform for mobile and web apps, from the ground up using PHP (CodeIgniter 3), including database architecture, REST APIs, and admin dashboard.",
    highlights: [
      "Designed the complete relational database schema from scratch for crash logs, apps, teams, and issues.",
      "Built high-reliability REST APIs ingesting mobile and web SDK bug/crash payloads.",
      "Developed the admin dashboard powering issue tracking, lifecycle management, and team workflows."
    ],
    tech: ["PHP", "CodeIgniter 3", "MySQL", "REST API", "SaaS", "Admin Panel"],
    features: [
      { icon: "fa-database", title: "From-Scratch Schema", text: "Normalized MySQL architecture tailored for high-volume crash telemetry." },
      { icon: "fa-plug", title: "SDK Ingestion APIs", text: "Secure REST endpoints capturing real-time bug reports and stack traces." },
      { icon: "fa-tasks", title: "Issue Lifecycle", text: "Status tracking, severity filtering, and team assignment workflows." },
      { icon: "fa-user-lock", title: "Team Access Control", text: "Multi-project workspace permissions for product and QA teams." },
      { icon: "fa-bell", title: "Alert Workflows", text: "Automated email notifications on critical crash reports and status updates." }
    ],
    galleryImages: ["shakebug.png", "shakebug2.png", "shakebug3.png"]
  },

  globalmusicjunction: {
    id: "globalmusicjunction",
    title: "Global Music Junction",
    subtitle: "Enterprise Music Distribution & AWS Automation Platform",
    category: ["backend", "fullstack"],
    categoryLabel: "Backend & Cloud",
    company: "Production Project",
    period: "2024",
    liveUrl: "https://www.globalmusicjunction.com/",
    badge: "AWS + Media",
    icon: "fa-music",
    accent: "#ec4899",
    description:
      "Music distribution platform featuring vendor track uploads, multi-stage admin approvals, and AWS cloud automation for seamless media processing and catalog management.",
    highlights: [
      "Built secure vendor upload pipelines integrated with AWS cloud storage and automated asset workflows.",
      "Implemented admin review and approval queues for music catalog governance.",
      "Streamlined metadata management for artists, labels, and distribution partners."
    ],
    tech: ["PHP", "AWS", "MySQL", "Admin Panel", "Media Pipeline"],
    features: [
      { icon: "fa-cloud-upload-alt", title: "AWS Media Automation", text: "Automated cloud storage handling for large audio assets and artwork." },
      { icon: "fa-check-double", title: "Approval Workflows", text: "Structured vendor submission and admin moderation queues." },
      { icon: "fa-music", title: "Catalog Management", text: "Track metadata, licensing status, and release scheduling tools." },
      { icon: "fa-shield-alt", title: "Role Permissions", text: "Controlled access across label vendors, reviewers, and super admins." }
    ],
    galleryImages: ["gmj.png", "gmj2.png", "gmj3.png"]
  },

  reservemytable: {
    id: "reservemytable",
    title: "Reserve My Table (RMT)",
    subtitle: "Real-Time Restaurant Reservation System • Laravel",
    category: ["backend", "fullstack"],
    categoryLabel: "Backend & SaaS",
    company: "Production Project",
    period: "2024",
    liveUrl: "https://www.reservemytable.com.au/",
    badge: "Australia Hospitality",
    icon: "fa-utensils",
    accent: "#f97316",
    description:
      "Laravel-based restaurant reservation system with real-time seat blocking, availability management, and an interactive restaurant control panel built for Australian venues.",
    highlights: [
      "Engineered conflict-free seat blocking and live table availability calculations in Laravel.",
      "Built restaurant manager dashboards for floor seating, time slots, and reservation confirmations.",
      "Added automated customer booking alerts and optimized high-concurrency SQL queries."
    ],
    tech: ["Laravel", "PHP", "MySQL", "Real-Time Booking", "REST API"],
    features: [
      { icon: "fa-chair", title: "Seat Blocking Engine", text: "Prevents double-bookings with real-time slot and table capacity locks." },
      { icon: "fa-clock", title: "Live Availability", text: "Instant dining slot lookup across party sizes and peak hours." },
      { icon: "fa-store-alt", title: "Venue Dashboard", text: "Complete admin panel for hosts to manage walk-ins and reservations." },
      { icon: "fa-bell", title: "Instant Alerts", text: "Automated booking confirmations and reminder notifications." }
    ],
    galleryImages: ["reservemytable1.png", "reseerve2.png", "reservemy3.png"]
  },

  flowkar: {
    id: "flowkar",
    title: "Flowkar",
    subtitle: "Custom WordPress Social Media Management Platform",
    category: ["wordpress", "fullstack"],
    categoryLabel: "WordPress & CMS",
    company: "Production Project",
    period: "2024",
    liveUrl: "https://wp.flowkar.com/",
    badge: "Custom WP Plugin",
    icon: "fa-share-alt",
    accent: "#8b5cf6",
    description:
      "Custom WordPress-based social media scheduling and automation platform built for creators and brands with custom plugins, ACF workflows, and social API integrations.",
    highlights: [
      "Developed custom WordPress plugins extending core capabilities into a creator SaaS portal.",
      "Integrated social media scheduling APIs for automated multi-channel publishing.",
      "Structured SEO-friendly landing pages and dynamic creator dashboards using ACF."
    ],
    tech: ["WordPress", "Custom Plugins", "ACF", "Social APIs", "PHP"],
    features: [
      { icon: "fa-calendar-check", title: "Post Scheduling", text: "Queue and automate social posts across connected creator accounts." },
      { icon: "fa-plug", title: "Custom WP Plugins", text: "Purpose-built plugin architecture for dashboards and API webhooks." },
      { icon: "fa-user-circle", title: "Creator Workspace", text: "Intuitive content management experience inside a custom WordPress shell." },
      { icon: "fa-chart-line", title: "SEO Architecture", text: "Clean permalinks, metadata optimization, and fast asset delivery." }
    ],
    galleryImages: ["flowkar.png", "flowkar2.png", "flowkar3png.png"]
  },

  indiamea: {
    id: "indiamea",
    title: "IndiaMEA",
    subtitle: "Apostille & Visa Document Processing Platform",
    category: ["backend", "fullstack"],
    categoryLabel: "Backend",
    company: "Production Project",
    period: "2024",
    liveUrl: "https://www.indiamea.in/",
    badge: "Logistics & Tracking",
    icon: "fa-passport",
    accent: "#06b6d4",
    description:
      "Document attestation, apostille, and visa processing platform with real-time application status tracking, courier logistics API integration, and admin verification workflows.",
    highlights: [
      "Integrated third-party courier and logistics APIs for real-time document transit tracking.",
      "Built multi-step admin verification and customer status notification pipelines.",
      "Ensured secure document handling and clear milestone visibility for applicants."
    ],
    tech: ["PHP", "Tracking API", "Logistics Integration", "MySQL"],
    features: [
      { icon: "fa-file-alt", title: "Live Document Tracking", text: "Applicants monitor attestation and visa milestones in real time." },
      { icon: "fa-shipping-fast", title: "Courier API Sync", text: "Automated pickup and delivery tracking via logistics partner APIs." },
      { icon: "fa-user-check", title: "Verification Queue", text: "Admin approval stages ensuring compliance at every processing step." },
      { icon: "fa-lock", title: "Secure Handling", text: "Protected document records and controlled access workflows." }
    ],
    galleryImages: ["indiamea.png", "indaimea1.png", "indiamea3.png"]
  },

  sarawanspices: {
    id: "sarawanspices",
    title: "Sarawanspices",
    subtitle: "Australian Grocery E-Commerce Platform • CodeIgniter 3",
    category: ["ecommerce", "backend"],
    categoryLabel: "E-Commerce",
    company: "Production Project",
    period: "2024",
    liveUrl: "https://www.sarawanspices.com.au/",
    badge: "Australia eCommerce",
    icon: "fa-shopping-cart",
    accent: "#22c55e",
    description:
      "Full-featured Indian grocery e-commerce platform serving customers in Australia, engineered in CodeIgniter 3 with catalog management, cart flows, online payment gateways, and order fulfillment.",
    highlights: [
      "Built catalog, category filtering, cart state, and streamlined checkout flows in CodeIgniter 3.",
      "Integrated secure online payment processing and automated order confirmation flows.",
      "Delivered an operations admin panel for inventory, pricing, and dispatch management."
    ],
    tech: ["CodeIgniter 3", "PHP", "MySQL", "Payment Gateway", "eCommerce"],
    features: [
      { icon: "fa-box-open", title: "Inventory & Catalog", text: "Manage thousands of grocery SKUs, variants, and pricing tiers." },
      { icon: "fa-shopping-cart", title: "Cart & Checkout", text: "Smooth shopping cart persistence and multi-step checkout experience." },
      { icon: "fa-credit-card", title: "Online Payments", text: "Verified payment gateway transactions with instant order updates." },
      { icon: "fa-clipboard-list", title: "Order Fulfillment", text: "Admin tracking from order placement through dispatch." }
    ],
    galleryImages: ["sarawan1.jpeg", "sarawan2.jpeg", "sarawan.jpeg"]
  },

  tailorapp: {
    id: "tailorapp",
    title: "Tailor Management App",
    subtitle: "Order, Measurement & Worker Workflow System • Laravel",
    category: ["backend"],
    categoryLabel: "Backend",
    company: "Production Project",
    period: "2024",
    liveUrl: "",
    badge: "Laravel ERP",
    icon: "fa-cut",
    accent: "#f43f5e",
    description:
      "Laravel-based backend system and REST APIs for managing custom tailoring orders, repeat customer garment measurements, worker task assignments, stitching progress, and final delivery.",
    highlights: [
      "Structured customer measurement profiles and multi-garment order workflows in Laravel.",
      "Built role-based access control (Admin, Manager, Tailor/Worker) with task assignment APIs.",
      "Indexed MySQL queries for fast order search and production status reporting."
    ],
    tech: ["Laravel", "REST API", "MySQL", "RBAC", "Order Tracking"],
    features: [
      { icon: "fa-ruler-combined", title: "Measurement Profiles", text: "Reusable garment specs stored per customer for rapid repeat orders." },
      { icon: "fa-users-cog", title: "Worker Assignments", text: "Allocate stitching tasks across tailors and balance workshop load." },
      { icon: "fa-sync-alt", title: "Stage Tracking", text: "Live garment status from cutting and stitching to quality check." },
      { icon: "fa-truck", title: "Delivery Lifecycle", text: "Track due dates, customer notifications, and completed handovers." }
    ],
    galleryImages: ["taillor1.png", "tailor2.png", "tailor3.png"]
  }
};
