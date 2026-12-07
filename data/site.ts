// ─────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE. Edit this file, not the components.
//  Content below is taken from Masum_CV.pdf. Anything marked TODO
//  still needs your real information.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Masum Billah",
  firstName: "Masum",
  lastName: "Billah",
  monogram: "MB",
  roles: ["Full-Stack Developer", "Mobile App Developer", "Medical AI Researcher"],
  location: "Dhaka, Bangladesh",
  email: "masumbillah0580@gmail.com",
  photo: "/me.webp",
  cvPath: "/cv.pdf",
  socials: {
    github: "https://github.com/topmasum",
    linkedin: "https://www.linkedin.com/in/masum-billah-6b1813339/",
    codeforces: "https://codeforces.com/profile/Emtiaz08",
    codechef: "https://www.codechef.com/users/emtiaz08",
  },
  about: [
    "I'm a Computer Science & Engineering graduate from Jagannath University, Dhaka, who builds mobile and web applications end to end.",
    "I ship Flutter apps with Firebase, full-stack products with Next.js and ASP.NET Core, and I deploy them with Docker. My undergraduate thesis applies deep learning to detecting coronary artery stenosis in X-ray angiography.",
    "I also have a background in competitive programming, and I'm especially interested in medical AI, productivity tools and AI agents.",
  ],
  stats: [
    { value: "3.84", label: "CGPA out of 4.00" },
    { value: "97.64%", label: "mAP@50 — thesis model" },
    { value: "10+", label: "Industry-level app & web projects", countUp: true },
    { value: "490+", label: "Problems solved (CF + CodeChef)", countUp: true },
  ],
  achievements: [
    { title: "3rd place — WIE Presentation Contest", detail: "" },
    { title: "3rd place — Intra University Programming Contest (IUPC)", detail: "" },
    { title: "University Merit Scholarship", detail: "Awarded for academic results" },
    { title: "Competitive programming", detail: "200+ problems on Codeforces, 290+ on CodeChef (rating 1220)" },
    {
      title: "Flutter App Development — Ostad",
      detail: "Certificate",
      href: "https://ostad.app/share/certificate/c37060-masum-billah",
    },
  ] as { title: string; detail: string; href?: string }[],
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  highlights: string[];
  links: { label: string; href: string }[];
  accent: string; // card glow colour
  images?: string[]; // optional screenshots, e.g. ["/projects/petguardian/1.png"]
  logo?: string; // optional square project logo, e.g. "/projects/netmon/logo.png"
  imageLayout?: "desktop" | "phone"; // "phone" shows screenshots side by side in phone frames
};

export const projects: Project[] = [
  {
    slug: "coronary-stenosis-detection",
    title: "Coronary Stenosis Detection",
    category: "Medical AI · Undergraduate Thesis",
    summary:
      "A lightweight detector that finds coronary artery stenosis in X-ray angiography, pairing YOLO11n with an Enhanced Pseudo-RGB input and a custom MDCA directional attention module.",
    stack: ["Python", "YOLO11", "PyTorch", "OpenCV", "Deep Learning"],
    highlights: [
      "Enhanced Pseudo-RGB input: raw frame, CLAHE with unsharp masking, and black-hat transform as three channels",
      "Custom MDCA directional attention module added to YOLO11n",
      "97.64% mAP@50 on the Mendeley angiographic stenosis dataset (8,233 frames); mean 97.42% ± 0.22 across four random seeds",
      "Ablations: Pseudo-RGB beat raw grayscale and HEC preprocessing on precision, recall and mAP",
      "Reproduced the DCA-YOLOv8 baseline and showed, with a diagnostic script, that its public AICI loss code computes the same value as plain CIoU",
    ],
    links: [], // TODO: add paper / GitHub link when public
    accent: "#5ef2ff",
  },
  {
    slug: "petguardian",
    title: "PetGuardian",
    category: "Full-Stack Web App",
    summary:
      "A pet-care marketplace where owners in Dhaka find verified caregivers, book a walk, visit or stay, chat before booking, and review each other after the job.",
    stack: ["Next.js", "ASP.NET Core", "PostgreSQL", "Supabase", "Docker", "xUnit"],
    highlights: [
      "Layered ASP.NET Core backend (domain, application, data access, API); every non-public endpoint locked by default",
      "Owner, caregiver and admin roles checked on the server for every request",
      "Double bookings made impossible with a PostgreSQL exclusion constraint; all prices calculated server-side",
      "Live chat and notifications through Supabase Realtime",
      "193 unit and integration tests with xUnit; API deployed as a Docker container on Render, frontend on Vercel",
    ],
    links: [
      { label: "Live demo", href: "https://petguardian-black.vercel.app" },
      { label: "GitHub", href: "https://github.com/topmasum/petguardian" },
    ],
    accent: "#8b5cf6",
    logo: "/projects/petguardian/logo.png",
    images: [
      "/projects/petguardian/1-landing.webp",
      "/projects/petguardian/2-my-pets.webp",
      "/projects/petguardian/3-bookings.webp",
      "/projects/petguardian/4-messages.webp",
      "/projects/petguardian/5-caregiver-settings.webp",
    ],
  },
  {
    slug: "pick-pick",
    title: "Pick Pick",
    category: "Client Project · E-commerce",
    summary:
      "An online shop for a clothing brand, built as a mobile app and a website from one Flutter codebase. Customers browse clothes, shoes, belts and caps and order with cash on delivery.",
    stack: ["Flutter", "Dart", "Firebase", "Cloudinary", "Vercel"],
    highlights: [
      "One Flutter codebase for both the mobile app and the website",
      "Shop with promo banners, category filters, search, and products with size and colour variants",
      "Visitors browse freely and only sign in (email or Google) at checkout",
      "Cash-on-delivery orders with different delivery charges inside and outside Dhaka",
      "Admin panel where the owner manages products, stock, banners and customer reviews himself",
      "Sales analytics with monthly totals, orders, items sold and a daily sales chart",
      "Product images stored on Cloudinary; website deployed on Vercel",
    ],
    links: [
      { label: "Live site", href: "https://pickpick-kohl.vercel.app" },
      { label: "GitHub", href: "https://github.com/topmasum/pickpick_ecommerce" },
    ],
    accent: "#ec4899",
    logo: "/projects/pick-pick/logo.png",
    imageLayout: "phone",
    images: [
      "/projects/pick-pick/1-home.webp",
      "/projects/pick-pick/2-shoes.webp",
      "/projects/pick-pick/3-cart.webp",
      "/projects/pick-pick/4-analytics.webp",
      "/projects/pick-pick/5-products.webp",
      "/projects/pick-pick/6-banners.webp",
      "/projects/pick-pick/7-reviews.webp",
    ],
  },
  {
    slug: "pocket-planner",
    title: "Pocket Planner",
    category: "Mobile App · Google Play",
    summary:
      "An expense-tracking app published on Google Play — photograph a receipt and the transaction is logged for you.",
    stack: ["Flutter", "Dart", "Google ML Kit", "fl_chart"],
    highlights: [
      "Published on the Google Play Store under a personal developer account",
      "Receipt scanning with google_mlkit_text_recognition and image_picker",
      "Analytics dashboard built with fl_chart",
      "Search that filters expenses by date, amount and category",
    ],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.masumbillah.expenss_tracker",
      },
    ],
    accent: "#a78bfa",
    logo: "/projects/pocket-planner/logo.png",
    imageLayout: "phone",
    images: [
      "/projects/pocket-planner/1-expenses.webp",
      "/projects/pocket-planner/2-add-expense.webp",
      "/projects/pocket-planner/3-analysis.webp",
    ],
  },
  {
    slug: "motor-shop-manager",
    title: "Motor Shop Manager",
    category: "Flutter POS App",
    summary:
      "A cross-platform point-of-sale app for a motor shop, with a responsive UI for both mobile and web.",
    stack: ["Flutter", "Dart", "Firebase"],
    highlights: [
      "Checkout that bills inventory items and services in the same sale, with discounts and manual price overrides",
      "Role-based access control on Firebase Auth for admin and staff-management features",
      "Soft deletes in Firestore to keep financial records intact",
      "Shareable digital receipts",
    ],
    links: [
      { label: "Live demo", href: "https://motor-shop-manager.web.app" },
      { label: "GitHub", href: "https://github.com/topmasum/Motor-shop-manager-App" },
    ],
    accent: "#38bdf8",
    logo: "/projects/motor-shop-manager/logo.png",
    imageLayout: "phone",
    images: [
      "/projects/motor-shop-manager/1-dashboard.webp",
      "/projects/motor-shop-manager/2-make-sale.webp",
      "/projects/motor-shop-manager/3-current-sale.webp",
      "/projects/motor-shop-manager/4-receipt.webp",
    ],
  },
  {
    slug: "netmon",
    title: "NetMon",
    category: "Full-Stack · Network Monitoring",
    summary:
      "A self-hosted dashboard that watches the devices on your network. When something stops answering, it opens an incident and alerts you on Telegram, Discord or email, and the dashboard updates live.",
    stack: ["Next.js", "ASP.NET Core", "SignalR", "PostgreSQL", "Docker", "xUnit"],
    highlights: [
      "Three kinds of health check per device: ICMP ping, HTTP(S) and TCP port",
      "A device is marked down only after several failed checks in a row, so one dropped packet doesn't trigger an alert",
      "Network map built from each device's uplink: when a switch dies, you get one alert instead of one per device behind it",
      "Subnet scanner with reverse DNS, plus an IP inventory grid for each /24 with a Find-free-IP button",
      "Background worker probes devices in parallel and pushes live snapshots to the browser over SignalR",
      "24-hour availability history aggregated inside PostgreSQL; unit tests with xUnit and CI on GitHub Actions",
      "Tested on a real home network",
    ],
    links: [{ label: "GitHub", href: "https://github.com/topmasum/netmon" }],
    accent: "#3b82f6",
    logo: "/projects/netmon/logo.png",
    images: ["/projects/netmon/overview.png", "/projects/netmon/device-details.png", "/projects/netmon/subnets.png"],
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "C++", "C#", "Dart", "Java", "SQL"] },
  { group: "Frameworks", items: ["Flutter", "Next.js", "ASP.NET Core", "Entity Framework Core"] },
  { group: "Backend & Data", items: ["REST APIs", "PostgreSQL", "Supabase", "Neon", "Firebase"] },
  { group: "DevOps & Testing", items: ["Docker", "Kubernetes", "CI/CD", "Git & GitHub", "xUnit"] },
  { group: "AI & Vision", items: ["Ultralytics YOLO", "PyTorch", "OpenCV", "Google ML Kit"] },
];

export const research = {
  label: "Undergraduate Thesis · Jagannath University · 2026",
  title: "Coronary Artery Stenosis Detection in X-ray Angiography",
  supervisor: "Prof. Dr. Mohammad Nasir Uddin",
  coAuthor: "Tasnim Fairoze Oishy",
  pipeline: [
    { step: "Angiography frame", detail: "Grayscale X-ray input" },
    { step: "Pseudo-RGB", detail: "Raw · CLAHE + USM · Black-hat" },
    { step: "YOLO11n + MDCA", detail: "Directional attention" },
    { step: "Stenosis boxes", detail: "Localised narrowing" },
  ],
  metrics: [
    { value: "97.64%", label: "mAP@50" },
    { value: "97.42 ± 0.22", label: "Mean over 4 seeds" },
    { value: "8,233", label: "Angiography frames" },
  ],
  status: "Journal submission in preparation",
};

export const activities: { role: string; org: string; detail: string; href?: string; tag: string }[] = [
  {
    role: "Executive Member",
    org: "JnU CSE Club",
    detail: "Helped organise departmental events and workshops.",
    tag: "Leadership",
  },
  {
    role: "Content Creator",
    org: "JnU CSE YouTube Channel",
    detail: "Made technical and educational videos for the department's official channel.",
    href: "https://www.youtube.com/@cseJnU",
    tag: "Media",
  },
  {
    role: "Marathon Runner",
    org: "Long-distance running",
    detail: "", // TODO: races you've run, e.g. "Finished the ___ Marathon (42.2 km), 2025"
    tag: "Sport",
  },
];
