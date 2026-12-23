import ElevateThumbnail from "../assets/thumbnails/elevate.png";
import ZentraThumbnail from "../assets/zentraImages/room.png";
import SmartEdLabsThumbnail from "../assets/thumbnails/Smartedlab_thumbnail.png";
import AmataThumbnail from "../assets/thumbnails/Amata.png";
import Newsart24Thumbnail from "../assets/thumbnails/Newsart24_thumbnail.jpg";
import NourishedThumbnail from "../assets/thumbnails/Naurish_thumbnail.png";
import PitcsThumbnail from "../assets/thumbnails/Pitcs_thumb.png";
import TravelumThumbnail from "../assets/thumbnails/Travelum_thumbnail.png";
import SocialNotachThumbnail from "../assets/thumbnails/socialnotch.png";
import PhoneNestThumbnail from "../assets/thumbnails/Phonenest_thumbnail.png";

export const CREAM = "#EAE4D5";
export const ORANGE = "#E8400C";
export const GREEN = "#10B981";
export const BLUE = "#3B82F6";
export const PURPLE = "#8B5CF6";
export const PINK = "#EC4899";
export const CYAN = "#06B6D4";

export const PRODUCTS = [
    {
    id: "fitbharat",
    name: "FitBharat",
    hook: "Indian-First Health, Nutrition & AI Fitness Ecosystem Live on Google Play.",
    desc: "A production health and wellness ecosystem combining a 6-slot Indian meal planner, guided workouts, daily habit tracking (steps, water, sleep), an internal admin CMS, and a context-aware AI Health Coach with voice ask.",
    stack: [
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Next.js 15",
      "Tailwind CSS v4",
      "Firebase FCM",
      "Brevo",
    ],
    accent: "#10B981", // Emerald green brand accent
    badge: "LIVE ON GOOGLE PLAY",
    mockup: { src: "/fitbharat_thumbnail.jpg" }, // Public folder reference
    liveUrl: "https://play.google.com/store/apps/details?id=com.fitbharat.zikrabyte&hl=en_IN",
  },
  {
    id: "smartedlabs",
    name: "SmartEdLabs",
    hook: "Enterprise Multi-Tenant EdTech & AI Learning Platform.",
    desc: "An enterprise-grade educational ecosystem bridging institutional administration, tutors, coaching academies, and students across 5 integrated micro-services. Features multimodal Groq AI voice tutor, automated LSRW diagnostics, and dynamic Google Meet orchestration.",
    stack: [
      "Next.js 16",
      "TypeScript",
      "Node.js",
      "MongoDB Atlas",
      "AWS S3",
      "Groq AI",
      "Google Meet",
    ],
    accent: ORANGE,
    mockup: { src: SmartEdLabsThumbnail },
  },
  {
    id: "amata",
    name: "Amata Pure Living",
    hook: "Full-Stack D2C Organic E-Commerce & Automated Logistics Ecosystem.",
    desc: "An enterprise-grade Turborepo monorepo for artisanal Vedic A2 Ghee and Ayurvedic wellness. Features automated Shiprocket courier booking, volumetric BoxModel optimization, Razorpay cryptographic payments, and dynamic Playwright PDF invoicing.",
    stack: [
      "Turborepo",
      "Next.js 15",
      "TypeScript",
      "Node.js",
      "Shiprocket",
      "Razorpay",
      "Playwright",
      "MongoDB",
    ],
    accent: "#D97706",
    mockup: { src: AmataThumbnail },
  },
  {
    id: "newsart24",
    name: "NewsART24",
    hook: "Enterprise Multilingual Digital Journalism & Editorial Platform.",
    desc: "A production pnpm monorepo news publication serving real-time verified journalism in Kannada and English across 31 districts. Features a Next.js 15 SSR reader portal, newsroom TipTap CMS, canvas image cropper, programmatic ad engine, and automated Google 2026 SEO indexing.",
    stack: [
      "Next.js 15",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "AWS S3",
      "TipTap",
      "Tailwind CSS",
    ],
    accent: "#EA580C",
    mockup: { src: Newsart24Thumbnail },
  },
  {
    id: "nourished",
    name: "Nourished",
    hook: "Healthy meals for every child.",
    desc: "A smart food delivery platform where parents order nutritious meals for their children. Delivery partners verify deliveries using QR code scanning for a secure handoff.",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "QR Code",
    ],
    accent: GREEN,
    mockup: { src: NourishedThumbnail },
  },
  {
    id: "pitcs",
    name: "PITCS",
    hook: "Empowering businesses through technology.",
    desc: "A corporate website showcasing IT consulting, staffing, and digital transformation services with smooth animations, responsive layouts, and modern UI experiences.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind",
      "Framer Motion",
      "GSAP",
    ],
    accent: BLUE,
    mockup: { src: PitcsThumbnail },
  },
  {
    id: "Travelum",
    name: "Travelum",
    hook: "Discover stories beyond destinations.",
    desc: "A travel blogging platform featuring destination guides, travel stories, and inspiring content with responsive design, SEO optimization, and a modern reading experience.",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Tailwind",
    ],
    accent: PURPLE,
    mockup: { src: TravelumThumbnail },
  },
  {
    id: "socialnotch",
    name: "Social Notch",
    hook: "Creating unforgettable celebrations.",
    desc: "An event management platform for corporate events, weddings, and social gatherings with engaging animations, interactive sections, and responsive design.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind",
      "Framer Motion",
      "GSAP",
    ],
    accent: PINK,
    mockup: { src: SocialNotachThumbnail },
  },
  {
    id: "phonenest",
    name: "PhoneNest",
    hook: "Trusted mobile repair solutions.",
    desc: "A service platform for smartphone repairs, device diagnostics, and customer support with service booking, responsive UI, and streamlined user journeys.",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Tailwind",
    ],
    accent: CYAN,
    mockup: { src: PhoneNestThumbnail },
  },
];
