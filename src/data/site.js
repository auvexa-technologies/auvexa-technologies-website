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
    tech: ["React", "MERN Stack", "Java", "Spring Boot"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Development",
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
    tech: ["React", "Node.js", "MongoDB", "Java", "Spring Boot", "MySQL"],
  },
  {
    icon: LayoutDashboard,
    title: "Web Application Development",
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
    tech: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Java",
      "Spring Boot",
      "MySQL",
    ],
  },
  {
    icon: Code2,
    title: "API & Payment Integration",
    image: "services/api-payment-integration",
    imageAlt: "API integration and online payment interface",
    overview:
      "Connect your website and applications with external services, APIs and secure online payment gateways.",
    features: [
      "REST API development and integration",
      "Razorpay payment gateway integration",
      "Third-party service connections",
      "Payment verification and transaction handling",
    ],
    benefits: [
      "Connect different systems seamlessly",
      "Make online transactions easier for customers",
      "Reduce manual work through automation",
    ],
    tech: [
      "Node.js",
      "Express.js",
      "Java",
      "Spring Boot",
      "REST APIs",
      "Razorpay",
    ],
  },
  {
    icon: Layers,
    title: "Website Maintenance",
    image: "services/website-maintenance",
    imageAlt: "Website maintenance and performance monitoring",
    overview:
      "Keep your website secure, updated and running smoothly with ongoing technical support and improvements.",
    features: [
      "Bug fixes and technical support",
      "Content and website updates",
      "Performance monitoring and improvements",
      "Backup and security maintenance",
    ],
    benefits: [
      "Keep your website running reliably",
      "Improve website performance and user experience",
      "Get support when technical issues arise",
    ],
    tech: ["React", "Node.js", "MongoDB", "Java", "Spring Boot", "MySQL"],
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
    tech: ["React", "Node.js", "Express", "MongoDB", "Razorpay", "Cloudinary"],
  },
  {
    title: "MediBook",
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
    tech: ["React", "Node.js", "Express", "MongoDB", "Cloudinary", "REST APIs"],
    note: "No live URL available yet.",
  },
  {
    title: "EventBook",
    image: "portfolio/eventbook",
    type: "Event booking system",
    status: "Live demo",
    url: "https://event-booking-tawny.vercel.app/",
    description:
      "An event booking platform designed to help users explore events and manage their event bookings through a digital platform.",
    features: [
      "Event browsing and discovery",
      "Event booking management",
      "User-friendly booking experience",
      "Java-based backend architecture",
    ],
    tech: ["Java", "Spring Boot", "MySQL", "React", "Payment Integration"],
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
    text: "We understand your business, target users and goals. Together, we define the project scope, required features, priorities and timeline before development begins.",
  },
  {
    title: "UI/UX Design",
    text: "We create clear, user-friendly designs and plan the layout and experience of each screen, ensuring the product works smoothly across devices.",
  },
  {
    title: "Development",
    text: "We build the frontend, backend and database using suitable technologies, sharing regular progress updates and gathering your feedback along the way.",
  },
  {
    title: "Testing & Quality Assurance",
    text: "We test functionality, forms, payments, responsiveness and performance across different devices and browsers, fixing issues before launch.",
  },
  {
    title: "Deployment & Launch",
    text: "We prepare the production build, configure hosting and domain settings, deploy the application and provide the necessary project handover.",
  },
  {
    title: "Support & Maintenance",
    text: "After launch, we provide agreed support, bug fixes, updates and improvements to help keep your application reliable as your business grows.",
  },
];


/*
 * FOUNDERS: add real details here when approved. A null link shows a disabled icon.
 * PLACE IMAGE: src/assets/images/team/founder-N.webp (square, 800x800). founder-1 is already added.
 */
const bio = "Focused on building scalable and user-centric digital solutions.";
export const founders = [
  {
    name: "Baskar G",
    badge: "Co-Founder & Developer",
    role: "MERN Stack",
    photo: "team/founder-1",
    bio: "Building intuitive web experiences with a focus on clean design, performance, and seamless user interactions.",
    linkedin: "https://www.linkedin.com/in/baskar-g-dev",
    github: "https://github.com/baskargdev",
    email: `mailto:${EMAIL}`,
  },
  {
    name: "Hari BaBu L",
    badge: "Co-Founder & Developer",
    role: "MERN Stack",
    photo: "team/founder-2",
    bio: "Turning ideas into scalable web applications through modern frontend and backend technologies.",
    linkedin:
      "https://www.linkedin.com/in/haribabuyadav?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    github: "https://github.com/haribabu1133",
    email: `mailto:${EMAIL}`,
  },
  {
    name: "Aravind M",
    badge: "Co-Founder & Developer",
    role: "Java & Spring Boot",
    photo: "team/founder-3",
    bio: "Developing reliable backend systems and robust applications using Java and Spring Boot.",
    linkedin:
      "https://www.linkedin.com/in/aravind-reddy-linkdenin?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    github: "https://github.com/AravindReddy999",
    email: `mailto:${EMAIL}`,
  },
  {
    name: "Avinash M",
    badge: "Co-Founder & Developer",
    role: "Java & Spring Boot",
    photo: "team/founder-4",
    bio: "Engineering efficient software solutions with a focus on database design, API development, and system reliability",
    linkedin:
      "https://www.linkedin.com/in/avinash-m-67445b278?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    github: "https://share.google/jrug1vGwAOv16r7Lk",
    email: `mailto:${EMAIL}`,
  },
];
