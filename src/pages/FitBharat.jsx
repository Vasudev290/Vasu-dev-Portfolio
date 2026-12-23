import { useRef, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { usePageTransition } from "../components/PageTransition";

const CREAM = "#EAE4D5";
const EMERALD = "#10B981";
const ORANGE = "#E8400C";
const E = [0.16, 1, 0.3, 1];

function useFade(margin = "-60px") {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin });
  return { ref, inView };
}

function Label({ children, color = `${EMERALD}90` }) {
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

// ── Metric Counter Card ──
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
            background: `radial-gradient(circle at top right, ${EMERALD}25, transparent 70%)`,
          }}
        />
        <div
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2.8rem, 4.5vw, 4.2rem)",
            lineHeight: 0.9,
            color: EMERALD,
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

export default function FitBharat() {
  const { navigateWithTransition } = usePageTransition();
  const [activeTab, setActiveTab] = useState(0);

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);

  // 6 Production App Modules (Matching your public/fb*.jpeg images)
  const modules = [
    {
      id: "hub",
      name: "Daily Fitness Hub",
      repo: "Mobile Client · Google Play",
      roleBadge: "Core Dashboard & Calories",
      img: "/fb3.jpeg",
      caption: "Daily Fitness Hub: Calorie Burn Ring, Daily Macro Budgets & Quick-Log Tracker",
      description:
        "The central wellness cockpit providing real-time tracking of daily caloric intake, macro breakdowns (protein, carbs, fat, fiber), and one-touch status dials for water, workouts, steps, and sleep.",
      features: [
        {
          title: "Dynamic Calorie & Macro Gauges",
          desc: "Calculates live remaining calories and visualizes real-time protein, carbs, fat, and fiber splits computed against personal BMI targets.",
        },
        {
          title: "Quick-Action Status Tracker",
          desc: "One-tap hydration logging, workout completion badges, real-time pedometer synchronization, and sleep goal monitoring.",
        },
        {
          title: "Active Streak Engine",
          desc: "Multi-day habit persistence with gamified fire badges encouraging consistent diet logging and physical activity.",
        },
        {
          title: "Intelligent Timezone Offsets",
          desc: "Utilizes client tzOffsetMinutes to ensure day roll-over happens accurately according to local regional time without streak corruption.",
        },
      ],
    },
    {
      id: "ai-coach",
      name: "AI Diet Coach",
      repo: "Context Engine · LLM Multi-Session",
      roleBadge: "Multimodal Voice & Text AI",
      img: "/fb1.jpeg",
      caption: "Context-Aware AI Diet Coach: Natural Language Consultations, Instant Meal Swaps & Voice Ask",
      description:
        "A conversational intelligence engine that ingests the user's active caloric budget, completed workouts, and dietary restrictions to provide culturally tailored Indian nutrition advice and one-tap diary logging.",
      features: [
        {
          title: "Context-Hydrated Multi-Session Chat",
          desc: "Every query dynamically loads current calorie consumption, remaining macros, and allergies to deliver medically and culturally sound guidance.",
        },
        {
          title: "Multimodal Voice Ask",
          desc: "Hands-free voice query input allowing users to describe their home-cooked Indian meals or ask for healthy substitutes on the fly.",
        },
        {
          title: "Instant Food Diary Logging",
          desc: "AI directly extracts nutritional components and provides a one-tap confirmation button to log items straight into the daily Food Diary.",
        },
        {
          title: "Safety & Dietary Guardrails",
          desc: "Built-in defensive prompt boundaries preventing unsafe extreme calorie deficits or contraindicated food recommendations.",
        },
      ],
    },
    {
      id: "diary",
      name: "6-Slot Indian Food Diary",
      repo: "Fitbharath_api · Nutrition Domain",
      roleBadge: "Culturally Tuned Nutrition",
      img: "/fb4.jpeg",
      caption: "6-Slot Food Diary: Breakfast, Mid-Morning, Lunch, Snacks, Dinner & Post-Dinner Macros",
      description:
        "Custom-tailored for traditional Indian eating patterns. Unlike Western 3-meal apps, FitBharat structures meals into 6 designated slots with instant macro calculating and Indian ingredient databases.",
      features: [
        {
          title: "6 Specialized Meal Slots",
          desc: "Dedicated tracking for Breakfast, Mid-Morning, Lunch, Evening Snacks, Dinner, and Post-Dinner to capture authentic Indian meal rhythms.",
        },
        {
          title: "Home-Cooked Indian Food Database",
          desc: "Curated database of regional Indian dishes with macro-accurate portion sizes (rotis, dals, sabzis, idlis, and traditional snacks).",
        },
        {
          title: "Real-Time Macro Accumulator",
          desc: "Instant reactive feedback updating total calories, protein, carbs, and fats remaining for the day as items are added.",
        },
        {
          title: "Macro-Matched Food Swaps",
          desc: "Smart swap suggestions allowing users to replace calorie-dense foods with high-protein, culturally familiar alternatives.",
        },
      ],
    },
    {
      id: "steps",
      name: "Steps & Sensor Sync",
      repo: "Mobile Sensors · Health Connect",
      roleBadge: "Hardware & Device Integration",
      img: "/fb5.jpeg",
      caption: "Pedometer & Activity Sync: Google Health Connect, Apple Health & Active Calorie Burn",
      description:
        "Seamless synchronization with mobile operating system health stores. Tracks daily steps, active walking duration, distance covered, and calculates dynamic active calorie burn.",
      features: [
        {
          title: "Google Health Connect & Apple Health",
          desc: "Unified sensor bridge pulling verified background step counts from native Android and iOS hardware layers.",
        },
        {
          title: "Phone Sensor Fallback",
          desc: "Standalone native pedometer algorithms ensure uninterrupted step counting even on devices lacking external health apps.",
        },
        {
          title: "Active Energy Burn Math",
          desc: "Calculates MET-based active calorie expenditure based on cadence, user weight, and duration of brisk walking.",
        },
        {
          title: "Treadmill & Manual Walk Logging",
          desc: "Quick manual logging tools for indoor workouts and treadmill sessions with speed and incline adjustments.",
        },
      ],
    },
    {
      id: "progress",
      name: "Transformation Engine",
      repo: "Analytics Domain · Trend Math",
      roleBadge: "Longitudinal Health Metrics",
      img: "/fb6.jpeg",
      caption: "Transformation Tracker: Weight Trends, Cadence Curves, BMI Gauges & Habit Consistency",
      description:
        "Longitudinal analytics visualizing user transformation. Tracks weigh-in milestones, BMI categorization, weekly logging cadence, and workout volume over 7-day, 30-day, and 90-day intervals.",
      features: [
        {
          title: "BMI Classification Gauge",
          desc: "Visual clinical indicators mapping user weight against WHO and Asian BMI cutoffs to track healthy weight loss progression.",
        },
        {
          title: "Net Weight Variance Math",
          desc: "Real-time calculation of total weight change against the user's initial baseline with projected target achievement timelines.",
        },
        {
          title: "Weekly Logging Cadence",
          desc: "Tracks calorie logging adherence and completed workout sessions to maintain accountability and motivation.",
        },
        {
          title: "Multi-Window Data Intervals",
          desc: "Fluid toggling across 7-day, 30-day, and customizable date ranges with responsive performance charts.",
        },
      ],
    },
    {
      id: "reports",
      name: "Clinical PDF & CSV Reports",
      repo: "Export Engine · Doctor-Ready Data",
      roleBadge: "Data Portability & Export",
      img: "/fb2.jpeg",
      caption: "Export Engine: Multi-Date Range PDF & CSV Generation for Physicians & Dietitians",
      description:
        "Comprehensive health data export suite allowing users to generate beautifully formatted PDF summaries or granular CSV spreadsheets of meals, workouts, hydration, and vitals.",
      features: [
        {
          title: "Doctor & Nutritionist Ready",
          desc: "Generates clean clinical PDF reports summarizing macro balances, hydration compliance, and weight trends for healthcare consultations.",
        },
        {
          title: "Granular CSV Spreadsheets",
          desc: "Full raw data exports covering timestamped meals, exact gram weights, workout heart rates, and daily sleep totals.",
        },
        {
          title: "Flexible Date Selection",
          desc: "Quick presets for Last 7 Days, Last 30 Days, Last 90 Days, or custom calendar date ranges.",
        },
        {
          title: "Selective Dataset Filtering",
          desc: "Customizable export toggles allowing users to choose exactly which metrics (e.g. nutrition only, or workouts only) to include.",
        },
      ],
    },
  ];

  return (
    <div
      ref={containerRef}
      className="bg-[#0a0a0a] min-h-screen text-[#EAE4D5] selection:bg-[#10B981] selection:text-black"
      style={{ fontFamily: "'Geist', sans-serif" }}>
      
      {/* ── Top Bar ── */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 sm:px-10 lg:px-20 py-6 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
        <button
          onClick={() => navigateWithTransition("/")}
          className="group flex items-center gap-3 text-xs tracking-[0.2em] uppercase transition-colors hover:text-[#10B981]">
          <span className="transition-transform group-hover:-translate-x-1 duration-300">
            ←
          </span>
          Archive
        </button>
        <div className="flex items-center gap-4">
          <a
            href="https://play.google.com/store/apps/details?id=com.fitbharat.zikrabyte&hl=en_IN"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] tracking-[0.2em] uppercase transition-all duration-300"
            style={{
              background: "rgba(16,185,129,0.12)",
              border: "1px solid rgba(16,185,129,0.35)",
              color: EMERALD,
            }}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
            Live on Google Play ↗
          </a>
        </div>
      </header>

      {/* ── Hero Section ── */}
      <section className="relative pt-36 sm:pt-44 pb-20 px-6 sm:px-10 lg:px-20 overflow-hidden">
        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="max-w-6xl mx-auto">
          
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span
              className="text-[11px] font-semibold tracking-[0.25em] uppercase px-3 py-1 rounded-sm"
              style={{
                background: "rgba(16,185,129,0.12)",
                color: EMERALD,
                border: "1px solid rgba(16,185,129,0.3)",
              }}>
              Production Release · Google Play
            </span>
            <span className="text-[11px] text-white/40 tracking-[0.2em] uppercase">
              Full-Stack Health & Nutrition Ecosystem
            </span>
          </div>

          <h1
            className="leading-none select-none tracking-tight mb-8"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(3.5rem, 10vw, 8.5rem)",
              textTransform: "uppercase",
              color: CREAM,
            }}>
            FitBharat
          </h1>

          <p
            className="text-lg sm:text-2xl font-light leading-relaxed max-w-3xl text-white/70 mb-10"
            style={{ fontFamily: "'Geist', sans-serif" }}>
            An Indian-first health, nutrition, and fitness ecosystem built across a distributed{" "}
            <span className="text-[#10B981] font-normal">Node.js / Express</span> backend,{" "}
            <span className="text-white font-normal">Next.js 15 Admin Console</span>, and a{" "}
            <span className="text-[#10B981] font-normal">Context-Aware AI Diet Coach</span> live on Google Play.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="https://play.google.com/store/apps/details?id=com.fitbharat.zikrabyte&hl=en_IN"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-sm text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300 hover:scale-[1.02]"
              style={{
                background: EMERALD,
                color: "#0a0a0a",
              }}>
              View on Google Play ↗
            </a>
            <a
              href="https://fitbharat.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-sm text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300 border border-white/20 hover:border-white/50 text-white/80">
              Web Portal Repo ↗
            </a>
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-16 mt-16 border-t border-white/10 text-xs tracking-[0.1em] uppercase">
            <div>
              <p className="text-white/40 mb-2">Role</p>
              <p className="text-white/90 font-medium">Full-Stack Architect & Backend Lead</p>
            </div>
            <div>
              <p className="text-white/40 mb-2">Status</p>
              <p className="text-[#10B981] font-medium">Live on Store</p>
            </div>
            <div>
              <p className="text-white/40 mb-2">Client</p>
              <p className="text-white/90 font-medium">Zikrabyte Solutions</p>
            </div>
            <div>
              <p className="text-white/40 mb-2">Stack</p>
              <p className="text-white/90 font-medium">TS · Node · Mongo · Next 15</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── Metrics Cards ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-10">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <MetricCard
            value="6 SLOTS"
            label="Indian Macro Diary"
            subtext="Breakfast to Post-Dinner custom slots mapped to authentic home-cooked meals."
            delay={0}
          />
          <MetricCard
            value="13 COLL."
            label="Automated Purge"
            subtext="Hourly node-cron cleanup across 13 MongoDB user-owned collections."
            delay={0.1}
          />
          <MetricCard
            value="7 DAYS"
            label="Deletion Grace Period"
            subtext="Full Play Store compliance with self-serve cancellation and state restore."
            delay={0.2}
          />
          <MetricCard
            value="< 100ms"
            label="API Micro-Latency"
            subtext="High-throughput Node/Express REST endpoints with timing-safe Brevo OTP."
            delay={0.3}
          />
        </div>
      </section>

      <Rule />

      {/* ── Interactive 6-Screen App Showcase ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-10">
        <div className="max-w-6xl mx-auto">
          <Fade>
            <Label>Mobile Experience Showcase</Label>
            <SectionHeading>Production App Architecture</SectionHeading>
            <Body className="mb-12">
              Explore the 6 core pillars of the live mobile application, engineered for real-world daily adherence across Indian dietary patterns and recovery cycles.
            </Body>
          </Fade>

          {/* Module Selector Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-none mb-10 border-b border-white/10">
            {modules.map((m, idx) => (
              <button
                key={m.id}
                onClick={() => setActiveTab(idx)}
                className={`px-5 py-3 rounded-sm text-xs uppercase tracking-[0.15em] whitespace-nowrap transition-all duration-300 ${
                  activeTab === idx
                    ? "bg-[#10B981] text-black font-semibold shadow-lg shadow-[#10B981]/20"
                    : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
                }`}>
                {m.name}
              </button>
            ))}
          </div>

          {/* Active Module Display */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Phone Mockup Container */}
            <div className="lg:col-span-5 flex justify-center">
              <div
                className="relative rounded-[2.5rem] p-3 sm:p-4 max-w-[340px] w-full transition-transform duration-700 hover:scale-[1.02]"
                style={{
                  background: "linear-gradient(145deg, #1f2421 0%, #0d0f0e 100%)",
                  border: "2px solid rgba(16,185,129,0.3)",
                  boxShadow: "0 25px 60px -15px rgba(0,0,0,0.8), 0 0 35px rgba(16,185,129,0.15)",
                }}>
                <div className="overflow-hidden rounded-[2rem] bg-black">
                  <img
                    src={modules[activeTab].img}
                    alt={modules[activeTab].name}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Description & Feature Cards */}
            <div className="lg:col-span-7">
              <span
                className="inline-block text-[10px] uppercase tracking-[0.3em] font-semibold px-3 py-1 rounded-sm mb-4"
                style={{
                  background: "rgba(16,185,129,0.15)",
                  color: EMERALD,
                  border: "1px solid rgba(16,185,129,0.25)",
                }}>
                {modules[activeTab].roleBadge}
              </span>

              <h3
                className="text-2xl sm:text-3xl font-bold uppercase mb-4 text-[#EAE4D5]"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                {modules[activeTab].name}
              </h3>

              <p className="text-sm sm:text-base leading-relaxed text-white/70 font-light mb-8">
                {modules[activeTab].description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {modules[activeTab].features.map((feat, fIdx) => (
                  <div
                    key={fIdx}
                    className="p-4 rounded-sm bg-white/[0.03] border border-white/5 hover:border-[#10B981]/30 transition-colors">
                    <p className="text-xs uppercase tracking-[0.1em] font-semibold text-[#10B981] mb-1.5">
                      {feat.title}
                    </p>
                    <p className="text-[12px] leading-relaxed text-white/50 font-light">
                      {feat.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Rule />

      {/* ── Deep Dive Architectural Pillars ── */}
      <section className="px-6 sm:px-10 lg:px-20 py-10">
        <div className="max-w-6xl mx-auto">
          <Fade>
            <Label>Systems Engineering</Label>
            <SectionHeading>Architectural Deep Dive</SectionHeading>
          </Fade>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            {/* Pillar 1 */}
            <div className="p-8 rounded-sm bg-[#121212] border border-white/5">
              <span className="text-xs text-[#10B981] font-mono tracking-widest uppercase">01 / Topology</span>
              <h4 className="text-xl font-bold uppercase mt-2 mb-4 text-[#EAE4D5]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                3-Tier Distributed Platform Suite
              </h4>
              <p className="text-xs leading-relaxed text-white/60 font-light">
                Architected across three decoupled services: <span className="text-white font-medium">Fitbharath_api</span> (Node/Express/MongoDB modular REST API), <span className="text-white font-medium">Fitbharath_Admin</span> (Next.js 15, Recharts & TipTap for user & nutrition governance), and <span className="text-white font-medium">Fitbharath_Website</span> (Framer Motion public portal with legal and marketing pages).
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="p-8 rounded-sm bg-[#121212] border border-white/5">
              <span className="text-xs text-[#10B981] font-mono tracking-widest uppercase">02 / Compliance</span>
              <h4 className="text-xl font-bold uppercase mt-2 mb-4 text-[#EAE4D5]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                7-Day Account Deletion Grace Lifecycle
              </h4>
              <p className="text-xs leading-relaxed text-white/60 font-light">
                Engineered full Google Play & App Store self-serve deletion compliance. Initiates a 7-day grace period with status hydration across auth endpoints, confirmation lifecycle emails via Brevo, and an automated hourly background cron job purging 13 user-owned collections upon expiry.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="p-8 rounded-sm bg-[#121212] border border-white/5">
              <span className="text-xs text-[#10B981] font-mono tracking-widest uppercase">03 / Intelligence</span>
              <h4 className="text-xl font-bold uppercase mt-2 mb-4 text-[#EAE4D5]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                Context-Aware AI Diet Coach Engine
              </h4>
              <p className="text-xs leading-relaxed text-white/60 font-light">
                Multi-session AI reasoning engine that dynamically ingests active user context: current daily calorie bounds, consumed macronutrients, logged workouts, and dietary guardrails. Provides conversational Indian meal advice and allows 1-tap food diary commits.
              </p>
            </div>

            {/* Pillar 4 */}
            <div className="p-8 rounded-sm bg-[#121212] border border-white/5">
              <span className="text-xs text-[#10B981] font-mono tracking-widest uppercase">04 / Precision</span>
              <h4 className="text-xl font-bold uppercase mt-2 mb-4 text-[#EAE4D5]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                Timezone-Safe Streak Bucketing
              </h4>
              <p className="text-xs leading-relaxed text-white/60 font-light">
                Prevents split-day streak corruption across global users by calculating day boundaries through client local-offset headers (<span className="text-[#10B981] font-mono">tzOffsetMinutes</span>). Ensures meal, water, step, and workout logs bucket into the correct calendar day regardless of server UTC time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer Navigation ── */}
      <footer className="px-6 sm:px-10 lg:px-20 py-24 border-t border-white/10 mt-20">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <button
            onClick={() => navigateWithTransition("/")}
            className="text-xs tracking-[0.2em] uppercase text-white/50 hover:text-white transition-colors">
            ← Return to Archive
          </button>
          <button
            onClick={() => navigateWithTransition("/smartedlabs")}
            className="group flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#10B981] hover:text-white transition-colors">
            Next Project: SmartEdLabs
            <span className="transition-transform group-hover:translate-x-1 duration-300">→</span>
          </button>
        </div>
      </footer>
    </div>
  );
}