import React from "react";
import {
  Mail,
  Github,
  Linkedin,
  MapPin,
  Globe,
  ShieldCheck,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { TRANSLATIONS } from "../i18n";

export default function Contact({ lang = "en" }) {
  const t = TRANSLATIONS[lang]?.contact || TRANSLATIONS.en.contact;
  const showcaseHref = lang === "tr" ? "/showcase/?lang=tr" : "/showcase/";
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

  const contactMethods = [
    {
      icon: Mail,
      label: t.emailTitle,
      href: "mailto:hessam.mamagani@gmail.com",
      external: false,
      color:
        "bg-blue-600 text-white dark:bg-sky-500/15 dark:text-sky-300 border border-blue-600 dark:border-sky-400/30 shadow-sm shadow-blue-600/20 dark:shadow-none",
      description: "hessam.mamagani@gmail.com",
    },
    {
      icon: MessageCircle,
      label: t.whatsappTitle,
      href: "https://wa.me/hessam.mamagani",
      external: true,
      color:
        "bg-emerald-600 text-white dark:bg-emerald-500/15 dark:text-emerald-300 border border-emerald-600 dark:border-emerald-400/30 shadow-sm shadow-emerald-600/20 dark:shadow-none",
      description: t.whatsappDesc,
    },
    {
      icon: Linkedin,
      label: t.linkedinTitle,
      href: "https://linkedin.com/in/hessam-mamagani",
      external: true,
      color:
        "bg-indigo-600 text-white dark:bg-violet-500/15 dark:text-violet-300 border border-indigo-600 dark:border-violet-400/30 shadow-sm shadow-indigo-600/20 dark:shadow-none",
      description: "linkedin.com/in/hessam-mamagani",
    },
    {
      icon: Github,
      label: t.githubTitle,
      href: "https://github.com/hessam-mamagani",
      external: true,
      color:
        "bg-slate-900 text-white dark:bg-slate-800 dark:text-slate-200 border border-slate-900 dark:border-slate-700",
      description: "github.com/hessam-mamagani",
    },
  ];

  const infoItems = [
    { icon: MapPin, text: t.loc },
    { icon: Globe, text: t.reloc },
  ];

  return (
    <section
      id="contact"
      className="py-20 bg-white dark:bg-[#0b1120] border-t border-indigo-100 dark:border-slate-800/80 transition-colors duration-300"
    >
      <div className="container mx-auto px-4 max-w-4xl" ref={ref}>
        <motion.div
          className="text-center mb-12"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeIn}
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

        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <motion.a
                key={method.label}
                href={method.href}
                target={method.external ? "_blank" : undefined}
                rel={method.external ? "noreferrer" : undefined}
                className="flex items-center gap-4 p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-slate-50/90 dark:bg-slate-900/80 card-elevated hover:border-indigo-400 dark:hover:border-sky-400/50"
                initial={{ opacity: 0, y: 24, scale: 0.985 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.985 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  className={`w-12 h-12 rounded-xl ${method.color} flex items-center justify-center flex-shrink-0`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    {method.label}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 truncate">
                    {method.description}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Full-Width Interactive Showcase Access Card */}
        <motion.a
          href={showcaseHref}
          className="group flex items-center justify-between gap-4 p-5 mb-10 rounded-2xl border border-indigo-200 dark:border-emerald-400/35 bg-gradient-to-r from-indigo-50 via-blue-50 to-sky-50 dark:from-emerald-500/10 dark:via-sky-500/10 dark:to-slate-900/80 card-elevated hover:border-indigo-400 dark:hover:border-emerald-400/60"
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
          transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 dark:from-emerald-500 dark:to-sky-500 text-white dark:text-slate-950 flex items-center justify-center flex-shrink-0 shadow-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-slate-900 dark:text-white">
                {t.showcaseTitle}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 truncate">
                {t.showcaseDesc}
              </p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-indigo-700 dark:text-emerald-300 flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
        </motion.a>

        <motion.div
          className="flex flex-wrap justify-center gap-6 text-sm text-slate-600 dark:text-slate-400"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          {infoItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <span key={index} className="flex items-center gap-2 font-medium">
                <Icon className="w-4 h-4 text-indigo-600 dark:text-sky-400" />
                {item.text}
              </span>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
