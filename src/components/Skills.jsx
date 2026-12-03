import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Layers, Users, Plug, Package } from "lucide-react";
import { TRANSLATIONS } from "../i18n";

const SKILL_GROUPS = [
  [
    { name: "React 19 & Vite", level: 92 },
    { name: "Next.js 16 (App Router)", level: 88 },
    { name: "TypeScript", level: 88 },
    { name: "Tailwind CSS", level: 92 },
    { name: "iOS PWA / IndexedDB / Workbox", level: 88 },
  ],
  [
    { name: ".NET 10 / ASP.NET Core", level: 95 },
    { name: "OpenAI & Claude Agentic AI", level: 92 },
    { name: "SQL Server / EF Core / DuckDB", level: 90 },
    { name: "SignalR & Raw WebSockets", level: 88 },
    { name: "Python (MCP / ML / Automation)", level: 84 },
  ],
  [
    { name: "Clean Architecture & CQRS", level: 92 },
    { name: "Microsoft Azure & Docker", level: 88 },
    { name: "FIDO2 / WebAuthn / JWT / RBAC", level: 92 },
    { name: "SAP COM Interop & Playwright RPA", level: 90 },
    { name: "REST / SOAP & Sovos GİB Integration", level: 94 },
  ],
];

const STAT_META = [
  { value: 4, icon: Layers, suffix: "" },
  { value: 3, icon: Package, suffix: "" },
  { value: 2525, icon: Users, suffix: "+" },
  { value: 1190, icon: Plug, suffix: "+" },
];

const AnimatedCounter = ({ value, label, suffix = "", icon: Icon, locale }) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  const startedRef = useRef(false);

  useEffect(() => {
    if (!inView || startedRef.current) return;
    startedRef.current = true;

    const duration = 1200;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setCount(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 22, scale: 0.97 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 22, scale: 0.97 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/90 dark:border-slate-800/90 card-elevated hover:border-indigo-400 dark:hover:border-sky-400/50"
    >
      <div className="w-11 h-11 mb-3 rounded-xl bg-indigo-50 dark:bg-sky-500/15 border border-indigo-200 dark:border-sky-400/30 flex items-center justify-center">
        <Icon className="w-5 h-5 text-indigo-700 dark:text-sky-400" />
      </div>
      <h3 className="text-3xl md:text-4xl font-bold mb-1.5 text-slate-900 dark:text-white font-mono tracking-tight">
        {count.toLocaleString(locale)}
        <span className="text-indigo-600 dark:text-sky-400">{suffix}</span>
      </h3>
      <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 text-center font-medium">
        {label}
      </p>
    </motion.div>
  );
};

const SkillBar = ({ name, level, index, lang }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });
  const [displayPct, setDisplayPct] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!inView || startedRef.current) return;
    startedRef.current = true;

    const delayMs = index * 90;
    const duration = 950;
    let rafId = 0;
    const timeoutId = setTimeout(() => {
      const startTime = performance.now();
      const tick = (now) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayPct(Math.round(level * eased));
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplayPct(level);
        }
      };
      rafId = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      clearTimeout(timeoutId);
      cancelAnimationFrame(rafId);
    };
  }, [inView, level, index]);

  const pctText = lang === "tr" ? `%${displayPct}` : `${displayPct}%`;

  return (
    <div className="mb-4 last:mb-0" ref={ref}>
      <div className="flex justify-between mb-1.5 text-sm">
        <span className="font-medium text-slate-800 dark:text-slate-200">{name}</span>
        <span className="font-mono text-xs font-semibold text-indigo-700 dark:text-sky-400">
          {pctText}
        </span>
      </div>
      <div className="h-2.5 bg-slate-200/90 dark:bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          className="h-2.5 bg-gradient-to-r from-indigo-600 via-blue-600 to-sky-500 dark:from-sky-400 dark:to-emerald-400 rounded-full"
          initial={{ width: "0%" }}
          animate={inView ? { width: `${level}%` } : { width: "0%" }}
          transition={{
            duration: 0.95,
            delay: index * 0.09,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      </div>
    </div>
  );
};

export default function Skills({ lang = "en" }) {
  const t = TRANSLATIONS[lang]?.skills || TRANSLATIONS.en.skills;
  const locale = lang === "tr" ? "tr-TR" : "en-US";

  return (
    <section
      id="skills"
      className="py-20 bg-slate-100/80 dark:bg-[#050811] border-t border-indigo-100 dark:border-slate-800/80 transition-colors duration-300"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-14">
          <span className="inline-block font-mono text-xs font-bold tracking-wider text-indigo-700 dark:text-sky-400 mb-2">
            {t.kicker}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            {t.heading}
          </h2>
        </div>

        {/* Stat Counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-14">
          {STAT_META.map((stat, index) => (
            <AnimatedCounter
              key={index}
              value={stat.value}
              label={t.stats[index]}
              suffix={stat.suffix}
              icon={stat.icon}
              locale={locale}
            />
          ))}
        </div>

        {/* Skill Categories */}
        <div className="grid md:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((skills, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white dark:bg-slate-900/80 p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800/90 card-elevated hover:border-indigo-400 dark:hover:border-sky-400/50"
            >
              <h3 className="text-lg font-bold mb-5 text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
                {t.categories[idx]}
              </h3>
              <div>
                {skills.map((skill, sIdx) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    index={sIdx}
                    lang={lang}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
