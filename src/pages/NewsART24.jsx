import { useRef, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { usePageTransition } from "../components/PageTransition";

// Assets
import newsart24Portal from "../assets/newsart24/newsart24_portal.jpg";
import newsart24Admin from "../assets/newsart24/newsart24_admin.jpg";
import newsart24AdManagement from "../assets/newsart24/newsart24_ad_management.jpg";
import newsart24Seo from "../assets/newsart24/newsart24_seo.jpg";
import smartEdLabsThumbnail from "../assets/thumbnails/Smartedlab_thumbnail.png";

const CREAM = "#EAE4D5";
const ORANGE = "#EA580C";
const WARM_GOLD = "#F59E0B";
const E = [0.16, 1, 0.3, 1];

function useFade(margin = "-60px") {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin });
  return { ref, inView };
}

function Label({ children, color = `${ORANGE}95` }) {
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
      className={`leading-loose max-w-[64ch] ${className}`}
      style={{
        fontFamily: "'Geist', sans-serif",
        fontWeight: 300,
        fontSize: "0.98rem",
        color: "rgba(234,228,213,0.65)",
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
            background: `radial-gradient(circle at top right, ${ORANGE}25, transparent 70%)`,
          }}
        />
        <div
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2.8rem, 4.5vw, 4.2rem)",
            lineHeight: 0.9,
            color: ORANGE,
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

export default function NewsART24() {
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
      id: "portal",
      name: "Public News Portal",
      sub: "apps/client · newsart24.com",
      badge: "Bilingual Reader Experience",
      img: newsart24Portal,
      caption:
        "Public Portal: High-Speed Next.js 15 SSR, Bilingual Kannada/English Engine & 6 Regional Desks",
      headline: "Real-Time Verified Journalism in Kannada & English",
      tagline:
        "Delivering trusted digital journalism across all 31 districts of Karnataka and global bureaus.",
      description:
        "A lightning-fast, SSR-powered reader experience built on Next.js 15 App Router. Engineered with native zero-reload bilingual switching between Kannada (ಕನ್ನಡ) and English, WebP responsive image delivery, Text-to-Speech (TTS) audio narration, and instant WhatsApp social sharing.",
      features: [
        {
          title: "Native Bilingual Engine (Kannada & English)",
          desc: "Seamless one-click language toggle with persistent reader preferences, automatic localized typography, and Google Translate API fallback.",
        },
        {
          title: "6 Specialized Regional & Bureau Desks",
          desc: "Segmented journalism across /districts (all 31 Karnataka districts with taluk filters), /breaking, /political, /art-and-cultural, /editorial, and /sports.",
        },
        {
          title: "Interactive Accessibility & TTS Audio",
          desc: "Dynamic estimated read-time calculator, in-article text zoom controls (S/M/L/XL), and mobile Text-to-Speech (TTS) narration.",
        },
        {
          title: "One-Tap Social Sharing Engine",
          desc: "Optimized sharing dialogs for WhatsApp, Facebook, X (Twitter), and LinkedIn with dynamic UTM tagging and instant copy-link feedback.",
        },
      ],
    },
    {
      id: "admin",
      name: "Newsroom Editorial Studio",
      sub: "apps/admin · admin.newsart24.com",
      badge: "Editorial Studio & CMS",
      img: newsart24Admin,
      caption:
        "Newsroom CMS: TipTap Block-Based Editor, HTML5 Canvas Image Cropper & Multi-Desk Queues",
      headline: "TipTap Rich-Text Studio & Canvas Media Cropper",
      tagline:
        "Accelerating newsroom publishing velocity from draft to live deployment in under 60 seconds.",
      description:
        "A centralized editorial control center empowering journalists, bureau chiefs, and copy editors. Includes a block-based WYSIWYG editor, canvas-based image cropper with strict aspect ratios, direct AWS S3 multi-part asset pipeline, and granular role-based publishing queues.",
      features: [
        {
          title: "Modern TipTap Block-Based Editor",
          desc: "Supports structured headings, blockquotes, ordered/bullet lists, inline hyperlinks, tables, code blocks, and embedded media with automated alt-text tagging.",
        },
        {
          title: "Interactive Canvas Aspect-Ratio Cropper",
          desc: "Fixed newsroom presets: 16:9 (Landscape Banner), 1.91:1 (Social / Open Graph Card), and 1:1 (Square Thumbnail) ensuring zero distorted layouts.",
        },
        {
          title: "AWS S3 Multi-Part Upload Pipeline",
          desc: "Direct-to-S3 media delivery with automatic image compression, cache headers, and local disk fallback storage for uninterrupted offline reporting.",
        },
        {
          title: "Multi-Desk Workflow & Granular RBAC",
          desc: "Segmented publishing approvals across 6 desks with Super Admin, Senior Editor, and Reporter permissions, plus 1-click 'Featured' and 'Breaking Ticker' toggles.",
        },
      ],
    },
    {
      id: "seo",
      name: "Technical SEO & Social Cards",
      sub: "apps/client & apps/api · SEO Core",
      badge: "Google 2026 Standards",
      img: newsart24Seo,
      caption:
        "SEO & Social Studio: Schema.org JSON-LD Inspector, WhatsApp Open Graph Fix & XML Sitemaps",
      headline: "Schema.org JSON-LD & WhatsApp Open Graph Sync",
      tagline:
        "Engineered for sub-1.2s Largest Contentful Paint and 100% automated search indexing coverage.",
      description:
        "A comprehensive technical SEO architecture adhering to Google Search Central 2026 standards. Solves the notorious WhatsApp social preview fallback bug, enforces canonical HTTPS URLs, and dynamically injects rich Schema.org structured data across every article.",
      features: [
        {
          title: "WhatsApp Social Preview Image Resolution",
          desc: "Discarded secondary fallback logos and enforced 1.91:1 aspect ratio under 300KB, guaranteeing that WhatsApp link cards display high-res article covers.",
        },
        {
          title: "Google Search Central (2026) Compliance",
          desc: "Multi-resolution favicon suite with dedicated 48×48px icon (favicon-48x48.png) and strict canonical URL sanitization stripping preview domains.",
        },
        {
          title: "Server-Rendered Schema.org (JSON-LD)",
          desc: "Microdata injection for NewsArticle (headline, date, author, publisher), NewsMediaOrganization, CollectionPage, and BreadcrumbList navigation.",
        },
        {
          title: "Dynamic Sitemaps & robots.txt Directives",
          desc: "Automated sitemap.xml indexing all 31 district hubs, bureaus, and live dispatches while shielding admin and API internals from web crawlers.",
        },
      ],
    },
    {
      id: "ad-management",
      name: "Ad Server & Monetization",
      sub: "apps/ad-management · Ad Engine",
      badge: "Programmatic Monetization",
      img: newsart24AdManagement,
      caption:
        "Ad Server: Indian Express-Style Slot Placements, Campaign Scheduling & Real-Time CTR Dashboards",
      headline: "Indian Express-Style Ad Units & CTR Analytics",
      tagline:
        "High-performance programmatic ad delivery engineered with zero Cumulative Layout Shift.",
      description:
        "An enterprise monetization engine built to serve non-intrusive, high-yield digital ad units across desktop and mobile. Features frequency capping, category-level placement targeting, and verified click logging with real-time impression analytics.",
      features: [
        {
          title: "Multi-Slot Unit Architecture",
          desc: "Standard Indian Express-style slots: Top Leaderboard (728×90), Sticky Header, Inline Content Banners (300×250 / 728×90), Right-Rail Sidebar, and Floating Popups.",
        },
        {
          title: "Campaign Scheduling & Date Bounds",
          desc: "Automated campaign launch and expiration workflows with category targeting (e.g. displaying athletic ads exclusively on /sports).",
        },
        {
          title: "Real-Time Impression & CTR Analytics",
          desc: "Live tracking of impressions, verified non-bot clicks, fill rates, and effective cost-per-thousand (eCPM) metrics.",
        },
        {
          title: "Zero Layout Shift Preservation (CLS < 0.05)",
          desc: "Pre-allocated CSS aspect-ratio slot containers preventing content jumps while external ad assets load asynchronously.",
        },
      ],
    },
  ];

  const visualBanners = [
    {
      id: "portal-banner",
      title: "Public News Portal (newsart24.com)",
      subtitle: "Bilingual Kannada & English Reader Experience with 6 Desks",
      badge: "apps/client · Public Portal",
      image: newsart24Portal,
      highlights: ["Next.js 15 SSR", "Bilingual Engine", "31 Karnataka Districts", "LCP < 1.2s"],
      tabIndex: 0,
    },
    {
      id: "admin-banner",
      title: "Newsroom Editorial Studio (admin.newsart24.com)",
      subtitle: "TipTap WYSIWYG, Canvas Aspect Cropper & Publishing Queues",
      badge: "apps/admin · Editorial CMS",
      image: newsart24Admin,
      highlights: ["TipTap Studio", "Canvas Image Cropper", "AWS S3 Pipeline", "Multi-Desk RBAC"],
      tabIndex: 1,
    },
    {
      id: "seo-banner",
      title: "Technical SEO & Social Card Engine",
      subtitle: "Schema.org JSON-LD, Google 2026 Standards & WhatsApp Card Fix",
      badge: "apps/api · SEO Engine",
      image: newsart24Seo,
      highlights: ["WhatsApp Card Fix", "Schema.org JSON-LD", "48x48 Favicon", "Dynamic Sitemaps"],
      tabIndex: 2,
    },
    {
      id: "ads-banner",
      title: "Ad Management & Monetization Suite",
      subtitle: "Programmatic Ad Slots, Impression Tracking & CTR Analytics",
      badge: "apps/ad-management · Monetization",
      image: newsart24AdManagement,
      highlights: ["Leaderboard 728x90", "Sticky Header", "Campaign Scheduler", "Real-Time CTR"],
      tabIndex: 3,
    },
  ];

  const engineeringChallenges = [
    {
      num: "01",
      title: "The Next.js 15 Directory Path Apostrophe Bug",
      problem:
        "Builds failed on Windows environments with 'Module parse failed: Unexpected token (11:63)' inside next-metadata-route-loader.js because Next.js 15 wrapped icon paths in single quotes, breaking when parent directories contained apostrophes (Zikra's Projects).",
      solution:
        "Bypassed internal App Router icon loaders by serving favicons and app icons statically through /public/ and declaring them explicitly via metadata.icons and direct <head> links, achieving zero build failures.",
    },
    {
      num: "02",
      title: "WhatsApp Social Preview Image Fallback Resolution",
      problem:
        "When sharing breaking news on WhatsApp, link preview cards frequently displayed the website logo instead of the article's actual cover photo due to WhatsApp discarding 1.91:1 images when multiple og:image tags existed.",
      solution:
        "Removed secondary fallback logos from the article's Open Graph image array, restricted payloads strictly under 300KB, and enforced normalized HTTPS URLs with canvas-cropped 1.91:1 aspect ratios.",
    },
    {
      num: "03",
      title: "Decoupling Build-Time Google Fonts for Reliable CI/CD",
      problem:
        "Standard next/font/google attempted network calls during next build, causing build timeouts in restricted, offline, or sandbox build runners and containerized Docker images.",
      solution:
        "Decoupled font loading by defining font CSS variables directly in Tailwind CSS @theme and using preconnected <link> stylesheets in <head>, ensuring 100% reliable offline compilation.",
    },
    {
      num: "04",
      title: "Preventing Windows File Locking in Monorepo Builds",
      problem:
        "Concurrently running next build across 3 Next.js applications caused Windows filesystem contention and transient 'EPERM: operation not permitted, mkdir' file-locking errors.",
      solution:
        "Configured root workspace orchestration scripts to enforce sequential workspace builds (pnpm -r --workspace-concurrency 1 build), guaranteeing stable, clean builds across all packages.",
    },
  ];

  const techStack = [
    {
      category: "Frontend & Reader Experience",
      items: [
        "Next.js 15 (App Router)",
        "React 19",
        "TypeScript 5.8",
        "Tailwind CSS v4",
        "Framer Motion",
        "Radix UI Primitives",
        "Lucide Icons",
      ],
    },
    {
      category: "Newsroom CMS & Media",
      items: [
        "TipTap Rich-Text WYSIWYG",
        "HTML5 Canvas Image Cropper",
        "AWS S3 Client SDK",
        "WebP Image Pipeline",
        "Multi-Desk RBAC",
        "Sonner Toasts",
      ],
    },
    {
      category: "Backend API & Caching",
      items: [
        "Node.js v20+",
        "Express.js REST API",
        "TypeScript",
        "Redis Caching Layer",
        "JWT HttpOnly Cookies",
        "Helmet Security",
        "Express Rate Limit",
      ],
    },
    {
      category: "Database & Indexing",
      items: [
        "MongoDB Atlas",
        "Mongoose ODM",
        "Compound Indexes ({ status, isDeleted, publishedAt })",
        "Slug Indexing ({ slug: 1 })",
        "Connection Pooling",
      ],
    },
    {
      category: "Technical SEO & Standards",
      items: [
        "Schema.org JSON-LD",
        "NewsArticle Microdata",
        "Google 2026 Favicon (48x48)",
        "Canonical HTTPS Enforcement",
        "OpenGraph 1.91:1 Protocol",
        "Dynamic XML Sitemaps",
      ],
    },
    {
      category: "Monorepo & Production Hosting",
      items: [
        "pnpm Workspaces",
        "Turborepo Pipeline",
        "Shared @workspace/ui",
        "Vercel (Client & Admin)",
        "Render (REST API & Microservices)",
        "AWS S3 (Media Storage)",
      ],
    },
  ];

  return (
    <div
      className="min-h-screen w-full bg-[#0a0a0a] relative selection:bg-[#EA580C] selection:text-white"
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
              background: `${ORANGE}15`,
              color: ORANGE,
              border: `1px solid ${ORANGE}35`,
            }}>
            pnpm Monorepo
          </span>
          <span
            className="text-[10px] tracking-[0.3em] uppercase"
            style={{ color: `${ORANGE}95`, fontWeight: 400 }}>
            NewsART24 / Case Study
          </span>
        </div>
      </nav>

      {/* ── HERO SECTION ── */}
      <section
        ref={containerRef}
        className="relative px-6 sm:px-10 lg:px-20 pt-28 sm:pt-36 lg:pt-44 pb-16 sm:pb-20 overflow-hidden w-full">
        
        {/* Ambient Editorial Orange Glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] pointer-events-none opacity-20"
          style={{
            background: `radial-gradient(circle at 50% 10%, ${ORANGE} 0%, transparent 65%)`,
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
              Digital Journalism & Editorial CMS
            </span>
            <span
              className="text-[9px] tracking-[0.35em] uppercase px-3 py-1.5 rounded-full"
              style={{
                background: `${ORANGE}15`,
                border: `1px solid ${ORANGE}30`,
                color: ORANGE,
              }}>
              Next.js 15 App Router + pnpm Monorepo
            </span>
            <span
              className="text-[9px] tracking-[0.35em] uppercase px-3 py-1.5 rounded-full"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.09)",
                color: "rgba(234,228,213,0.7)",
              }}>
              Bilingual (Kannada & English)
            </span>
            <span
              className="text-[9px] tracking-[0.35em] uppercase px-3 py-1.5 rounded-full"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.09)",
                color: "rgba(234,228,213,0.7)",
              }}>
              Redis Caching & AWS S3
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
              NewsART24
            </motion.h1>
          </div>

          {/* Subtitle / Hook */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: E, delay: 0.3 }}
            className="text-lg sm:text-2xl font-light leading-relaxed max-w-3xl mb-10 text-white/80"
            style={{ fontFamily: "'Geist', sans-serif" }}>
            An enterprise-grade, full-stack digital news publication and editorial content management platform delivering real-time, verified journalism in Kannada (ಕನ್ನಡ) and English across Karnataka and global bureaus.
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
              <p className="text-sm sm:text-base font-normal text-white/90">pnpm Monorepo (4 Apps)</p>
              <p className="text-xs text-white/50">Next.js 15 + Express + TS</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-white/35 mb-2">Domain</p>
              <p className="text-sm sm:text-base font-normal text-white/90">Multilingual Journalism</p>
              <p className="text-xs text-white/50">Real-Time Newsroom CMS</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-white/35 mb-2">Core Services</p>
              <p className="text-sm sm:text-base font-normal text-white/90">MongoDB + Redis Cache</p>
              <p className="text-xs text-white/50">AWS S3 + TipTap Studio</p>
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
              boxShadow: `0 30px 100px -20px ${ORANGE}25`,
            }}>
            <img
              src={newsart24Portal}
              alt="NewsART24 Production Platform Showcase"
              className="w-full h-full object-contain p-4 sm:p-10 lg:p-14"
            />
            {/* Corner Badge */}
            <div className="absolute bottom-5 right-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              <span className="text-[9px] tracking-[0.25em] uppercase text-white/60">
                Live Production Platform · newsart24.com
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── QUANTITATIVE METRICS BAR ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-12 sm:py-16 bg-[#080808] border-y border-white/5 w-full">
        <div className="w-full">
          <Label color={ORANGE}>Key Performance & Engineering Metrics</Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 mt-6">
            <MetricCard
              value="< 1.2s"
              label="Core Web Vitals LCP"
              subtext="Largest Contentful Paint under 1.2s and CLS < 0.05 via Next.js 15 SSR & WebP optimization."
              delay={0}
            />
            <MetricCard
              value="31"
              label="Karnataka Districts"
              subtext="Grassroots hyper-local journalism covering all 31 districts with taluk & city filters."
              delay={0.06}
            />
            <MetricCard
              value="2"
              label="Native Languages"
              subtext="Instant zero-reload bilingual switching between Kannada (ಕನ್ನಡ) and English."
              delay={0.12}
            />
            <MetricCard
              value="< 60s"
              label="Publishing Velocity"
              subtext="Article creation to live deployment with automated cropping, SEO, and social cards."
              delay={0.18}
            />
            <MetricCard
              value="100%"
              label="Automated SEO Indexing"
              subtext="Automated XML sitemaps, Schema.org JSON-LD microdata, and WhatsApp preview sync."
              delay={0.24}
            />
          </div>
        </div>
      </section>

      {/* ── EXECUTIVE SUMMARY & THE VISION ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-20 sm:py-28 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-4">
            <Label color={ORANGE}>Executive Summary</Label>
            <SectionHeading>
              Modernizing Vernacular Journalism at Enterprise Scale.
            </SectionHeading>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-6">
            <Body className="text-base sm:text-lg">
              <strong className="text-white font-medium">NewsART24</strong> is an enterprise-grade digital news publication and editorial content management platform. Engineered to deliver real-time, verified journalism across Karnataka, India, and global bureaus, the platform natively serves news in <strong className="text-white font-normal">Kannada (ಕನ್ನಡ) and English</strong> with sub-1.2s Core Web Vitals.
            </Body>
            <Body>
              The platform bridges high-throughput reader demand with a streamlined newsroom workflow. Journalists author articles using a custom <strong className="text-white font-normal">TipTap rich-text block editor</strong> and crop photos to exact 16:9, 1.91:1, and 1:1 aspect ratios directly on the client canvas before uploading to AWS S3. On the consumer side, readers experience instant language switching, dynamic text zoom, Text-to-Speech (TTS) audio narration, and one-tap social sharing.
            </Body>
          </div>
        </div>
      </section>

      <Rule />

      {/* ── PNPM MONOREPO ARCHITECTURE ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-16 sm:py-24 w-full">
        <div className="mb-14">
          <Label color={ORANGE}>pnpm Monorepo Harness</Label>
          <SectionHeading>Four Interconnected Apps, One Unified Codebase</SectionHeading>
          <p className="text-white/50 text-sm font-light max-w-2xl">
            A production monorepo managed with pnpm workspaces and Turborepo, establishing strict boundary separation, shared design primitives, and unified TypeScript typing.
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
                <span className="w-2 h-2 rounded-full bg-orange-500" />
                <span className="text-[10px] tracking-[0.3em] uppercase text-white/50 font-medium">
                  Applications Layer (apps/)
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    name: "Public News Portal",
                    path: "apps/client",
                    url: "newsart24.com",
                    desc: "Next.js 15 App Router, SSR/ISR, bilingual Kannada/English reader engine, 6 news desks, text zoom & TTS audio.",
                  },
                  {
                    name: "Newsroom Editorial Studio",
                    path: "apps/admin",
                    url: "admin.newsart24.com",
                    desc: "Next.js 15 CMS, TipTap block editor, HTML5 canvas image cropper (16:9, 1.91:1, 1:1), AWS S3 upload pipeline, RBAC.",
                  },
                  {
                    name: "Ad Server & Monetization",
                    path: "apps/ad-management",
                    url: "ad-management.newsart24.com",
                    desc: "Programmatic ad units (Leaderboard, Sticky Header, In-Article), campaign scheduling, and real-time CTR analytics.",
                  },
                  {
                    name: "High-Throughput REST API",
                    path: "apps/api",
                    url: "news-web-ztts.onrender.com",
                    desc: "Node.js, Express, TypeScript, compound MongoDB indexing, Redis caching with instant invalidation, JWT auth.",
                  },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="p-5 rounded-sm transition-all duration-300 hover:border-orange-500/40"
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}>
                    <p className="text-sm font-medium text-white/90">{item.name}</p>
                    <p className="text-[10px] font-mono text-orange-400 my-1">{item.path}</p>
                    <p className="text-[9px] font-mono text-white/40 mb-2">{item.url}</p>
                    <p className="text-[11px] font-light text-white/40 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Connecting Flow Arrows */}
            <div className="flex justify-center items-center py-4">
              <div className="flex items-center gap-2 text-xs text-orange-500/80 font-mono tracking-widest uppercase">
                <span>↓</span>
                <span className="text-[10px] tracking-[0.25em]">Shared Packages & Infrastructure Core</span>
                <span>↓</span>
              </div>
            </div>

            {/* Cloud and External Integrations */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[10px] tracking-[0.3em] uppercase text-white/50 font-medium">
                  Packages & Cloud Pipelines
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {[
                  {
                    title: "packages/ui",
                    tag: "Design System",
                    desc: "Shared shadcn/radix primitives & Tailwind CSS tokens across client and admin",
                  },
                  {
                    title: "Redis Cloud",
                    tag: "Caching Layer",
                    desc: "In-memory caching for breaking news, top stories, and instant article cache purges",
                  },
                  {
                    title: "AWS S3 Media",
                    tag: "Cloud CDN",
                    desc: "High-concurrency media storage for 16:9 headers, WebP images, and author avatars",
                  },
                  {
                    title: "Schema.org LD",
                    tag: "SEO Microdata",
                    desc: "NewsArticle, NewsMediaOrganization, and BreadcrumbList structured data",
                  },
                  {
                    title: "MongoDB Atlas",
                    tag: "Compound DB",
                    desc: "Compound indexes on status, isDeleted, publishedAt, and slug for sub-10ms queries",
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

      {/* ── INTERACTIVE MODULE EXPLORER ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-16 sm:py-24 w-full">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <Label color={ORANGE}>Full-Stack Production Suite</Label>
            <SectionHeading>Interactive Platform Explorer</SectionHeading>
          </div>
          <p className="text-xs font-light text-white/45 max-w-md">
            Click across the four dedicated applications below to inspect the bilingual reader interface, editorial newsroom CMS, technical SEO engine, and programmatic ad suite.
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
                  activeTab === idx ? ORANGE : "rgba(255,255,255,0.03)",
                color: activeTab === idx ? "#0a0a0a" : "rgba(234,228,213,0.6)",
                border:
                  activeTab === idx
                    ? `1px solid ${ORANGE}`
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
                    className="text-[9px] tracking-[0.3em] uppercase px-3 py-1 rounded-full font-medium"
                    style={{
                      background: `${ORANGE}18`,
                      color: ORANGE,
                      border: `1px solid ${ORANGE}35`,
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

                <p className="text-xs text-orange-400 font-medium tracking-wide mb-5">
                  {modules[activeTab].tagline}
                </p>

                <p className="text-sm font-light text-white/60 leading-relaxed mb-8">
                  {modules[activeTab].description}
                </p>

                <div className="space-y-4 pt-4 border-t border-white/5">
                  {modules[activeTab].features.map((feat) => (
                    <div key={feat.title} className="flex items-start gap-3">
                      <span className="text-orange-500 text-xs mt-0.5">✦</span>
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
                <span>Production Application</span>
                <span>Module 0{activeTab + 1} of 04</span>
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

      {/* ── ARTISANAL MULTI-PLATFORM VISUAL SHOWCASE GALLERY ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-16 sm:py-24 w-full">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <Label color={ORANGE}>Production Architecture Gallery</Label>
            <SectionHeading>Four Integrated Systems, One Mission</SectionHeading>
          </div>
          <p className="text-xs font-light text-white/45 max-w-md">
            Inspect the high-resolution production interfaces powering NewsART24 across the public reader portal, newsroom CMS, technical SEO engine, and ad monetization platform.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {visualBanners.map((banner, idx) => (
            <Fade key={banner.id} delay={idx * 0.1}>
              <div
                onClick={() => setActiveTab(banner.tabIndex)}
                className="cursor-pointer group rounded-sm overflow-hidden transition-all duration-500 hover:border-orange-500/40"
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
                        color: ORANGE,
                        border: `1px solid ${ORANGE}50`,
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
                    className="mb-2 transition-colors duration-300 group-hover:text-orange-400"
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

      {/* ── KEY ENGINEERING CHALLENGES & SOLUTIONS ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-16 sm:py-24 w-full">
        <div className="mb-14">
          <Label color={ORANGE}>Hard-Won Technical Breakthroughs</Label>
          <SectionHeading>Key Engineering Challenges Solved</SectionHeading>
          <p className="text-white/50 text-sm font-light max-w-2xl">
            Real-world production hurdles encountered while engineering a high-concurrency multilingual digital news platform on Next.js 15, and the elegant architectural solutions implemented.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {engineeringChallenges.map((ch, idx) => (
            <Fade key={ch.num} delay={idx * 0.08}>
              <div
                className="p-7 sm:p-8 rounded-sm h-full flex flex-col justify-between"
                style={{
                  background: "linear-gradient(145deg, #101010 0%, #0a0a0a 100%)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}>
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="text-sm font-mono font-bold"
                      style={{ color: ORANGE }}>
                      CHALLENGE {ch.num}
                    </span>
                    <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest">
                      Production Hardening
                    </span>
                  </div>
                  <h4
                    className="mb-4"
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 800,
                      fontSize: "clamp(1.4rem, 2.2vw, 1.8rem)",
                      lineHeight: 1.1,
                      textTransform: "uppercase",
                      color: CREAM,
                    }}>
                    {ch.title}
                  </h4>

                  <div className="mb-4">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-red-400/90 mb-1">
                      Problem:
                    </p>
                    <p className="text-xs text-white/50 font-light leading-relaxed">
                      {ch.problem}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-emerald-400/90 mb-1">
                    Solution:
                  </p>
                  <p className="text-xs text-white/80 font-light leading-relaxed">
                    {ch.solution}
                  </p>
                </div>
              </div>
            </Fade>
          ))}
        </div>
      </section>

      <Rule />

      {/* ── TECHNOLOGY STACK MATRIX ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-16 sm:py-24 w-full">
        <div className="mb-14">
          <Label color={ORANGE}>Full Engineering Spectrum</Label>
          <SectionHeading>Modern Digital Newsroom Technology Stack</SectionHeading>
          <p className="text-white/50 text-sm font-light max-w-xl">
            A production polyglot stack optimized for ultra-low latency reader delivery, seamless vernacular typography, and zero-downtime publishing.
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
                style={{ color: ORANGE }}>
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
            onClick={() => navigateWithTransition("/smartedlabs")}
            className="group w-full text-left outline-none">
            <div
              className="relative overflow-hidden rounded-sm transition-all duration-700 hover:border-white/20"
              style={{
                background: "#0d0d0d",
                border: "1px solid rgba(255,255,255,0.06)",
              }}>
              <div className="relative overflow-hidden" style={{ aspectRatio: "21/9" }}>
                <img
                  src={smartEdLabsThumbnail}
                  alt="SmartEdLabs cover"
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
                    Multi-Tenant EdTech · Groq AI · LSRW Assessment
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
                    SmartEdLabs
                  </h3>
                </div>
                <span
                  className="text-[10px] tracking-[0.25em] uppercase transition-all duration-300 group-hover:opacity-60 group-hover:translate-x-1"
                  style={{ color: ORANGE }}>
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
