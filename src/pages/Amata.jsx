import { useRef, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { usePageTransition } from "../components/PageTransition";

// Assets
import amataThumbnail from "../assets/thumbnails/Amata.png";
import amataBilonaCraft from "../assets/amata/amata_bilona_craft.jpg";
import amataPureFarms from "../assets/amata/amata_pure_farms.jpg";
import amataFarmFresh from "../assets/amata/amata_farm_fresh.jpg";
import amataProductRange from "../assets/amata/amata_product_range.jpg";
import amataStorefrontMockup from "../assets/amata/amata_storefront.jpg";
import amataPdpMockup from "../assets/amata/amata_pdp.jpg";
import amataAdminMockup from "../assets/amata/amata_admin.jpg";
import amataLogisticsMockup from "../assets/amata/amata_logistics.jpg";
import newsart24Portal from "../assets/newsart24/newsart24_portal.jpg";

const CREAM = "#EAE4D5";
const AMBER = "#D97706";
const WARM_GOLD = "#F59E0B";
const E = [0.16, 1, 0.3, 1];

function useFade(margin = "-60px") {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin });
  return { ref, inView };
}

function Label({ children, color = `${AMBER}95` }) {
  return (
    <p
      className="text-[10px] tracking-[0.4em] uppercase mb-4"
      style={{
        color,
        fontWeight: 400,
        fontFamily: "'Geist', sans-serif",
      }}>
      {children}
    </p>
  );
}

function SectionHeading({ children }) {
  return (
    <h2
      className="leading-tight mb-6"
      style={{
        fontFamily: "'Barlow Condensed', sans-serif",
        fontWeight: 800,
        fontSize: "clamp(2rem, 4.5vw, 3.8rem)",
        letterSpacing: "-0.02em",
        textTransform: "uppercase",
        color: CREAM,
      }}>
      {children}
    </h2>
  );
}

function Body({ children, className = "" }) {
  return (
    <p
      className={`leading-loose max-w-[62ch] ${className}`}
      style={{
        fontFamily: "'Geist', sans-serif",
        fontWeight: 300,
        fontSize: "0.98rem",
        color: "rgba(234,228,213,0.6)",
      }}>
      {children}
    </p>
  );
}

function Fade({ children, delay = 0, className = "" }) {
  const { ref, inView } = useFade();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: E, delay }}
      className={className}>
      {children}
    </motion.div>
  );
}

function Rule() {
  const { ref, inView } = useFade();
  return (
    <motion.div
      ref={ref}
      initial={{ scaleX: 0 }}
      animate={inView ? { scaleX: 1 } : {}}
      transition={{ duration: 1.0, ease: E }}
      className="h-px origin-left my-16 sm:my-24 mx-6 sm:mx-10 lg:mx-20"
      style={{ background: "rgba(255,255,255,0.07)" }}
    />
  );
}

function MetricCard({ value, label, subtext, delay = 0 }) {
  return (
    <Fade delay={delay} className="h-full">
      <div
        className="h-full p-6 sm:p-8 rounded-sm relative overflow-hidden group transition-all duration-500 hover:border-white/20"
        style={{
          background: "linear-gradient(145deg, #121212 0%, #0d0d0d 100%)",
          border: "1px solid rgba(255,255,255,0.07)",
        }}>
        <div
          className="absolute top-0 right-0 w-32 h-32 pointer-events-none transition-opacity duration-700 opacity-0 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle at top right, ${AMBER}25, transparent 70%)`,
          }}
        />
        <div
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2.8rem, 4.5vw, 4.2rem)",
            lineHeight: 0.9,
            color: WARM_GOLD,
            letterSpacing: "-0.02em",
          }}>
          {value}
        </div>
        <p
          className="mt-4 text-xs font-medium tracking-[0.1em] uppercase text-white/90"
          style={{ fontFamily: "'Geist', sans-serif" }}>
          {label}
        </p>
        <p
          className="mt-2 text-[12px] font-light leading-relaxed text-white/45"
          style={{ fontFamily: "'Geist', sans-serif" }}>
          {subtext}
        </p>
      </div>
    </Fade>
  );
}

export default function Amata() {
  const { navigateWithTransition } = usePageTransition();
  const [activeTab, setActiveTab] = useState(0);

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);

  const modules = [
    {
      id: "bilona-craft",
      name: "Vedic Bilona Craft",
      sub: "apps/client · Brand Storytelling",
      badge: "Time-Honored Bilona Method",
      img: amataBilonaCraft,
      caption:
        "Traditionally Crafted, Naturally Nourishing: Authentic Bi-Directional Wooden Bilona Method",
      headline: "Traditionally Crafted, Naturally Nourishing",
      tagline:
        "Made using the time-honored Bilona method from the milk of free-grazing Gir cows.",
      description:
        "Engineering an authentic Vedic narrative directly into the Next.js storefront. Rather than treating ghee as a generic commodity, the platform educates customers on the ancient bi-directional wooden bilona churning process that preserves live probiotic enzymes, butyric acid, and natural golden graininess.",
      features: [
        {
          title: "Time-Honored Bilona Churning",
          desc: "Step-by-step visual storytelling illustrating whole curd churning vs. industrial chemical cream separation.",
        },
        {
          title: "Rich in Essential Nutrients",
          desc: "Concentrated levels of CLA, Omega-3, Omega-9, and fat-soluble vitamins (A, D, E, K) highlighted in nutritional specs.",
        },
        {
          title: "Natural Immunity Support",
          desc: "Antioxidant-dense formulation fostering systemic cellular health and holistic Ayurvedic Ojas.",
        },
        {
          title: "Optimal Digestive Health",
          desc: "Naturally high in butyric acid to nourish the intestinal mucosal lining and facilitate smooth assimilation.",
        },
      ],
    },
    {
      id: "pure-farms",
      name: "Where Purity Begins",
      sub: "Ethical Pastures · Farm Origin",
      badge: "Regenerative Agriculture",
      img: amataPureFarms,
      caption:
        "Where Purity Begins: Free-Grazing Indigenous Gir Cows, Chemical-Free Fodder & Ethical Pastures",
      headline: "Where Purity Begins",
      tagline:
        "Naturally grown, ethically cared for, and sustainably produced.",
      description:
        "Bridging the gap between rural farms and urban consumers through batch-traceable agricultural transparency. Amata's platform communicates pasture soil health, unconfined cow grazing, and chemical-free practices to substantiate premium D2C positioning.",
      features: [
        {
          title: "Sustainable & Regenerative Farming",
          desc: "Closed-loop organic ecosystem utilizing natural cow manure compost to replenish micro-nutrients in soil.",
        },
        {
          title: "Free-Grazing Gir (Bos Indicus) Cows",
          desc: "Cows graze unconfined under natural sunlight across pesticide-free pastures with round-the-clock freshwater access.",
        },
        {
          title: "100% Chemical-Free Practices",
          desc: "Zero synthetic hormones (rBGH), zero prophylactic antibiotics, and zero chemical pesticide residues.",
        },
        {
          title: "Eco-Friendly & Natural Ethos",
          desc: "Calf-first milking philosophy ensuring young calves nurse fully before any milk harvesting takes place.",
        },
      ],
    },
    {
      id: "farm-fresh",
      name: "Pure Goodness",
      sub: "Single-Origin · Jar Presentation",
      badge: "100% Pure A2 Gir Cow",
      img: amataFarmFresh,
      caption:
        "Pure Goodness from Our Farms: Granular Danedar A2 Ghee with Artisanal Glass & Jute Packaging",
      headline: "Pure Goodness from Our Farms",
      tagline:
        "Authentic A2 Gir Cow Ghee, traditionally crafted for a healthier, more natural lifestyle.",
      description:
        "Single-origin product integrity highlighted through granular macro photography and glass packaging specs. The storefront emphasizes that every jar is slow-simmered, hand-poured, and wrapped in natural jute cord to prevent light-induced oxidation.",
      features: [
        {
          title: "Authentic A2 Gir Cow Milk",
          desc: "Exclusively contains A2 beta-casein protein, eliminating lactose bloating and digestive discomfort.",
        },
        {
          title: "100% Natural & Untampered Purity",
          desc: "Lab-tested for zero adulteration, synthetic preservatives, palm oil, or artificial yellow color additives.",
        },
        {
          title: "Danedar Golden Grain",
          desc: "Authentic granular consistency achieved through natural slow cooling in traditional clay and brass vessels.",
        },
        {
          title: "Food-Safe Glass & Jute Preservation",
          desc: "Packaged in food-grade recyclables with natural jute string seals to completely eliminate microplastic contact.",
        },
      ],
    },
    {
      id: "product-range",
      name: "Farm-Fresh Range",
      sub: "apps/client · Multi-Variant D2C",
      badge: "Artisanal Product Catalog",
      img: amataProductRange,
      caption:
        "Explore Our Farm-Fresh Products: A2 Cultured Ghee, Bilona Ghee, Raw Milk & Farm Essentials",
      headline: "Explore Our Farm-Fresh Products",
      tagline:
        "A collection of natural, traditional, and healthy products from our farms.",
      description:
        "The complete D2C product catalog engine. Multi-variant pricing, gift bundle builder, subscription model readiness, and lightning-fast Next.js 15 App Router checkout flow.",
      features: [
        {
          title: "Artisanal Ghee Varietals (Cultured & Bilona)",
          desc: "Catalog architecture supporting multiple fermentation styles, volume options (250ml, 500ml, 1000ml), and real-time inventory.",
        },
        {
          title: "Farm-Fresh Milk & Organic Produce",
          desc: "Extensible schema designed to manage cold-chain fresh milk delivery and seasonal farm harvest essentials.",
        },
        {
          title: "Curated Gift Combos & Bundles",
          desc: "Back-office bundle builder mapping products into festive gift boxes with dynamic price deductions.",
        },
        {
          title: "Optimized Checkout & Shiprocket Dispatch",
          desc: "Integrated Razorpay payment bridge and automated BoxModel dimension calculation for instant courier dispatch.",
        },
      ],
    },
  ];

  const brandBanners = [
    {
      id: "bilona",
      title: "Traditionally Crafted, Naturally Nourishing",
      subtitle: "Time-Honored Bilona Method from Free-Grazing Gir Cows",
      badge: "Vedic Bilona Process",
      image: amataBilonaCraft,
      highlights: ["Bilona Process", "Rich in Nutrients", "Supports Immunity", "Good for Digestion"],
      tabIndex: 0,
    },
    {
      id: "farms",
      title: "Where Purity Begins",
      subtitle: "Sustainable Organic Pastures & Unconfined Gir Cows",
      badge: "Our Farms & Ethical Heritage",
      image: amataPureFarms,
      highlights: ["Sustainable Farming", "Free-Grazing Cows", "Chemical-Free Practices", "Eco-Friendly & Natural"],
      tabIndex: 1,
    },
    {
      id: "goodness",
      title: "Pure Goodness from Our Farms",
      subtitle: "Authentic A2 Gir Cow Ghee in Artisanal Jute-Wrapped Glass",
      badge: "Single-Origin A2 Purity",
      image: amataFarmFresh,
      highlights: ["A2 Gir Cow", "Natural & Pure", "No Preservatives", "Danedar Golden Grain"],
      tabIndex: 2,
    },
    {
      id: "range",
      title: "Explore Our Farm-Fresh Products",
      subtitle: "Full Artisanal Range: Cultured Ghee, Raw Milk & Farm Essentials",
      badge: "Farm-Fresh D2C Range",
      image: amataProductRange,
      highlights: ["A2 Desi Cow Cultured Ghee", "A2 Gir Cow Bilona Ghee", "Raw A2 Milk", "Farm Essentials"],
      tabIndex: 3,
    },
  ];

  const schemas = [
    { name: "User", desc: "Customer profiles, auth credentials, saved shipping addresses" },
    { name: "Admin", desc: "Store operations staff, role definitions, access permissions" },
    { name: "Product", desc: "Base product details, Ayurvedic narrative, multi-variant arrays" },
    { name: "ComboProduct", desc: "Cross-product gift bundles, mapped variants, bundle discounts" },
    { name: "Box", desc: "Packaging boxes (L × W × H, weight bounds) for Shiprocket mapping" },
    { name: "Cart", desc: "Persistent MongoDB cart linked to customer ID with item variants" },
    { name: "Address", desc: "Structured shipping destinations (Home/Work) with landmark & PIN" },
    { name: "Order", desc: "Items, Razorpay payment tokens, GST splits, embedded Shipment AWB" },
    { name: "Coupon", desc: "Discount promo codes with min-cart limits and validity gates" },
    { name: "Review", desc: "Customer star ratings, text feedback, attached photo proofs" },
    { name: "Blog", desc: "TipTap rich HTML articles, slug generator, SEO meta title & desc" },
    { name: "OTP", desc: "Expiring TTL records for secure passwordless email authentication" },
  ];

  const techStack = [
    {
      category: "Monorepo & Harness",
      items: [
        "Turborepo",
        "pnpm Workspaces",
        "Pipeline Caching",
        "Shared TypeScript Config",
        "Unified ESLint Rules",
      ],
    },
    {
      category: "Frontend Storefront",
      items: [
        "Next.js 15+ (App Router)",
        "React 19",
        "TypeScript",
        "Tailwind CSS",
        "Zustand State",
        "TanStack React Query",
        "Embla Carousel",
      ],
    },
    {
      category: "Admin & Design System",
      items: [
        "Next.js 15+ Admin Portal",
        "Shared @workspace/ui",
        "Radix UI Primitives",
        "TanStack Table",
        "TipTap Rich Text CMS",
        "Sonner Toasts",
      ],
    },
    {
      category: "Backend REST API",
      items: [
        "Node.js",
        "Express.js",
        "TypeScript",
        "Dual-Tier JWT Auth",
        "Helmet Security",
        "Express Rate Limit",
        "Zod Validation",
      ],
    },
    {
      category: "Database & Pipelines",
      items: [
        "MongoDB Atlas",
        "Mongoose ODM",
        "$dateTrunc Aggregations",
        "Connection Pooling",
        "Indexed Query Paths",
      ],
    },
    {
      category: "Cloud, Logistics & Payments",
      items: [
        "Shiprocket API v2 (AWB & Tracking)",
        "Razorpay SDK (HMAC SHA256)",
        "Playwright Headless Chromium (PDF)",
        "Brevo API (Transactional OTP)",
        "AWS S3 Cloud Storage",
      ],
    },
  ];

  return (
    <div
      className="min-h-screen w-full bg-[#0a0a0a] relative selection:bg-[#D97706] selection:text-white"
      style={{ fontFamily: "'Geist', sans-serif", color: CREAM }}>
      
      {/* External Web Fonts */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&family=Geist:wght@200;300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
      />

      {/* ── TOP STICKY NAVIGATION ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 sm:px-10 lg:px-20 py-4 sm:py-5 transition-all duration-300"
        style={{
          background: "rgba(10,10,10,0.85)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}>
        <button
          onClick={() => navigateWithTransition("/")}
          className="group flex items-center gap-3 text-[10px] tracking-[0.3em] uppercase py-2 px-4 rounded-full transition-all duration-300"
          style={{
            fontWeight: 400,
            color: CREAM,
            border: "1px solid rgba(255,255,255,0.12)",
            background: "rgba(255,255,255,0.03)",
          }}>
          <motion.span
            className="inline-block"
            whileHover={{ x: -3 }}
            transition={{ duration: 0.2 }}>
            ←
          </motion.span>
          Studio Archive
        </button>

        <div className="flex items-center gap-3">
          <span
            className="hidden sm:inline-block text-[9px] tracking-[0.35em] uppercase px-3 py-1 rounded-full"
            style={{
              background: `${AMBER}15`,
              color: WARM_GOLD,
              border: `1px solid ${AMBER}35`,
            }}>
            Turborepo Monorepo
          </span>
          <span
            className="text-[10px] tracking-[0.3em] uppercase"
            style={{ color: `${WARM_GOLD}90`, fontWeight: 400 }}>
            Amata Pure Living / Case Study
          </span>
        </div>
      </nav>

      {/* ── HERO SECTION ── */}
      <section
        ref={containerRef}
        className="relative px-6 sm:px-10 lg:px-20 pt-28 sm:pt-36 lg:pt-44 pb-16 sm:pb-20 overflow-hidden w-full">
        
        {/* Ambient Warm Glow Backdrop */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] pointer-events-none opacity-20"
          style={{
            background: `radial-gradient(circle at 50% 10%, ${AMBER} 0%, transparent 65%)`,
          }}
        />

        <div className="relative z-10 w-full">
          
          {/* Metadata pill row */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: E, delay: 0.1 }}
            className="flex flex-wrap items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <span
              className="text-[9px] tracking-[0.35em] uppercase px-3 py-1.5 rounded-full"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.09)",
                color: "rgba(234,228,213,0.7)",
              }}>
              D2C Organic Foods & Ayurveda
            </span>
            <span
              className="text-[9px] tracking-[0.35em] uppercase px-3 py-1.5 rounded-full"
              style={{
                background: `${AMBER}15`,
                border: `1px solid ${AMBER}30`,
                color: WARM_GOLD,
              }}>
              Next.js 15 App Router + Turborepo
            </span>
            <span
              className="text-[9px] tracking-[0.35em] uppercase px-3 py-1.5 rounded-full"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.09)",
                color: "rgba(234,228,213,0.7)",
              }}>
              Shiprocket & Razorpay
            </span>
          </motion.div>

          {/* Main Title */}
          <div className="overflow-hidden mb-6">
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.0, ease: E, delay: 0.15 }}
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(3.8rem, 12vw, 11rem)",
                lineHeight: 0.86,
                letterSpacing: "-0.03em",
                textTransform: "uppercase",
                color: CREAM,
              }}>
              Amata Pure Living
            </motion.h1>
          </div>

          {/* Subtitle / Hook */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: E, delay: 0.3 }}
            className="text-lg sm:text-2xl font-light leading-relaxed max-w-3xl mb-10 text-white/80"
            style={{ fontFamily: "'Geist', sans-serif" }}>
            An enterprise-grade, monorepo-based D2C e-commerce platform and automated fulfillment
            engine engineered for artisanal Vedic A2 Gir Cow Ghee and Ayurvedic wellness.
          </motion.p>

          {/* Project Meta Details Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: E, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 pb-10 border-t border-b border-white/10"
            style={{ fontFamily: "'Geist', sans-serif" }}>
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-white/35 mb-2">Role</p>
              <p className="text-sm sm:text-base font-normal text-white/90">Lead Full-Stack Architect</p>
              <p className="text-xs text-white/50">& Core Developer</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-white/35 mb-2">Architecture</p>
              <p className="text-sm sm:text-base font-normal text-white/90">Turborepo Monorepo</p>
              <p className="text-xs text-white/50">Next.js 15 + Express API</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-white/35 mb-2">Domain</p>
              <p className="text-sm sm:text-base font-normal text-white/90">Artisanal Organic Foods</p>
              <p className="text-xs text-white/50">Vedic A2 Ghee & Wellness</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-white/35 mb-2">Core Services</p>
              <p className="text-sm sm:text-base font-normal text-white/90">Shiprocket + Razorpay</p>
              <p className="text-xs text-white/50">AWS S3 + Playwright PDF</p>
            </div>
          </motion.div>
        </div>

        {/* Hero Showcase Mockup with Scroll Zoom */}
        <div className="w-full mt-14 sm:mt-20">
          <motion.div
            className="relative rounded-sm overflow-hidden"
            style={{
              scale: heroScale,
              opacity: heroOpacity,
              aspectRatio: "16/9",
              border: "1px solid rgba(255,255,255,0.08)",
              background: "linear-gradient(135deg, #111 0%, #080808 100%)",
              boxShadow: `0 30px 100px -20px ${AMBER}20`,
            }}>
            <img
              src={amataThumbnail}
              alt="Amata Pure Living Platform Showcase"
              className="w-full h-full object-contain p-6 sm:p-12 lg:p-16"
            />
            {/* Corner Badge */}
            <div className="absolute bottom-5 right-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-[9px] tracking-[0.25em] uppercase text-white/60">
                Monorepo Storefront & Operations Core
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── QUANTITATIVE METRICS BAR ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-12 sm:py-16 bg-[#080808] border-y border-white/5 w-full">
        <div className="w-full">
          <Label color={WARM_GOLD}>Key Results & Portfolio Impact</Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 mt-6">
            <MetricCard
              value="99.9%"
              label="Payment Accuracy"
              subtext="Server-side HMAC SHA256 cryptographic verification eliminating fake orders."
              delay={0}
            />
            <MetricCard
              value="100%"
              label="Automated Fulfillment"
              subtext="Automatic AWB generation, shipping labels, and Shiprocket dispatch on payment."
              delay={0.06}
            />
            <MetricCard
              value="Sub-2s"
              label="Server-Side Rendering"
              subtext="Next.js 15 App Router streaming and image CDN delivering top Lighthouse scores."
              delay={0.12}
            />
            <MetricCard
              value="Zero"
              label="Manual Invoicing"
              subtext="Pixel-perfect GST invoices rendered dynamically using headless Playwright Chromium."
              delay={0.18}
            />
            <MetricCard
              value="12"
              label="Modular Schemas"
              subtext="Structured MongoDB database models covering users, boxes, combos & orders."
              delay={0.24}
            />
          </div>
        </div>
      </section>

      {/* ── EXECUTIVE SUMMARY & THE VISION ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-20 sm:py-28 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-4">
            <Label color={WARM_GOLD}>Executive Summary</Label>
            <SectionHeading>
              Artisanal Ayurvedic Storytelling Meets High-Throughput E-Commerce.
            </SectionHeading>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-6">
            <Body className="text-base sm:text-lg">
              <strong className="text-white font-medium">Amata Pure Living</strong> is a production-grade,
              end-to-end e-commerce platform built to power a premium artisanal food and wellness brand.
              Traditional e-commerce platforms often fail organic food businesses by treating high-trust,
              educational products like standard commodities.
            </Body>
            <Body>
              Amata was engineered to combine <strong className="text-white font-normal">rich Ayurvedic storytelling, batch transparency, dynamic bundling, and automated supply chain logistics</strong>.
              From passwordless OTP authentication and dynamic multi-variant pricing to automated Shiprocket box dimension calculation, AWB generation, real-time tracking, and automated GST invoice generation, every layer was designed for scale and customer trust.
            </Body>
          </div>
        </div>
      </section>

      <Rule />

      {/* ── TURBOREPO MONOREPO ARCHITECTURE ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-16 sm:py-24 w-full">
        <div className="mb-14">
          <Label color={WARM_GOLD}>Turborepo Monorepo Harness</Label>
          <SectionHeading>Modular Separation with Shared Design Tokens</SectionHeading>
          <p className="text-white/50 text-sm font-light max-w-2xl">
            An enterprise-grade Turborepo monorepo managed with pnpm workspaces, establishing strict
            modularity, shared TypeScript contracts, and unified UI styling across all portals.
          </p>
        </div>

        <Fade>
          <div
            className="p-6 sm:p-10 lg:p-12 rounded-sm relative overflow-hidden"
            style={{
              background: "linear-gradient(145deg, #0e0e0e 0%, #080808 100%)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}>
            
            {/* Monorepo Apps Row */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                <span className="text-[10px] tracking-[0.3em] uppercase text-white/50 font-medium">
                  Applications Layer (apps/)
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    name: "Customer Storefront",
                    path: "apps/client",
                    desc: "Next.js 15 App Router, SSR/CSR, Ayurvedic storytelling, OTP auth, Razorpay",
                  },
                  {
                    name: "Operations Admin",
                    path: "apps/admin",
                    desc: "Next.js 15 portal, sales analytics, product variants, combo builder, TanStack table",
                  },
                  {
                    name: "Backend Core API",
                    path: "apps/api",
                    desc: "Node.js / Express / TypeScript REST API, dual JWT auth, Shiprocket, Playwright",
                  },
                  {
                    name: "Shared Design System",
                    path: "packages/ui",
                    desc: "Tailwind CSS + Radix UI component library ensuring identical brand tokens across apps",
                  },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="p-5 rounded-sm transition-all duration-300 hover:border-amber-500/40"
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}>
                    <p className="text-sm font-medium text-white/90">{item.name}</p>
                    <p className="text-[10px] font-mono text-amber-400/90 my-1">{item.path}</p>
                    <p className="text-[11px] font-light text-white/40 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Connecting Flow Arrows */}
            <div className="flex justify-center items-center py-4">
              <div className="flex items-center gap-2 text-xs text-amber-500/70 font-mono tracking-widest uppercase">
                <span>↓</span>
                <span className="text-[10px] tracking-[0.25em]">Automated Supply Chain & Micro-Integrations</span>
                <span>↓</span>
              </div>
            </div>

            {/* Cloud and External Integrations */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[10px] tracking-[0.3em] uppercase text-white/50 font-medium">
                  Integrations & Infrastructure Core
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {[
                  {
                    title: "Shiprocket API",
                    tag: "Logistics",
                    desc: "BoxModel dimension calculation, AWB generation, real-time tracking webhooks",
                  },
                  {
                    title: "Razorpay SDK",
                    tag: "Payments",
                    desc: "Server-side HMAC SHA256 cryptographic verification & stock updates",
                  },
                  {
                    title: "Playwright Chromium",
                    tag: "Invoicing",
                    desc: "Dynamic server-side pixel-perfect PDF GST tax invoice generation",
                  },
                  {
                    title: "Brevo API",
                    tag: "Email & OTP",
                    desc: "Transactional OTP delivery and real-time customer shipment updates",
                  },
                  {
                    title: "AWS S3 Cloud",
                    tag: "Media CDN",
                    desc: "Multer stream handler with collision-proof salt paths & CDN headers",
                  },
                ].map((cloud) => (
                  <div
                    key={cloud.title}
                    className="p-4 rounded-sm"
                    style={{
                      background: "rgba(255,255,255,0.015)",
                      border: "1px solid rgba(255,255,255,0.05)",
                    }}>
                    <p className="text-xs font-medium text-white/90">{cloud.title}</p>
                    <p className="text-[10px] font-mono text-emerald-400/80 my-1">{cloud.tag}</p>
                    <p className="text-[10px] font-light text-white/40 leading-relaxed">
                      {cloud.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Fade>
      </section>

      <Rule />

      {/* ── INTERACTIVE MODULE EXPLORER (4 ARTISANAL BRAND PILLARS) ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-16 sm:py-24 w-full">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <Label color={WARM_GOLD}>Full-Stack Ecosystem & Brand Identity</Label>
            <SectionHeading>Artisanal Brand Storytelling & Production Modules</SectionHeading>
          </div>
          <p className="text-xs font-light text-white/45 max-w-md">
            Click across the four pillars below to inspect how traditional Vedic craftsmanship, ethical farm origin, and single-origin purity are brought to life through the D2C platform.
          </p>
        </div>

        {/* Tab navigation pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {modules.map((m, idx) => (
            <button
              key={m.id}
              onClick={() => setActiveTab(idx)}
              className="px-5 py-3 rounded-full text-xs tracking-[0.15em] uppercase whitespace-nowrap transition-all duration-300"
              style={{
                fontFamily: "'Geist', sans-serif",
                fontWeight: activeTab === idx ? 500 : 300,
                background:
                  activeTab === idx ? AMBER : "rgba(255,255,255,0.03)",
                color: activeTab === idx ? "#0a0a0a" : "rgba(234,228,213,0.6)",
                border:
                  activeTab === idx
                    ? `1px solid ${AMBER}`
                    : "1px solid rgba(255,255,255,0.08)",
              }}>
              {m.name}
            </button>
          ))}
        </div>

        {/* Active Module Showcase Panel */}
        <div
          className="rounded-sm overflow-hidden w-full"
          style={{
            background: "linear-gradient(135deg, #0e0e0e 0%, #090909 100%)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 w-full">
            
            {/* Left side: Information and Feature Checklist */}
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="text-[9px] tracking-[0.3em] uppercase px-3 py-1 rounded-full"
                    style={{
                      background: `${AMBER}18`,
                      color: WARM_GOLD,
                      border: `1px solid ${AMBER}35`,
                    }}>
                    {modules[activeTab].badge}
                  </span>
                  <span className="text-[11px] font-mono text-white/40">
                    {modules[activeTab].sub}
                  </span>
                </div>

                <h3
                  className="mb-2"
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 800,
                    fontSize: "clamp(2rem, 3.5vw, 3rem)",
                    lineHeight: 0.95,
                    textTransform: "uppercase",
                    color: CREAM,
                  }}>
                  {modules[activeTab].headline}
                </h3>

                <p className="text-xs text-amber-400/90 font-medium tracking-wide mb-5">
                  {modules[activeTab].tagline}
                </p>

                <p className="text-sm font-light text-white/60 leading-relaxed mb-8">
                  {modules[activeTab].description}
                </p>

                <div className="space-y-4 pt-4 border-t border-white/5">
                  {modules[activeTab].features.map((feat) => (
                    <div key={feat.title} className="flex items-start gap-3">
                      <span className="text-amber-500 text-xs mt-0.5">✦</span>
                      <div>
                        <p className="text-xs font-medium text-white/90">{feat.title}</p>
                        <p className="text-xs font-light text-white/45 leading-relaxed mt-0.5">
                          {feat.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-white/5 flex items-center justify-between text-xs text-white/30">
                <span>Production Brand Asset</span>
                <span>Pillar 0{activeTab + 1} of 04</span>
              </div>
            </div>

            {/* Right side: Mockup Screenshot */}
            <div
              className="lg:col-span-6 p-4 sm:p-8 flex flex-col items-center justify-center"
              style={{
                background: "radial-gradient(circle at center, #161616 0%, #0a0a0a 100%)",
                borderLeft: "1px solid rgba(255,255,255,0.06)",
              }}>
              <div
                className="w-full rounded-sm overflow-hidden relative shadow-2xl transition-all duration-500 group"
                style={{
                  border: "1px solid rgba(255,255,255,0.12)",
                  aspectRatio: "16/9",
                  background: "#080808",
                }}>
                <img
                  src={modules[activeTab].img}
                  alt={modules[activeTab].caption}
                  className="w-full h-full object-contain bg-[#0a0a0a] transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
              <p className="mt-4 text-[10px] tracking-[0.2em] uppercase text-white/50 text-center font-light">
                {modules[activeTab].caption}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Rule />

      {/* ── ARTISANAL BRAND STORYTELLING & VISUAL GALLERY (ALL 4 BANNERS) ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-16 sm:py-24 w-full">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <Label color={WARM_GOLD}>Production Visual Assets</Label>
            <SectionHeading>Farm-to-Table Visual Storytelling Gallery</SectionHeading>
          </div>
          <p className="text-xs font-light text-white/45 max-w-md">
            Inspect the four authentic brand banners powering Amata's visual identity, educational storytelling, and premium D2C customer journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {brandBanners.map((banner, idx) => (
            <Fade key={banner.id} delay={idx * 0.1}>
              <div
                onClick={() => setActiveTab(banner.tabIndex)}
                className="cursor-pointer group rounded-sm overflow-hidden transition-all duration-500 hover:border-amber-500/40"
                style={{
                  background: "linear-gradient(145deg, #121212 0%, #0a0a0a 100%)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}>
                {/* 16:9 Image Container */}
                <div
                  className="w-full overflow-hidden relative"
                  style={{ aspectRatio: "16/9", background: "#060606" }}>
                  <img
                    src={banner.image}
                    alt={banner.title}
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  {/* Top Badge */}
                  <div className="absolute top-4 left-4">
                    <span
                      className="text-[9px] tracking-[0.3em] uppercase px-3 py-1 rounded-full font-medium"
                      style={{
                        background: "rgba(10,10,10,0.85)",
                        backdropFilter: "blur(8px)",
                        color: WARM_GOLD,
                        border: `1px solid ${AMBER}50`,
                      }}>
                      {banner.badge}
                    </span>
                  </div>
                  {/* Index Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="text-[10px] font-mono text-white/60 bg-black/70 px-2.5 py-1 rounded-full border border-white/10">
                      0{idx + 1} / 04
                    </span>
                  </div>
                </div>

                {/* Card Info */}
                <div className="p-6 sm:p-8">
                  <h4
                    className="mb-2 transition-colors duration-300 group-hover:text-amber-400"
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 800,
                      fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)",
                      lineHeight: 1,
                      textTransform: "uppercase",
                      color: CREAM,
                    }}>
                    {banner.title}
                  </h4>
                  <p className="text-xs text-white/50 font-light mb-4 leading-relaxed">
                    {banner.subtitle}
                  </p>

                  {/* Highlights pills */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                    {banner.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-sm text-white/70"
                        style={{
                          background: "rgba(255,255,255,0.03)",
                          border: "1px solid rgba(255,255,255,0.08)",
                        }}>
                        ✦ {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Fade>
          ))}
        </div>
      </section>

      <Rule />

      {/* ── BACK-OFFICE OPERATIONS & AUTOMATED LOGISTICS ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-16 sm:py-24 w-full">
        <div className="mb-14">
          <Label color={WARM_GOLD}>Full-Stack Architecture</Label>
          <SectionHeading>Back-Office Operations & Automated Logistics</SectionHeading>
          <p className="text-white/50 text-sm font-light max-w-2xl">
            Behind the consumer storefront lies a robust enterprise operations ecosystem — featuring real-time revenue analytics, TanStack order filtering, automated Shiprocket fulfillment, and headless Playwright PDF invoicing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              title: "Customer Storefront & Conversion",
              badge: "apps/client",
              img: amataStorefrontMockup,
              desc: "High-performance Next.js 15 App Router storefront engineered for sub-2s page speed, passwordless OTP auth, and rich Ayurvedic storytelling.",
            },
            {
              title: "Dynamic Multi-Variant PDP & Checkout",
              badge: "apps/client / pdp",
              img: amataPdpMockup,
              desc: "Interactive jar volume switching (250ml, 500ml, 1000ml), nutritional tabs, dynamic bundle builder, and HMAC-verified Razorpay checkout.",
            },
            {
              title: "Back-Office Operations Dashboard",
              badge: "apps/admin",
              img: amataAdminMockup,
              desc: "Live revenue aggregations with MongoDB $dateTrunc, multi-variant product catalog, combo gift box manager, and TanStack order table.",
            },
            {
              title: "Automated Logistics & Playwright Invoicing",
              badge: "apps/api / logistics",
              img: amataLogisticsMockup,
              desc: "Zero-touch fulfillment: BoxModel volumetric dimension selection, automated Shiprocket AWB dispatch, and headless Chromium GST tax invoices.",
            },
          ].map((item, idx) => (
            <Fade key={item.title} delay={idx * 0.1}>
              <div
                className="rounded-sm overflow-hidden p-6 sm:p-8 flex flex-col justify-between h-full"
                style={{
                  background: "linear-gradient(145deg, #121212 0%, #0a0a0a 100%)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}>
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="text-[9px] tracking-[0.3em] uppercase px-3 py-1 rounded-full font-medium"
                      style={{
                        background: `${AMBER}15`,
                        color: WARM_GOLD,
                        border: `1px solid ${AMBER}35`,
                      }}>
                      {item.badge}
                    </span>
                    <span className="text-[10px] font-mono text-white/40">
                      System Interface
                    </span>
                  </div>
                  <h4
                    className="mb-3"
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 800,
                      fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                      lineHeight: 1,
                      textTransform: "uppercase",
                      color: CREAM,
                    }}>
                    {item.title}
                  </h4>
                  <p className="text-xs text-white/50 font-light leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>
                <div
                  className="w-full rounded-sm overflow-hidden border border-white/10 shadow-lg"
                  style={{ aspectRatio: "16/9", background: "#050505" }}>
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover sm:object-contain"
                  />
                </div>
              </div>
            </Fade>
          ))}
        </div>
      </section>

      <Rule />

      {/* ── DATABASE DESIGN & 12 SCHEMAS ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-16 sm:py-24 w-full">
        <div className="mb-14">
          <Label color={WARM_GOLD}>Data Modeling & Domain Boundaries</Label>
          <SectionHeading>12 Production MongoDB Schemas</SectionHeading>
          <p className="text-white/50 text-sm font-light max-w-2xl">
            A strictly normalized relational-document model engineered in Mongoose to support
            multi-variant products, customizable gift combos, automated courier box metrics, and audit-ready order timelines.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {schemas.map((s, idx) => (
            <div
              key={s.name}
              className="p-5 rounded-sm transition-all duration-300 hover:border-amber-500/40"
              style={{
                background: "linear-gradient(145deg, #101010 0%, #0a0a0a 100%)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-mono font-medium text-white/90">
                  {s.name}Model
                </span>
                <span className="text-[9px] font-mono text-amber-500/70">
                  0{idx + 1}
                </span>
              </div>
              <p className="text-xs font-light text-white/45 leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Rule />

      {/* ── TECHNOLOGY STACK MATRIX ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-16 sm:py-24 w-full">
        <div className="mb-14">
          <Label color={WARM_GOLD}>Full Engineering Spectrum</Label>
          <SectionHeading>Modern D2C Technology Stack</SectionHeading>
          <p className="text-white/50 text-sm font-light max-w-xl">
            A production polyglot stack optimized for high-conversion storefronts, automated logistics,
            and clean monorepo code sharing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techStack.map((stackGroup) => (
            <div
              key={stackGroup.category}
              className="p-7 rounded-sm transition-all duration-300 hover:border-white/20"
              style={{
                background: "linear-gradient(145deg, #101010 0%, #0a0a0a 100%)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}>
              <p
                className="text-xs font-semibold tracking-[0.2em] uppercase mb-5"
                style={{ color: WARM_GOLD }}>
                {stackGroup.category}
              </p>
              <div className="flex flex-wrap gap-2">
                {stackGroup.items.map((item) => (
                  <span
                    key={item}
                    className="text-[11px] font-light px-3 py-1 rounded-sm"
                    style={{
                      background: "rgba(255,255,255,0.025)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      color: "rgba(234,228,213,0.7)",
                    }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Rule />

      {/* ── NEXT PROJECT FOOTER ── */}
      <section className="px-6 sm:px-10 lg:px-20 pb-28 sm:pb-36 w-full">
        <Fade>
          <p
            className="text-[9px] tracking-[0.3em] uppercase mb-6 sm:mb-8"
            style={{ color: "rgba(255,255,255,0.2)" }}>
            Next Shipped Product
          </p>
        </Fade>
        
        <Fade delay={0.08}>
          <button
            onClick={() => navigateWithTransition("/newsart24")}
            className="group w-full text-left outline-none">
            <div
              className="relative overflow-hidden rounded-sm transition-all duration-700 hover:border-white/20"
              style={{
                background: "#0d0d0d",
                border: "1px solid rgba(255,255,255,0.06)",
              }}>
              <div className="relative overflow-hidden" style={{ aspectRatio: "21/9" }}>
                <img
                  src={newsart24Portal}
                  alt="NewsART24 cover"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, transparent 40%, rgba(13,13,13,0.7) 80%, #0d0d0d 100%)",
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to right, #0d0d0d 0%, transparent 15%, transparent 85%, #0d0d0d 100%)",
                  }}
                />
              </div>

              <div className="px-6 sm:px-10 pb-6 sm:pb-10 pt-4 flex items-end justify-between">
                <div>
                  <p
                    className="text-[9px] tracking-[0.3em] uppercase mb-2 sm:mb-3"
                    style={{ color: "rgba(255,255,255,0.3)" }}>
                    Digital Journalism · Bilingual Kannada & English · Next.js 15
                  </p>
                  <h3
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 800,
                      fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                      letterSpacing: "-0.02em",
                      textTransform: "uppercase",
                      color: CREAM,
                    }}>
                    NewsART24
                  </h3>
                </div>
                <span
                  className="text-[10px] tracking-[0.25em] uppercase transition-all duration-300 group-hover:opacity-60 group-hover:translate-x-1"
                  style={{ color: WARM_GOLD }}>
                  View Case Study →
                </span>
              </div>
            </div>
          </button>
        </Fade>
      </section>

    </div>
  );
}
