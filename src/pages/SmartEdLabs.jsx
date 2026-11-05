import { useRef, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { usePageTransition } from "../components/PageTransition";

// Assets
import smartEdLabsThumbnail from "../assets/thumbnails/Smartedlab_thumbnail.png";
import superAdminMockup from "../assets/smartedlabs/super_admin.jpg";
import institutePortalMockup from "../assets/smartedlabs/institute_portal.jpg";
import lsrwSuiteMockup from "../assets/smartedlabs/lsrw_suite.jpg";
import studentPortalMockup from "../assets/smartedlabs/student_portal.jpg";
import tutorPortalMockup from "../assets/smartedlabs/tutor_portal.jpg";
import amataThumbnail from "../assets/thumbnails/Amata.png";

const CREAM = "#EAE4D5";
const ORANGE = "#E8400C";
const E = [0.16, 1, 0.3, 1];

function useFade(margin = "-60px") {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin });
  return { ref, inView };
}

function Label({ children, color = `${ORANGE}90` }) {
  return (
    <p
      className="text-[10px] tracking-[0.4em] uppercase mb-4"
      style={{
        color,
        fontWeight: 300,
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

// ── Metric Counter Pill ──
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
            background: `radial-gradient(circle at top right, ${ORANGE}20, transparent 70%)`,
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

export default function SmartEdLabs() {
  const { navigateWithTransition } = usePageTransition();
  const [activePortalTab, setActivePortalTab] = useState(0);

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);

  const portals = [
    {
      id: "admin",
      name: "Super Admin",
      repo: "smartedlab_admin",
      roleBadge: "Platform Control Center",
      img: superAdminMockup,
      caption: "Super Admin Control Center: User Growth, Institute Oversight & Platform Controls",
      description:
        "The central administrative hub providing complete platform oversight. Features user governance across 12,000+ accounts, partner institute verification, dynamic curriculum studio, and real-time uptime monitoring.",
      features: [
        {
          title: "User & Role Governance",
          desc: "Platform-wide control of students, tutors, and institute admins with granular RBAC across 6 distinct roles.",
        },
        {
          title: "Institute Management",
          desc: "Onboarding, verification, license quota allocation, and active/suspension controls for 60+ partner academies.",
        },
        {
          title: "Live Class Orchestrator",
          desc: "Dynamic 3-step scheduling wizard with Google Meet API integration, tutor assignment, cohort selection, and real-time status monitoring.",
        },
        {
          title: "Course Studio & S3 Pipelines",
          desc: "Multi-tiered hierarchy (Course → Module → Lesson → Resources) with AWS S3 multi-part image and video delivery.",
        },
      ],
    },
    {
      id: "student",
      name: "Student Portal",
      repo: "smartedlab_student",
      roleBadge: "My Learning Journey",
      img: studentPortalMockup,
      caption: "Student Learning Portal: Personalized Journey, Upcoming Classes & AI Tutor Quick-Launch",
      description:
        "High-engagement student dashboard featuring an intelligent join tracker, live assessment counters, circular progress rings, and real-time multimodal Groq AI voice coaching.",
      features: [
        {
          title: "Intelligent Dashboard Sync",
          desc: "Real-time 'Join Live Class' tracker that computes relative state ('Live now', 'Today at 4:00 PM', or countdowns) and pending assessments.",
        },
        {
          title: "Multimodal Groq AI Tutor",
          desc: "Voice recording with instant Whisper transcription and sub-1.8s LLM latency for contextual pronunciation and grammar guidance.",
        },
        {
          title: "Course Progress & Milestones",
          desc: "Real-time completion tracking across active enrolled batches, homework tasks, and interactive learning goals.",
        },
        {
          title: "Verifiable Digital Credentials",
          desc: "Automated dynamic PDF generation upon course graduation, embedded with cryptographically verifiable identifiers.",
        },
      ],
    },
    {
      id: "lsrw",
      name: "LSWR Suite",
      repo: "smartedlab_student / lsrw",
      roleBadge: "Master English with LSWR",
      img: lsrwSuiteMockup,
      caption: "Automated LSWR Suite: Listening, Speaking, Reading & Writing Real-World Diagnostics",
      description:
        "A rigorous, automated language benchmarking suite with real-world practice, automated phonetic feedback, reading deviation highlighting, and synchronized responsive desktop and mobile support.",
      features: [
        {
          title: "Speaking Assessment",
          desc: "Phonetic IPA guides, speech rate analysis, fluency cadence, and lexical richness scoring.",
        },
        {
          title: "Reading Evaluation",
          desc: "Passage reading analysis with automatic word-level deviation highlighting and pacing curves.",
        },
        {
          title: "Writing Diagnostics",
          desc: "Syntactic coherence, grammar, lexical sophistication, and prescriptive sentence rewrites.",
        },
        {
          title: "Listening Comprehension",
          desc: "Adaptive audio quizzes with instant multi-tier diagnostic score breakdowns.",
        },
      ],
    },
    {
      id: "institute",
      name: "Institute Portal",
      repo: "SmartEdLab_institute",
      roleBadge: "Manage Your Institute",
      img: institutePortalMockup,
      caption: "Enterprise Institute Portal: Aspire Learn Academy Oversight, Cohorts & Analytics",
      description:
        "White-label institutional dashboard for private academies, language institutes, and corporate training centers to oversee students, tutors, courses, and performance in one place.",
      features: [
        {
          title: "Branded Identity",
          desc: "White-label organization theming, campus coordinates, and custom institutional branding.",
        },
        {
          title: "Cohort / Batch Lifecycle",
          desc: "Batch creation, enrollment limits, seat capacity meters, and tutor mapping.",
        },
        {
          title: "Bulk User Onboarding",
          desc: "Multi-role student and faculty rosters, automated invitations, and enrollment approvals.",
        },
        {
          title: "Institutional Live Class Desk",
          desc: "Campus-wide calendar timetable, room conflict prevention, and Google Meet launchpads.",
        },
      ],
    },
    {
      id: "tutor",
      name: "Tutor Portal",
      repo: "SmartEdLab_tutor",
      roleBadge: "Teach. Engage. Track.",
      img: tutorPortalMockup,
      caption: "Tutor Command Center: Class Delivery, Student Performance Metrics & Assignment Review",
      description:
        "A focused interface for instructors to host live classes, log automated attendance, evaluate student homework with audio feedback, and track cohort performance curves.",
      features: [
        {
          title: "Tutor Profile & Schedules",
          desc: "Specialization tagging, bio, video portfolio, and availability slot management.",
        },
        {
          title: "Live Class Delivery",
          desc: "1-click Google Meet launch with automated attendance capturing and active engagement logging.",
        },
        {
          title: "Evaluation Workflow",
          desc: "Assignment submission review queue with inline scoring rubrics and audio/text feedback.",
        },
        {
          title: "Cohort Performance Analytics",
          desc: "Real-time class grade distributions and early warning indicators for struggling students.",
        },
      ],
    },
  ];

  const techStack = [
    {
      category: "Frontends",
      items: [
        "Next.js 16 (App Router)",
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "Turbopack",
        "Framer Motion",
        "Lucide Icons",
        "Recharts",
      ],
    },
    {
      category: "Backend & Architecture",
      items: [
        "Node.js",
        "Express.js",
        "TypeScript",
        "RESTful Architecture",
        "JWT + Refresh Tokens",
        "Bcrypt.js",
        "Joi Validation",
        "Winston Logging",
      ],
    },
    {
      category: "Database & Tenancy",
      items: [
        "MongoDB Atlas",
        "Mongoose ODM",
        "Multi-Tenant Indexing",
        "Google Public DNS (8.8.8.8)",
        "Connection Pooling",
      ],
    },
    {
      category: "AI & Speech Intelligence",
      items: [
        "Groq Cloud SDK",
        "OpenAI Whisper Large v3 Turbo",
        "Meta Llama 3",
        "OpenAI OSS 120B",
        "Qwen 3.8 27B",
        "IPA Phonetic Parser",
      ],
    },
    {
      category: "Cloud, Media & Services",
      items: [
        "AWS S3 (SDK v3)",
        "Google Cloud Platform (OAuth2)",
        "Google Calendar & Meet API",
        "Puppeteer (Dynamic PDF)",
        "Razorpay Gateway",
      ],
    },
    {
      category: "Security & Operations",
      items: [
        "Helmet Security Headers",
        "CORS Whitelisting",
        "Express Rate Limiter",
        "Biome",
        "pnpm Workspaces",
        "Vercel (CI/CD)",
        "Render (API Host)",
      ],
    },
  ];

  return (
    <div
      className="min-h-screen w-full bg-[#0a0a0a] relative selection:bg-[#E8400C] selection:text-white"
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
            5 Micro-Frontends
          </span>
          <span
            className="text-[10px] tracking-[0.3em] uppercase"
            style={{ color: `${ORANGE}90`, fontWeight: 400 }}>
            SmartEdLabs / Case Study
          </span>
        </div>
      </nav>

      {/* ── HERO SECTION ── */}
      <section
        ref={containerRef}
        className="relative px-6 sm:px-10 lg:px-20 pt-28 sm:pt-36 lg:pt-44 pb-16 sm:pb-20 overflow-hidden">
        
        {/* Ambient Glow Backdrop */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] pointer-events-none opacity-25"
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
              Full-Stack Architecture
            </span>
            <span
              className="text-[9px] tracking-[0.35em] uppercase px-3 py-1.5 rounded-full"
              style={{
                background: `${ORANGE}15`,
                border: `1px solid ${ORANGE}30`,
                color: ORANGE,
              }}>
              Groq AI + Whisper STT
            </span>
            <span
              className="text-[9px] tracking-[0.35em] uppercase px-3 py-1.5 rounded-full"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.09)",
                color: "rgba(234,228,213,0.7)",
              }}>
              Multi-Tenant SaaS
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
              SmartEdLabs
            </motion.h1>
          </div>

          {/* Subtitle / Hook */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: E, delay: 0.3 }}
            className="text-lg sm:text-2xl font-light leading-relaxed max-w-3xl mb-10 text-white/80"
            style={{ fontFamily: "'Geist', sans-serif" }}>
            An enterprise-grade, multi-tenant educational ecosystem engineered to modernize
            digital learning, virtual classroom delivery, and automated LSRW language assessment.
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
              <p className="text-[10px] tracking-[0.25em] uppercase text-white/35 mb-2">Scale</p>
              <p className="text-sm sm:text-base font-normal text-white/90">5 Integrated Services</p>
              <p className="text-xs text-white/50">1,380+ Source Files</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-white/35 mb-2">Domain</p>
              <p className="text-sm sm:text-base font-normal text-white/90">EdTech & Speech AI</p>
              <p className="text-xs text-white/50">Multi-Tenant LMS</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-white/35 mb-2">Deployments</p>
              <p className="text-sm sm:text-base font-normal text-white/90">Vercel + Render API</p>
              <p className="text-xs text-white/50">MongoDB Atlas + AWS S3</p>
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
              boxShadow: `0 30px 100px -20px ${ORANGE}20`,
            }}>
            <img
              src={smartEdLabsThumbnail}
              alt="SmartEdLabs Platform Showcase"
              className="w-full h-full object-contain p-6 sm:p-12 lg:p-16"
            />
            {/* Corner Badge */}
            <div className="absolute bottom-5 right-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[9px] tracking-[0.25em] uppercase text-white/60">
                Multi-Tenant LMS Core
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── QUANTITATIVE METRICS BAR ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-12 sm:py-16 bg-[#080808] border-y border-white/5">
        <div className="w-full">
          <Label>Quantitative Engineering Metrics</Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 mt-6">
            <MetricCard
              value="1,380+"
              label="Source Files"
              subtext="Engineered across 5 micro-frontends and backend microservices."
              delay={0}
            />
            <MetricCard
              value="6"
              label="User Roles"
              subtext="Admin, Institution, Tutor, Student, Institute-Tutor, Institute-Student."
              delay={0.06}
            />
            <MetricCard
              value="4"
              label="LSRW Disciplines"
              subtext="Automated Listening, Speaking, Reading, and Writing evaluations."
              delay={0.12}
            />
            <MetricCard
              value="< 1.8s"
              label="Groq AI Latency"
              subtext="Ultra-low inference speech & grammar feedback via Groq LPUs."
              delay={0.18}
            />
            <MetricCard
              value="100%"
              label="Google Meet Sync"
              subtext="Automated video classroom provisioning via Google Calendar API."
              delay={0.24}
            />
          </div>
        </div>
      </section>

      {/* ── EXECUTIVE SUMMARY ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-20 sm:py-28 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-4">
            <Label>Executive Summary</Label>
            <SectionHeading>
              Modernizing Language Learning at Enterprise Scale.
            </SectionHeading>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-6">
            <Body className="text-base sm:text-lg">
              <strong className="text-white font-medium">SmartEdLabs</strong> is an enterprise-grade,
              multi-tenant educational ecosystem engineered to modernize digital learning, classroom
              delivery, and automated language assessment. The platform bridges institutional
              administration, individual tutors, coaching centers, and students through four specialized
              web applications powered by a central high-throughput REST API.
            </Body>
            <Body>
              Key innovations include a multimodal <strong className="text-white font-normal">Groq AI Language Tutor</strong> with
              Whisper speech-to-text, automated <strong className="text-white font-normal">LSRW (Listening, Speaking, Reading, Writing)</strong> pronunciation
              and grammar benchmarking, dynamic <strong className="text-white font-normal">Google Meet</strong> virtual classroom
              synchronization, <strong className="text-white font-normal">AWS S3</strong> media pipelines, and full <strong className="text-white font-normal">Razorpay</strong> transactional
              settlement.
            </Body>
          </div>
        </div>
      </section>

      <Rule />

      {/* ── INTERACTIVE SYSTEM ARCHITECTURE FLOW ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-16 sm:py-24 w-full">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Label color={ORANGE}>System Topology & Data Flow</Label>
          <SectionHeading>Centralized API Backbone & Distributed Portals</SectionHeading>
          <p className="text-white/50 text-sm font-light mt-3">
            An interconnected multi-tenant topology routing client workloads through a hardened REST API
            connected to distributed cloud infrastructure and AI accelerators.
          </p>
        </div>

        {/* Visual Architecture Diagram */}
        <Fade>
          <div
            className="p-6 sm:p-10 lg:p-12 rounded-sm relative overflow-hidden"
            style={{
              background: "linear-gradient(145deg, #0e0e0e 0%, #080808 100%)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}>
            
            {/* Top Row: Client Portals */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-2 h-2 rounded-full bg-orange-500" />
                <span className="text-[10px] tracking-[0.3em] uppercase text-white/50 font-medium">
                  Client Application Layer (Next.js 16 + React 19)
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    name: "Super Admin Portal",
                    sub: "smartedlab_admin",
                    desc: "Governance, curriculum studio, billing & AI config",
                  },
                  {
                    name: "Enterprise Institute",
                    sub: "SmartEdLab_institute",
                    desc: "White-label branches, cohorts, batch lifecycle",
                  },
                  {
                    name: "Tutor Command Center",
                    sub: "SmartEdLab_tutor",
                    desc: "Batch tracking, Meet classes, assignment grading",
                  },
                  {
                    name: "Student Learning App",
                    sub: "smartedlab_student",
                    desc: "Groq AI Tutor, LSRW suite, live class launcher",
                  },
                ].map((portal) => (
                  <div
                    key={portal.name}
                    className="p-5 rounded-sm transition-all duration-300 hover:border-orange-500/40"
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}>
                    <p className="text-sm font-medium text-white/90">{portal.name}</p>
                    <p className="text-[10px] font-mono text-orange-400/80 my-1">{portal.sub}</p>
                    <p className="text-[11px] font-light text-white/40 leading-relaxed">
                      {portal.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Connecting Flow Arrows */}
            <div className="flex justify-center items-center py-4">
              <div className="flex items-center gap-2 text-xs text-orange-500/70 font-mono tracking-widest uppercase">
                <span>↓</span>
                <span className="text-[10px] tracking-[0.25em]">RESTful HTTPS + JWT Bearer Tokens</span>
                <span>↓</span>
              </div>
            </div>

            {/* Middle Row: Backend API Core */}
            <div
              className="p-6 rounded-sm my-4"
              style={{
                background: "rgba(232,64,12,0.03)",
                border: "1px solid rgba(232,64,12,0.2)",
              }}>
              <div className="flex items-center justify-between flex-wrap gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-ping" />
                  <span className="text-sm font-medium text-white tracking-wider uppercase font-mono">
                    smartedlab_api • Node.js / Express / TypeScript
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-mono text-white/50">
                  <span className="px-2 py-0.5 rounded bg-white/5">JWT Auth</span>
                  <span className="px-2 py-0.5 rounded bg-white/5">RBAC Guard</span>
                  <span className="px-2 py-0.5 rounded bg-white/5">Groq Fallback Engine</span>
                  <span className="px-2 py-0.5 rounded bg-white/5">DNS Override</span>
                </div>
              </div>
              <p className="text-xs font-light text-white/50 leading-relaxed max-w-4xl">
                High-throughput stateless core with bcrypt security, Winston structured logging,
                request rate limiting, and zero-downtime AI model failover router.
              </p>
            </div>

            {/* Connecting Flow Arrows */}
            <div className="flex justify-center items-center py-4">
              <div className="flex items-center gap-2 text-xs text-white/30 font-mono tracking-widest uppercase">
                <span>↓</span>
                <span className="text-[10px] tracking-[0.25em]">Cloud Storage, DB & Provider APIs</span>
                <span>↓</span>
              </div>
            </div>

            {/* Bottom Row: Cloud Infrastructure */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[10px] tracking-[0.3em] uppercase text-white/50 font-medium">
                  Managed Cloud Infrastructure & AI Accelerators
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {[
                  {
                    title: "MongoDB Atlas",
                    tag: "Multi-Tenant DB",
                    desc: "Indexed multi-tenant schemas & DNS override resilience",
                  },
                  {
                    title: "AWS S3 Storage",
                    tag: "Media Pipelines",
                    desc: "Curriculum assets, audio recordings & secure CDN URLs",
                  },
                  {
                    title: "Groq Cloud AI",
                    tag: "Whisper + LLMs",
                    desc: "Ultra-low-latency LPU speech & grammar inference",
                  },
                  {
                    title: "Google Cloud",
                    tag: "Calendar & Meet",
                    desc: "OAuth2 dynamic virtual classroom provisioning",
                  },
                  {
                    title: "Razorpay",
                    tag: "Payment Gateway",
                    desc: "Webhook ledger reconciliation & billing invoices",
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

      {/* ── PORTAL DEEP-DIVE & SHOWCASE EXPLORER ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-16 sm:py-24 w-full">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <Label>Micro-Frontend Architecture</Label>
            <SectionHeading>5 Specialized Portals, One Integrated Platform</SectionHeading>
          </div>
          <p className="text-xs font-light text-white/45 max-w-md">
            Click across the portals below to inspect the dedicated feature sets, user journeys,
            and interface design implemented for each platform persona.
          </p>
        </div>

        {/* Tab navigation pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {portals.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => setActivePortalTab(idx)}
              className="px-5 py-3 rounded-full text-xs tracking-[0.15em] uppercase whitespace-nowrap transition-all duration-300"
              style={{
                fontFamily: "'Geist', sans-serif",
                fontWeight: activePortalTab === idx ? 500 : 300,
                background:
                  activePortalTab === idx ? ORANGE : "rgba(255,255,255,0.03)",
                color: activePortalTab === idx ? "#0a0a0a" : "rgba(234,228,213,0.6)",
                border:
                  activePortalTab === idx
                    ? `1px solid ${ORANGE}`
                    : "1px solid rgba(255,255,255,0.08)",
              }}>
              {p.name}
            </button>
          ))}
        </div>

        {/* Active Portal Showcase Panel */}
        <div
          className="rounded-sm overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #0e0e0e 0%, #090909 100%)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}>
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left side: Information and Feature Checklist */}
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="text-[9px] tracking-[0.3em] uppercase px-3 py-1 rounded-full"
                    style={{
                      background: `${ORANGE}18`,
                      color: ORANGE,
                      border: `1px solid ${ORANGE}35`,
                    }}>
                    {portals[activePortalTab].roleBadge}
                  </span>
                  <span className="text-[11px] font-mono text-white/40">
                    {portals[activePortalTab].repo}
                  </span>
                </div>

                <h3
                  className="mb-4"
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 800,
                    fontSize: "clamp(2rem, 3.5vw, 3rem)",
                    lineHeight: 0.95,
                    textTransform: "uppercase",
                    color: CREAM,
                  }}>
                  {portals[activePortalTab].name}
                </h3>

                <p className="text-sm font-light text-white/60 leading-relaxed mb-8">
                  {portals[activePortalTab].description}
                </p>

                <div className="space-y-4 pt-4 border-t border-white/5">
                  {portals[activePortalTab].features.map((feat) => (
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
                <span>Enterprise Architecture</span>
                <span>Active Production Module</span>
              </div>
            </div>

            {/* Right side: Mockup Screenshot */}
            <div
              className="lg:col-span-6 p-4 sm:p-8 flex flex-col items-center justify-center"
              style={{
                background: "radial-gradient(circle at center, #141414 0%, #080808 100%)",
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
                  src={portals[activePortalTab].img}
                  alt={portals[activePortalTab].caption}
                  className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
              <p className="mt-4 text-[10px] tracking-[0.2em] uppercase text-white/50 text-center font-light">
                {portals[activePortalTab].caption}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Rule />

      {/* ── TECHNOLOGY STACK MATRIX ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-16 sm:py-24 w-full">
        <div className="mb-14">
          <Label>Full Engineering Spectrum</Label>
          <SectionHeading>Modern, Scalable Technology Stack</SectionHeading>
          <p className="text-white/50 text-sm font-light max-w-xl">
            A battle-tested polyglot stack optimized for ultra-low latency inference, multi-tenant
            data isolation, and zero-compromise developer productivity.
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
            onClick={() => navigateWithTransition("/amata")}
            className="group w-full text-left outline-none">
            <div
              className="relative overflow-hidden rounded-sm transition-all duration-700 hover:border-white/20"
              style={{
                background: "#0d0d0d",
                border: "1px solid rgba(255,255,255,0.06)",
              }}>
              <div className="relative overflow-hidden" style={{ aspectRatio: "21/9" }}>
                <img
                  src={amataThumbnail}
                  alt="Amata Farms cover"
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
                    E-Commerce · TurboRepo · Razorpay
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
                    Amata Farms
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

