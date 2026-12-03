import {
  Globe,
  ShoppingCart,
  Code2,
  LayoutDashboard,
  Rocket,
  Store,
  Building2,
  Layers,
} from "lucide-react";

export const EMAIL = "auvexa.technologies@gmail.com";

import { idFromPath } from "../lib/scrollToSection";

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/solutions", label: "Solutions" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/technologies", label: "Technologies" },
  { to: "/process", label: "Our Process" },
  { to: "/team", label: "Our Team" },
  { to: "/contact", label: "Contact" },
];

export const sectionIds = navLinks.map((l) => idFromPath(l.to));

/*
 * IMAGES: every `image` value below is a file name inside src/assets/images/ (without extension).
 * To add a picture, save it with that exact name in that folder, e.g.
 *   src/assets/images/services/website-development.webp
 * No code changes needed. See src/assets/images/README.md for the full list and sizes.
 */
export const services = [
  {
    icon: Globe,
    title: "Website Development",
    // PLACE IMAGE: src/assets/images/services/website-development.webp (desktop and mobile website design, 1320x600)
    image: "services/website-development",
    imageAlt: "Desktop and mobile website design",
    overview:
      "Fast, responsive websites that present your business clearly and give visitors an easy way to get in touch.",
    features: [
      "Responsive layouts for phones, tablets and desktops",
      "Semantic, search-friendly page structure",
      "Content sections that are easy to update",
      "Performance-minded builds",
    ],
    benefits: [
      "A credible first impression for new customers",
      "Information that is easy to find and understand",
      "A foundation you can extend as the business grows",
    ],
    tech: ["React", "Tailwind CSS", "JavaScript", "Vite"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Development",
    // PLACE IMAGE: src/assets/images/services/ecommerce-development.webp (online shopping storefront, 1320x600)
    image: "services/ecommerce-development",
    imageAlt: "Online shopping storefront",
    overview:
      "Online stores that let customers browse, search and pay without friction, and let you manage your catalogue.",
    features: [
      "Product browsing and search",
      "Category filtering",
      "Online payments with Razorpay",
      "Product image uploads with Cloudinary",
    ],
    benefits: [
      "Sell directly to customers on your own platform",
      "A smoother path from product page to payment",
      "A catalogue you can manage yourself",
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
  },
  {
    icon: Code2,
    title: "Custom Software Development",
    // PLACE IMAGE: src/assets/images/services/custom-software.webp (laptop with software/code interface, 1320x600)
    image: "services/custom-software",
    imageAlt: "Laptop showing a software and code interface",
    overview:
      "Software shaped around how your business actually works, replacing manual steps and scattered spreadsheets.",
    features: [
      "Requirements mapped to your real workflow",
      "Role-based access for different users",
      "Reports and data views",
      "APIs to connect with other tools",
    ],
    benefits: [
      "Less repetitive manual work",
      "Software that fits your process, not the other way round",
      "A maintainable codebase you own",
    ],
    tech: ["Java", "Spring Boot", "MySQL", "Node.js"],
  },
  {
    icon: LayoutDashboard,
    title: "Web Application Development",
    // PLACE IMAGE: src/assets/images/services/web-application.webp (business application dashboard, 1320x600)
    image: "services/web-application",
    imageAlt: "Business web application dashboard",
    overview:
      "Interactive web applications with accounts, dashboards and workflows, built to work in any modern browser.",
    features: [
      "User authentication and accounts",
      "Dashboards tailored to each role",
      "REST APIs and database design",
      "Forms, tables and booking-style workflows",
    ],
    benefits: [
      "Tools your team and customers can use from anywhere",
      "One system instead of several disconnected ones",
      "Room to add features as needs change",
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "MySQL"],
  },
];

export const solutions = [
  {
    icon: Rocket,
    title: "Startup solutions",
    // PLACE IMAGE: src/assets/images/solutions/startup-solutions.webp (startup launch / product development, 1320x600)
    image: "solutions/startup-solutions",
    imageAlt: "Startup product launch and development",
    text: "Launch a first version quickly, validate it with real users and keep the codebase ready for what comes next.",
    points: [
      "MVP planning and scoping",
      "Web apps built to iterate on",
      "Clean architecture for future features",
    ],
  },
  {
    icon: Building2,
    title: "Small business digital transformation",
    // PLACE IMAGE: src/assets/images/solutions/small-business.webp (business analytics / dashboard, 1320x600)
    image: "solutions/small-business",
    imageAlt: "Business analytics dashboard",
    text: "Move everyday work such as enquiries, bookings and records from paper and spreadsheets into reliable digital tools.",
    points: [
      "Professional business websites",
      "Online enquiry and booking flows",
      "Simple internal tools",
    ],
  },
  {
    icon: Store,
    title: "E-commerce solutions",
    // PLACE IMAGE: src/assets/images/solutions/ecommerce-solutions.webp (online store and shopping, 1320x600)
    image: "solutions/ecommerce-solutions",
    imageAlt: "Online store and shopping",
    text: "Open or upgrade an online store with a catalogue, search, filtering and payment handling that customers can trust.",
    points: [
      "Storefront and catalogue management",
      "Razorpay payment integration",
      "Cloudinary image handling",
    ],
  },
  {
    icon: LayoutDashboard,
    title: "Business management applications",
    // PLACE IMAGE: src/assets/images/solutions/business-management.webp (business management dashboard, 1320x600)
    image: "solutions/business-management",
    imageAlt: "Business management dashboard",
    text: "Applications for managing customers, appointments, inventory or tasks, with dashboards suited to each role.",
    points: [
      "Role-based dashboards",
      "Record and appointment management",
      "Reporting views",
    ],
  },
  {
    icon: Layers,
    title: "Custom web platforms",
    // PLACE IMAGE: src/assets/images/solutions/custom-platforms.webp (custom software / web application interface, 1320x600)
    image: "solutions/custom-platforms",
    imageAlt: "Custom web platform interface",
    text: "When off-the-shelf tools do not fit, we design a platform around your users, your data and your rules.",
    points: [
      "Tailored workflows",
      "API and database design",
      "Integration with existing tools",
    ],
  },
];

export const projects = [
  {
    title: "NovaCart",
    // PLACE IMAGE: src/assets/images/portfolio/novacart.webp (real screenshot, 1280x720)
    image: "portfolio/novacart",
    type: "E-commerce website",
    status: "Live demo",
    url: "https://nova-cart-ruby.vercel.app/",
    description:
      "An e-commerce storefront with product browsing, search and category filtering, payments through Razorpay and image uploads through Cloudinary.",
    features: [
      "Product browsing and search",
      "Category filtering",
      "Razorpay payment integration",
      "Cloudinary image uploads",
    ],
    tech: ["Razorpay", "Cloudinary"],
  },
  {
    title: "MediBook",
    // PLACE IMAGE: src/assets/images/portfolio/medibook.webp (real screenshot, 1280x720)
    image: "portfolio/medibook",
    type: "Doctor appointment booking system",
    status: "Project build",
    description:
      "A booking system where patients arrange appointments and doctors manage them, each from their own dashboard.",
    features: [
      "Patient dashboard",
      "Doctor dashboard",
      "Appointment management",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB"],
    note: "No live URL available yet.",
  },
  {
    title: "LifePilot AI",
    // PLACE IMAGE: src/assets/images/portfolio/lifepilot-ai.webp (concept visual or screenshot, 1280x720)
    image: "portfolio/lifepilot-ai",
    type: "Personal AI assistant",
    status: "Concept",
    description:
      "A concept for a personal assistant that brings planning, tracking and note summarising into one place.",
    features: [
      "Daily planner",
      "Goal tracker",
      "Study planner",
      "Expense tracker",
      "AI notes summarizer",
    ],
    tech: [],
    note: "Concept stage. Not deployed.",
  },
];

export const techCategories = [
  {
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  },
  { title: "Backend", items: ["Node.js", "Express.js", "Java", "Spring Boot"] },
  { title: "Database", items: ["MongoDB", "MySQL"] },
  { title: "Tools", items: ["Git", "GitHub", "Postman", "Vite"] },
];

export const allTech = techCategories.flatMap((c) => c.items);

export const processSteps = [
  {
    title: "Discovery & Planning",
    text: "We learn about your business, your users and your goals, then agree on scope, features and priorities before anything is built.",
  },
  {
    title: "UI/UX Design",
    text: "We shape the structure, layout and look of each screen so the product is clear to use on every device.",
  },
  {
    title: "Development",
    text: "We build the frontend, backend and database in focused steps, sharing progress so you can give feedback early.",
  },
  {
    title: "Testing & Quality Assurance",
    text: "We test features, forms, payments and layouts across devices and browsers, and fix issues before launch.",
  },
  {
    title: "Deployment",
    text: "We prepare the production build, configure hosting and launch the product with the setup documented.",
  },
  {
    title: "Support & Maintenance",
    text: "After launch we help with fixes, updates and improvements so the product keeps working as your needs change.",
  },
];

/*
 * FOUNDERS: add real details here when approved. A null link shows a disabled icon.
 * PLACE IMAGE: src/assets/images/team/founder-N.webp (square, 800x800). founder-1 is already added.
 */
const bio = "Focused on building scalable and user-centric digital solutions.";
export const founders = [
  {
    name: "Baskar",
    badge: "Developer",
    role: "MERN Stack",
    photo: "team/founder-1",
    bio: "Building intuitive web experiences with a focus on clean design, performance, and seamless user interactions.",
    linkedin: "https://www.linkedin.com/in/baskar-g-dev",
    github: "https://github.com/baskargdev",
    email: `mailto:${EMAIL}`,
  },
  {
    name: "Hari",
    badge: "Developer",
    role: "MERN Stack",
    photo: "team/founder-2",
    bio: "Turning ideas into scalable web applications through modern frontend and backend technologies.",
    linkedin:
      "https://www.linkedin.com/in/haribabuyadav?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    github: "https://github.com/haribabu1133",
    email: `mailto:${EMAIL}`,
  },
  {
    name: "Aravind",
    badge: "Developer",
    role: "Java & Spring Boot",
    photo: "team/founder-3",
    bio: "Developing reliable backend systems and robust applications using Java and Spring Boot.",
    linkedin:
      "https://www.linkedin.com/in/aravind-reddy-linkdenin?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    github: "https://github.com/AravindReddy999",
    email: `mailto:${EMAIL}`,
  },
  {
    name: "Avinash",
    badge: "Developer",
    role: "Java & Spring Boot",
    photo: "team/founder-4",
    bio: "Engineering efficient software solutions with a focus on database design, API development, and system reliability",
    linkedin: null,
    github: null,
    email: `mailto:${EMAIL}`,
  },
];
