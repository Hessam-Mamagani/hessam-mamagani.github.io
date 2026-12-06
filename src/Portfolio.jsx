import React, { useEffect, useState } from "react";
import Navigation from "./components/Navigation";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import { TRANSLATIONS } from "./i18n";
import {
  Github,
  Linkedin,
  Mail,
  FileText,
  ArrowUp,
  ArrowRight,
  ExternalLink,
  Cpu,
  ShieldCheck,
  Lock,
} from "lucide-react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  initInertialScroll,
  smoothScrollTo,
  smoothScrollToSelector,
} from "./utils/smoothScroll";

const ENTERPRISE_META = {
  pilzportal: {
    image: "/images/portal.webp",
    imageAlt: "PilzPortal Enterprise Operations Platform",
    urlLabel: "pilztr.online/portal",
    liveUrl: "https://www.pilztr.online/portal",
    accent: "indigo",
    tags: [".NET 10", "React 19 PWA", "SQL Server", "SignalR", "Voice AI + n8n", "Azure"],
  },
  eventracer: {
    image: "/images/eventracer.png",
    imageAlt: "EvenTracer Event & BI SaaS Platform",
    urlLabel: "eventracer.com",
    liveUrl: "https://www.eventracer.com/en",
    accent: "violet",
    tags: ["Next.js 16", "TypeScript", ".NET 10 CQRS", "SkiaSharp", "ElevenLabs AI", "Redis"],
  },
  insightfulai: {
    image: "/images/insightful_ai.png",
    imageAlt: "InsightfulAI Auth & LLM Microservice",
    urlLabel: "insightfulai.online",
    liveUrl: "https://www.insightfulai.online/",
    accent: "blue",
    tags: [".NET 9", "FIDO2 / WebAuthn", "199 RBAC", "OpenAI + Claude", "RAG", "React 19"],
  },
  webrunner: {
    image: null,
    liveUrl: null,
    accent: "slate",
    bannerBadge: ".NET 8 WPF/CLI + .NET 4.8 x86 COM IPC",
    bannerLines: [
      { text: "30 CLI Commands · 23 SAP T-Codes · 66 Legacy VBA Files Retired", cls: "text-amber-300" },
      { text: "Zero-NuGet Raw 0x1E SignalR WebSocket Piercing Corporate Firewall", cls: "text-slate-200" },
      { text: "Live TCMB XML -> OB08 Auto-Heal · 19 SQL Playwright Hotfixes", cls: "text-emerald-300" },
    ],
    tags: [".NET 8", "SAP GUI COM", "Playwright", "Raw 0x1E WS", "TCMB Auto-Heal", "WPF"],
  },
};

const OPEN_SOURCE_META = {
  guardgit: {
    accent: "indigo",
    iconImg: "/images/guardgit-icon.png",
    iconAlt: "GuardGit MCP Icon",
    terminalLines: [
      { text: "$ npx guardgit-mcp", cls: "text-emerald-300" },
      { text: "Secret & Entropy Shield · Structural JSON Key Diff", cls: "text-slate-200" },
      { text: "In-Memory git merge-tree · Atomic Commit Planner", cls: "text-sky-300" },
    ],
    badges: [
      {
        src: "https://glama.ai/mcp/servers/Hessam-Mamagani/guardgit-mcp/badges/score.svg",
        alt: "Glama GuardGit MCP Score",
        href: "https://glama.ai/mcp/servers/Hessam-Mamagani/guardgit-mcp",
      },
      {
        src: "https://img.shields.io/npm/v/guardgit-mcp?style=flat-square&color=0ea5e9&label=npm",
        alt: "npm version",
        href: "https://www.npmjs.com/package/guardgit-mcp",
      },
      {
        src: "https://img.shields.io/npm/dw/guardgit-mcp?style=flat-square&color=10b981&label=downloads",
        alt: "npm weekly downloads",
        href: "https://www.npmjs.com/package/guardgit-mcp",
      },
    ],
    tags: ["TypeScript", "SEP-1865 MCP", "Official Registry", "npm", "Glama A", "AGPL-3.0"],
    primaryHref: "https://github.com/Hessam-Mamagani/guardgit-mcp",
    secondaryHref: "https://www.npmjs.com/package/guardgit-mcp",
    glamaHref: "https://glama.ai/mcp/servers/Hessam-Mamagani/guardgit-mcp",
  },
  filedashboard: {
    accent: "blue",
    iconImg: "/images/filedashboard-icon.png",
    iconAlt: "FileDashboard MCP Icon",
    terminalLines: [
      { text: "$ uvx filedashboard-mcp", cls: "text-emerald-300" },
      { text: "On-Device KVKK/GDPR Masking (TCKN · IBAN · Email)", cls: "text-slate-200" },
      { text: "DuckDB RO SQL · scikit-learn IsolationForest ML", cls: "text-sky-300" },
    ],
    badges: [
      {
        src: "https://glama.ai/mcp/servers/Hessam-Mamagani/filedashboard-mcp/badges/score.svg",
        alt: "Glama FileDashboard MCP Score",
        href: "https://glama.ai/mcp/servers/Hessam-Mamagani/filedashboard-mcp",
      },
      {
        src: "https://img.shields.io/pypi/v/filedashboard-mcp?style=flat-square&color=3b82f6&label=PyPI",
        alt: "PyPI version",
        href: "https://pypi.org/project/filedashboard-mcp/",
      },
      {
        src: "https://img.shields.io/badge/license-AGPL--3.0-10b981?style=flat-square",
        alt: "AGPL-3.0 License",
        href: "https://github.com/Hessam-Mamagani/filedashboard-mcp/blob/main/LICENSE",
      },
    ],
    tags: ["Python", "DuckDB", "scikit-learn", "PyPI", "Official Registry", "Glama A", "AGPL-3.0"],
    primaryHref: "https://github.com/Hessam-Mamagani/filedashboard-mcp",
    secondaryHref: "https://pypi.org/project/filedashboard-mcp/",
    glamaHref: "https://glama.ai/mcp/servers/Hessam-Mamagani/filedashboard-mcp",
  },
  smartcommit: {
    accent: "violet",
    iconImg: "/images/smartcommit-icon.png",
    iconAlt: "Smart Commit Generator AI Icon",
    terminalLines: [
      { text: "VS Code · Cursor · Windsurf (Open VSX)", cls: "text-violet-300" },
      { text: "10 LLM Providers (OpenAI · Claude · Ollama +7)", cls: "text-slate-200" },
      { text: "18 Git/PR Commands · Nonce CSP · OIDC CI/CD", cls: "text-emerald-300" },
    ],
    badges: [
      {
        src: "https://img.shields.io/visual-studio-marketplace/v/Hessam-Mamagani.smart-commit-generator-ai?style=flat-square&color=7c3aed&label=VS%20Marketplace",
        alt: "VS Marketplace version",
        href: "https://marketplace.visualstudio.com/items?itemName=Hessam-Mamagani.smart-commit-generator-ai",
      },
      {
        src: "https://img.shields.io/visual-studio-marketplace/i/Hessam-Mamagani.smart-commit-generator-ai?style=flat-square&color=10b981&label=installs",
        alt: "VS Marketplace installs",
        href: "https://marketplace.visualstudio.com/items?itemName=Hessam-Mamagani.smart-commit-generator-ai",
      },
      {
        src: "https://img.shields.io/open-vsx/v/Hessam-Mamagani/smart-commit-generator-ai?style=flat-square&color=6366f1&label=Open%20VSX",
        alt: "Open VSX version",
        href: "https://open-vsx.org/extension/Hessam-Mamagani/smart-commit-generator-ai",
      },
    ],
    tags: ["VS Code API", "0 Deps", "10 LLMs", "18 Commands", "Nonce CSP"],
    primaryHref:
      "https://marketplace.visualstudio.com/items?itemName=Hessam-Mamagani.smart-commit-generator-ai",
    secondaryHref:
      "https://open-vsx.org/extension/Hessam-Mamagani/smart-commit-generator-ai",
  },
};

const ACCENT_MAP = {
  indigo: {
    pill: "bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/30",
    link: "text-indigo-700 hover:text-indigo-900 dark:text-emerald-400 dark:hover:text-emerald-300",
    banner: "from-slate-950 via-indigo-950 to-slate-900",
    badge: "bg-sky-500/15 border-sky-400/35 text-sky-300",
    icon: "text-sky-400",
  },
  violet: {
    pill: "bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-400/30",
    link: "text-violet-700 hover:text-violet-900 dark:text-violet-400 dark:hover:text-violet-300",
    banner: "from-slate-950 via-violet-950 to-slate-900",
    badge: "bg-violet-500/15 border-violet-400/35 text-violet-300",
    icon: "text-violet-400",
  },
  blue: {
    pill: "bg-blue-50 text-blue-800 border-blue-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-400/30",
    link: "text-blue-700 hover:text-blue-900 dark:text-sky-400 dark:hover:text-sky-300",
    banner: "from-slate-950 via-blue-950 to-slate-900",
    badge: "bg-emerald-500/15 border-emerald-400/35 text-emerald-300",
    icon: "text-emerald-400",
  },
  slate: {
    pill: "bg-slate-100 text-slate-800 border-slate-300 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/30",
    link: "text-indigo-700 hover:text-indigo-900 dark:text-amber-300 dark:hover:text-amber-200",
    banner: "from-slate-950 via-slate-900 to-indigo-950",
    badge: "bg-amber-500/15 border-amber-400/35 text-amber-300",
    icon: "text-amber-400",
  },
};

export default function Portfolio() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem("hm_theme") !== "light";
    } catch {
      return true;
    }
  });

  const [lang, setLang] = useState(() => {
    try {
      const p = new URLSearchParams(window.location.search).get("lang");
      if (p === "tr" || p === "en") return p;
      const saved = localStorage.getItem("hm_lang");
      if (saved === "tr" || saved === "en") return saved;
    } catch {}
    return "en";
  });

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const showcaseHref = lang === "tr" ? "/showcase/?lang=tr" : "/showcase/";

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add("dark");
    else root.classList.remove("dark");
    try {
      localStorage.setItem("hm_theme", isDark ? "dark" : "light");
    } catch {}
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", isDark ? "#050811" : "#0e255c");
  }, [isDark]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("hm_lang", lang);
    } catch {}
  }, [lang]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const cleanupScroll = initInertialScroll();
    try {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      const navEntry = performance.getEntriesByType("navigation")[0];
      const isReload = navEntry && navEntry.type === "reload";
      if (isReload) {
        if (window.location.hash) {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        }
        window.scrollTo({ top: 0, behavior: "auto" });
      } else if (window.location.hash) {
        const targetHash = window.location.hash;
        setTimeout(() => smoothScrollToSelector(targetHash), 160);
      }
    } catch {}

    const handleScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cleanupScroll();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => smoothScrollTo(0);

  const [projectsRef, projectsInView] = useInView({
    triggerOnce: true,
    threshold: 0.05,
  });

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#050811] text-slate-900 dark:text-slate-100 overflow-x-hidden transition-colors duration-300">
      {/* Top Scroll Progress Ribbon */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] origin-left z-[60] bg-gradient-to-r from-sky-300 via-blue-400 to-indigo-400 dark:from-emerald-400 dark:via-sky-400 dark:to-violet-500 pointer-events-none"
      />
      <Navigation
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        lang={lang}
        onSetLang={setLang}
      />

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`pt-20 pb-14 md:pt-32 md:pb-24 border-b border-blue-950/30 dark:border-slate-800/80 transition-colors duration-300 ${
          isDark ? "hero-obsidian" : "hero-daylight"
        }`}
      >
        <div className="container mx-auto px-4 max-w-6xl flex flex-col-reverse md:flex-row items-center gap-6 md:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="w-full md:w-2/3 text-center md:text-left"
          >
            <h1
              id="hero-name"
              className="text-3xl sm:text-5xl md:text-6xl font-bold mb-2.5 sm:mb-3 tracking-tight text-white"
            >
              Hessam Mamagani
            </h1>

            <p className="text-base sm:text-xl font-semibold mb-3.5 sm:mb-4 text-sky-200 dark:text-sky-300 leading-snug">
              {t.hero.role}
            </p>

            <p className="text-sm sm:text-base md:text-lg mb-5 text-blue-100/95 dark:text-slate-300 max-w-2xl mx-auto md:mx-0 leading-relaxed">
              {t.hero.summary}
            </p>

            {/* Clean Individual Stack Chips */}
            <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-5 sm:mb-6">
              {[
                ".NET 10",
                "React 19",
                "Next.js 16",
                "Azure",
                lang === "tr" ? "Kurumsal YZ & RAG" : "Enterprise AI & RAG",
                "SAP RPA",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md font-mono text-[11px] font-semibold bg-white/10 text-sky-50 border border-sky-200/30 backdrop-blur-sm dark:bg-slate-900/80 dark:text-sky-300 dark:border-slate-700/90"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Social Row */}
            <div className="flex justify-center md:justify-start gap-3 mb-6 sm:mb-7 items-center">
              {[
                { href: "https://github.com/hessam-mamagani", icon: Github, label: "GitHub Profile", external: true },
                { href: "https://linkedin.com/in/hessam-mamagani", icon: Linkedin, label: "LinkedIn Profile", external: true },
                { href: "mailto:hessam.mamagani@gmail.com", icon: Mail, label: "Email Contact", external: false },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.external ? "_blank" : undefined}
                    rel={s.external ? "noreferrer" : undefined}
                    aria-label={s.label}
                    className="w-10 h-10 rounded-xl inline-flex items-center justify-center bg-white/10 border border-sky-200/30 text-sky-50 hover:bg-white/20 hover:border-sky-200/70 hover:text-white dark:bg-slate-900/90 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:border-sky-400 dark:hover:text-sky-400 transition-all shadow-sm"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>

            {/* Responsive Balanced CTAs */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center md:justify-start gap-3">
              <motion.a
                href={showcaseHref}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-sky-400 via-blue-500 to-blue-600 dark:from-emerald-500 dark:to-sky-500 text-white dark:text-slate-950 shadow-lg shadow-blue-950/40 dark:shadow-sky-500/20 hover:brightness-110 hover:shadow-xl transition"
              >
                <ShieldCheck className="w-4 h-4" />
                {t.hero.ctaShowcase}
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollToSelector("#projects");
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="col-span-2 sm:col-span-1 inline-flex items-center justify-center px-5 py-3 rounded-xl font-semibold text-sm bg-white text-slate-950 hover:bg-blue-50 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 shadow-md transition"
              >
                {t.hero.ctaWork}
              </motion.a>
              <motion.a
                href={`/cv/Hessam_Mamagani_CV_EN.pdf?v=${__CV_VERSION__}`}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm bg-white/10 border border-sky-200/35 text-white hover:bg-white/20 hover:border-sky-200/70 dark:bg-slate-900/90 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800 dark:hover:border-sky-400 transition shadow-sm"
              >
                <FileText className="w-4 h-4 text-sky-300 dark:text-sky-400" />
                {t.hero.cvEn}
              </motion.a>
              <motion.a
                href={`/cv/Hessam_Mamagani_CV_TR.pdf?v=${__CV_VERSION__}`}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm bg-white/10 border border-sky-200/35 text-white hover:bg-white/20 hover:border-sky-200/70 dark:bg-slate-900/90 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800 dark:hover:border-sky-400 transition shadow-sm"
              >
                <FileText className="w-4 h-4 text-sky-300 dark:text-sky-400" />
                {t.hero.cvTr}
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            id="hero-portrait"
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="md:w-1/3 flex justify-center"
          >
            <div className="portrait-float p-1 md:p-1.5 rounded-full bg-gradient-to-br from-sky-300 via-blue-400 to-indigo-400 dark:from-emerald-400 dark:via-sky-400 dark:to-violet-500 shadow-xl md:shadow-2xl shadow-blue-950/50 dark:shadow-sky-500/20">
              <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-72 md:h-72 rounded-full overflow-hidden bg-slate-900 ring-2 md:ring-4 ring-[#13337d] dark:ring-[#050811]">
                <img
                  src="/profile.jpg"
                  alt="Hessam Mamagani"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/images/profile.jpg";
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <About lang={lang} />
      <Experience lang={lang} />

      {/* Featured Projects Section */}
      <section
        id="projects"
        className="py-24 bg-white dark:bg-[#0b1120] border-t border-indigo-100 dark:border-slate-800/80 transition-colors duration-300"
        ref={projectsRef}
      >
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={projectsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.55 }}
            className="text-center mb-14"
          >
            <span className="inline-block font-mono text-xs font-bold tracking-wider text-indigo-700 dark:text-sky-400 mb-2">
              {t.projects.kicker}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white tracking-tight">
              {t.projects.heading}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              {t.projects.subtitle}
            </p>
            <div className="mt-6 flex justify-center">
              <motion.a
                href={showcaseHref}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-600/25 dark:bg-none dark:shadow-none dark:bg-emerald-500/15 dark:text-emerald-300 dark:border dark:border-emerald-400/40 font-semibold text-sm hover:shadow-lg transition"
              >
                <ShieldCheck className="w-4 h-4 text-white dark:text-emerald-400" />
                {t.projects.showcaseBtn}
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>

          {/* Group 1: Enterprise Production Systems (2x2 Balanced Grid with Real Live Screenshots) */}
          <div className="mb-16">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-6">
              <h3 className="text-xs sm:text-sm font-mono font-bold tracking-wider text-slate-800 dark:text-slate-300">
                {t.projects.entHeading}
              </h3>
              <span className="text-xs font-mono font-semibold text-indigo-700 dark:text-slate-400">
                {t.projects.entSub}
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-7">
              {t.projects.enterprise.map((proj, idx) => {
                const meta = ENTERPRISE_META[proj.id];
                const st = ACCENT_MAP[meta.accent];
                return (
                  <motion.div
                    key={proj.id}
                    initial={{ opacity: 0, y: 28, scale: 0.985 }}
                    animate={
                      projectsInView
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 0, y: 28, scale: 0.985 }
                    }
                    transition={{
                      duration: 0.6,
                      delay: idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="bg-slate-50 dark:bg-slate-900/80 rounded-2xl overflow-hidden border border-slate-200/90 dark:border-slate-800/90 card-elevated hover:border-indigo-400 dark:hover:border-sky-400/50 flex flex-col"
                  >
                    {meta.image ? (
                      <div className="bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-col">
                        {/* Clean Browser Chrome Strip */}
                        <div className="h-8 px-3.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                          </div>
                          <span className="font-mono text-[10.5px] text-slate-400 truncate">
                            https://{meta.urlLabel}
                          </span>
                          <span className="w-8" />
                        </div>
                        <div className="aspect-[19/10] w-full overflow-hidden relative group bg-slate-950">
                          <img
                            src={meta.image}
                            alt={meta.imageAlt}
                            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                          <a
                            href={meta.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/45 transition-all duration-300 flex items-center justify-center"
                          >
                            <span className="opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-200 bg-white text-slate-900 px-4 py-2 rounded-lg text-xs font-semibold shadow-xl inline-flex items-center gap-1.5">
                              <ExternalLink className="w-3.5 h-3.5" />
                              {t.projects.visitSite}
                            </span>
                          </a>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-col">
                        <div className="h-8 px-3.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                          </div>
                          <span className="font-mono text-[10.5px] text-slate-400 truncate">
                            webrunner-rpa · sap-com-ipc
                          </span>
                          <span className="w-8" />
                        </div>
                        <div
                          className={`aspect-[19/10] w-full bg-gradient-to-br ${st.banner} p-5 flex flex-col justify-between text-white`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`px-2.5 py-1 rounded-md border text-[11px] font-mono font-semibold ${st.badge}`}
                            >
                              {meta.bannerBadge}
                            </span>
                            <Cpu className={`w-5 h-5 flex-shrink-0 ${st.icon}`} />
                          </div>
                          <div className="font-mono text-xs space-y-2.5 bg-black/45 p-4 rounded-xl border border-white/10">
                            {meta.bannerLines.map((line, i) => (
                              <div key={i} className={`truncate ${line.cls}`}>
                                &rarr; {line.text}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="p-6 flex-1 flex flex-col">
                      <div className="text-[11px] font-mono font-bold text-indigo-700 dark:text-slate-400 mb-1">
                        {proj.tier}
                      </div>
                      <h4 className="text-xl font-bold mb-2.5 text-slate-900 dark:text-white">
                        {proj.title}
                      </h4>
                      <p className="text-slate-600 dark:text-slate-300 text-sm mb-5 leading-relaxed flex-1">
                        {proj.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {meta.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`px-2.5 py-1 border text-xs font-semibold rounded-md ${st.pill}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex justify-between items-center pt-3.5 border-t border-slate-200 dark:border-slate-800 text-sm">
                        <span className="text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5 text-xs font-medium">
                          <Lock className="w-3.5 h-3.5" />
                          {proj.accessLabel}
                        </span>
                        {meta.liveUrl ? (
                          <a
                            href={meta.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className={`font-semibold transition-colors inline-flex items-center gap-1 ${st.link}`}
                          >
                            {t.projects.liveSite} <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <a
                            href={showcaseHref}
                            className={`font-semibold transition-colors inline-flex items-center gap-1 ${st.link}`}
                          >
                            {t.projects.interactiveDemo} <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Group 2: Published Open-Source Tools (3-Column Balanced Grid) */}
          <div>
            <div className="flex items-center justify-between flex-wrap gap-2 mb-6">
              <h3 className="text-xs sm:text-sm font-mono font-bold tracking-wider text-slate-800 dark:text-slate-300">
                {t.projects.ossHeading}
              </h3>
              <span className="text-xs font-mono font-semibold text-indigo-700 dark:text-emerald-400">
                {t.projects.ossSub}
              </span>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {t.projects.openSource.map((prod, idx) => {
                const meta = OPEN_SOURCE_META[prod.id];
                const st = ACCENT_MAP[meta.accent];
                const secondaryHref =
                  meta.secondaryHref === "/showcase/" ? showcaseHref : meta.secondaryHref;
                return (
                  <motion.div
                    key={prod.id}
                    initial={{ opacity: 0, y: 28, scale: 0.985 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.6,
                      delay: idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="bg-slate-50 dark:bg-slate-900/80 rounded-2xl overflow-hidden border border-slate-200/90 dark:border-slate-800/90 card-elevated hover:border-indigo-400 dark:hover:border-sky-400/50 flex flex-col"
                  >
                    <div
                      className={`bg-gradient-to-br ${st.banner} p-4 flex flex-col justify-between text-white border-b border-slate-800 min-h-[164px]`}
                    >
                      <div className="flex items-center justify-between gap-2.5 mb-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={meta.iconImg}
                            alt={meta.iconAlt || prod.title}
                            className="w-10 h-10 rounded-xl object-cover border border-white/15 shadow-md flex-shrink-0 bg-slate-950"
                            loading="lazy"
                          />
                          <span
                            className={`px-2 py-0.5 rounded border text-[10.5px] font-mono font-semibold truncate ${st.badge}`}
                          >
                            {prod.badge}
                          </span>
                        </div>
                      </div>
                      <div className="font-mono text-[11px] space-y-1 bg-black/40 p-2.5 rounded-xl border border-white/10">
                        {meta.terminalLines.map((line, i) => (
                          <div key={i} className={`truncate ${line.cls}`}>
                            {line.text}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                      <div className="text-[11px] font-mono font-bold text-indigo-700 dark:text-emerald-400 mb-1">
                        {prod.metric}
                      </div>
                      <h4 className="text-lg font-bold mb-2.5 text-slate-900 dark:text-white">
                        {prod.title}
                      </h4>
                      {meta.badges && meta.badges.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 mb-3.5">
                          {meta.badges.map((b) => (
                            <a
                              key={b.src}
                              href={b.href}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex hover:opacity-85 transition-opacity"
                            >
                              <img
                                src={b.src}
                                alt={b.alt}
                                className="h-5 w-auto rounded-[4px]"
                                loading="lazy"
                              />
                            </a>
                          ))}
                        </div>
                      )}
                      <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 leading-relaxed flex-1">
                        {prod.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {meta.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`px-2 py-0.5 border text-[11px] font-semibold rounded-md ${st.pill}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex justify-between items-center gap-2 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs font-semibold">
                        <div className="flex items-center gap-3">
                          <a
                            href={secondaryHref}
                            target={secondaryHref.startsWith("http") ? "_blank" : undefined}
                            rel={secondaryHref.startsWith("http") ? "noreferrer" : undefined}
                            className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                          >
                            {prod.secondaryLabel}
                          </a>
                          {meta.glamaHref && (
                            <a
                              href={meta.glamaHref}
                              target="_blank"
                              rel="noreferrer"
                              className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                            >
                              Glama
                            </a>
                          )}
                        </div>
                        <a
                          href={meta.primaryHref}
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-1 transition-colors ${st.link}`}
                        >
                          {prod.primaryLabel} <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Skills lang={lang} />
      <Contact lang={lang} />

      <footer className="bg-slate-950 text-slate-200 py-12 border-t border-slate-800">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold text-white mb-1">Hessam Mamagani</h3>
              <p className="text-sm text-slate-400">{t.footer.role}</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={showcaseHref}
                className="text-xs font-semibold text-sky-200 hover:text-white border border-sky-500/40 bg-sky-500/15 px-3 py-1.5 rounded-lg transition-colors"
              >
                {t.nav.showcase}
              </a>
              <a
                href={`/cv/Hessam_Mamagani_CV_EN.pdf?v=${__CV_VERSION__}`}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-slate-300 hover:text-white border border-slate-700 px-3 py-1.5 rounded-lg transition-colors"
              >
                CV (EN)
              </a>
              <a
                href={`/cv/Hessam_Mamagani_CV_TR.pdf?v=${__CV_VERSION__}`}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-slate-300 hover:text-white border border-slate-700 px-3 py-1.5 rounded-lg transition-colors"
              >
                CV (TR)
              </a>
              <a
                href="https://github.com/hessam-mamagani"
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-white transition-colors p-1.5"
                aria-label="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/in/hessam-mamagani"
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-white transition-colors p-1.5"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:hessam.mamagani@gmail.com"
                className="text-slate-400 hover:text-white transition-colors p-1.5"
                aria-label="Email Contact"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div className="border-t border-slate-800/80 mt-8 pt-6 text-center text-xs text-slate-500">
            <p>
              &copy; {new Date().getFullYear()} Hessam Mamagani. {t.footer.rights}
            </p>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            className="fixed right-5 bottom-5 p-3 rounded-xl bg-indigo-600 dark:bg-sky-500 text-white dark:text-slate-950 shadow-lg z-50"
            onClick={scrollToTop}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
