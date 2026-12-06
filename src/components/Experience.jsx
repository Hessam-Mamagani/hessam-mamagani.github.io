import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Briefcase, GraduationCap, Code } from "lucide-react";
import { TRANSLATIONS } from "../i18n";

const EXP_META = [
  {
    icon: Code,
    badgeStyle:
      "bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-indigo-600/25 dark:bg-none dark:bg-sky-500/20 dark:text-sky-300 dark:border dark:border-sky-400/40",
  },
  {
    icon: GraduationCap,
    badgeStyle:
      "bg-gradient-to-br from-blue-700 to-cyan-600 text-white shadow-blue-700/20 dark:bg-none dark:bg-emerald-500/20 dark:text-emerald-300 dark:border dark:border-emerald-400/40",
  },
  {
    icon: Briefcase,
    badgeStyle:
      "bg-slate-800 text-white dark:bg-slate-800 dark:text-slate-300 dark:border dark:border-slate-700",
  },
];

export default function Experience({ lang = "en" }) {
  const t = TRANSLATIONS[lang]?.experience || TRANSLATIONS.en.experience;
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="experience"
      className="py-20 bg-slate-100/80 dark:bg-[#050811] border-t border-indigo-100 dark:border-slate-800/80 transition-colors duration-300"
    >
      <div className="container mx-auto px-4 max-w-4xl" ref={ref}>
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.55 }}
        >
          <span className="inline-block font-mono text-xs font-bold tracking-wider text-indigo-700 dark:text-sky-400 mb-2">
            {t.kicker}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-3">
            {t.heading}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="relative">
          <motion.div
            className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-400 via-blue-400 to-slate-200 dark:from-sky-400 dark:via-emerald-400/60 dark:to-slate-800 hidden md:block origin-top"
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />

          {t.items.map((exp, index) => {
            const meta = EXP_META[index] || EXP_META[2];
            const Icon = meta.icon;
            return (
              <motion.div
                key={index}
                className="relative flex gap-6 mb-8 last:mb-0"
                initial={{ opacity: 0, y: 28, scale: 0.985 }}
                animate={
                  inView
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 28, scale: 0.985 }
                }
                transition={{
                  duration: 0.65,
                  delay: index * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="hidden md:flex flex-shrink-0 w-16 items-start justify-center pt-2">
                  <div className="rounded-xl bg-slate-100 dark:bg-[#050811] z-10">
                    <motion.div
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.7, opacity: 0 }}
                      transition={{ duration: 0.45, delay: index * 0.14 + 0.1 }}
                      className={`w-10 h-10 rounded-xl ${meta.badgeStyle} flex items-center justify-center shadow-md`}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.div>
                  </div>
                </div>

                <div className="flex-1 bg-white dark:bg-slate-900/80 rounded-2xl p-6 card-elevated border border-slate-200/90 dark:border-slate-800/90 hover:border-indigo-400 dark:hover:border-sky-400/50">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {exp.title}
                      </h3>
                      {exp.subtitle && (
                        <p className="text-sm text-indigo-700 dark:text-sky-400 font-semibold mt-0.5">
                          {exp.subtitle}
                        </p>
                      )}
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                        {exp.company} &middot; {exp.location}
                      </p>
                    </div>
                    <span className="inline-flex items-center self-start font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-800 border border-indigo-200/80 dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700 whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {exp.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="text-sm text-slate-700 dark:text-slate-300 flex items-start leading-relaxed"
                      >
                        <span className="text-indigo-600 dark:text-sky-400 mr-2.5 mt-1 flex-shrink-0 text-xs">
                          &#x25B8;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
