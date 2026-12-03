import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { TRANSLATIONS } from "../i18n";

export default function About({ lang = "en" }) {
  const t = TRANSLATIONS[lang]?.about || TRANSLATIONS.en.about;
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const fadeIn = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55 },
    },
  };

  return (
    <section
      id="about"
      className="py-20 bg-white dark:bg-[#0b1120] border-t border-indigo-100 dark:border-slate-800/80 transition-colors duration-300"
    >
      <div className="container mx-auto px-4 max-w-6xl" ref={ref}>
        <motion.div
          className="text-center mb-14"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeIn}
        >
          <span className="inline-block font-mono text-xs font-bold tracking-wider text-indigo-700 dark:text-sky-400 mb-2">
            {t.kicker}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            {t.heading}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-10 items-center">
          <motion.div
            className="md:col-span-5"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.6 }}
          >
            <div className="rounded-2xl overflow-hidden border border-indigo-200/80 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 card-elevated aspect-[4/3]">
              <img
                src="/images/workspace.png"
                alt="Modern Development Workspace"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </motion.div>

          <motion.div
            className="md:col-span-7 space-y-5"
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={fadeIn}
          >
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              {t.subheading}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.p1Prefix}
              <strong className="text-slate-900 dark:text-white">PilzPortal</strong>
              {t.p1Mid1}
              <strong className="text-slate-900 dark:text-white">EvenTracer</strong>
              {t.p1Mid2}
              <strong className="text-slate-900 dark:text-white">InsightfulAI</strong>
              {t.p1Mid3}
              <strong className="text-slate-900 dark:text-white">WebRunner</strong>
              {t.p1Suffix}
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.p2Prefix}
              <strong className="text-slate-900 dark:text-white">GuardGit MCP</strong>,{" "}
              <strong className="text-slate-900 dark:text-white">FileDashboard MCP</strong>
              {lang === "tr" ? " ve " : ", and "}
              <strong className="text-slate-900 dark:text-white">Smart Commit Generator AI</strong>.
            </p>

            <div className="pt-2 space-y-4">
              <div>
                <h4 className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 mb-2.5">
                  {t.coreHeading}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    ".NET 10 / ASP.NET Core",
                    "React 19 / Next.js 16",
                    "OpenAI + Claude",
                    "Clean Arch / CQRS",
                    "Microsoft Azure",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-sm shadow-indigo-600/20 dark:bg-none dark:shadow-none dark:bg-sky-500/15 dark:text-sky-300 dark:border dark:border-sky-400/35"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 mb-2.5">
                  {t.specHeading}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    "TypeScript",
                    "SQL Server / DuckDB",
                    "SignalR / WebSockets",
                    "FIDO2 / WebAuthn",
                    "SAP COM + Playwright RPA",
                    "SEP-1865 MCP Apps",
                    "Docker / CI/CD",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg text-xs font-semibold bg-indigo-50/80 text-indigo-900 border border-indigo-200/80 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
