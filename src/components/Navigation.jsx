import React, { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { TRANSLATIONS } from "../i18n";
import { smoothScrollToSelector } from "../utils/smoothScroll";

export default function Navigation({
  isDark = true,
  onToggleTheme,
  lang = "en",
  onSetLang,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showIdentity, setShowIdentity] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const onHeroLight = !isDark && !isScrolled;
  const t = TRANSLATIONS[lang]?.nav || TRANSLATIONS.en.nav;
  const showcaseHref = lang === "tr" ? "/showcase/?lang=tr" : "/showcase/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
      const portrait = document.getElementById("hero-portrait");
      const name = document.getElementById("hero-name");
      if (portrait && name) {
        const portraitPast = portrait.getBoundingClientRect().bottom <= 68;
        const namePast = name.getBoundingClientRect().bottom <= 68;
        setShowIdentity(portraitPast && namePast);
      } else {
        setShowIdentity(window.scrollY > 340);
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const menuItems = [
    { name: t.about, href: "#about" },
    { name: t.experience, href: "#experience" },
    { name: t.projects, href: "#projects" },
    { name: t.skills, href: "#skills" },
    { name: t.contact, href: "#contact" },
  ];

  const scrollToSection = (e, href) => {
    e.preventDefault();
    setIsMenuOpen(false);
    smoothScrollToSelector(href);
  };

  return (
    <motion.nav
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/92 dark:bg-[#050811]/90 backdrop-blur-xl border-b border-indigo-200/70 dark:border-slate-800/80 shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 max-w-6xl flex justify-between items-center gap-3">
        <a
          href="#"
          onClick={(e) => scrollToSection(e, "#")}
          className="flex items-center gap-2 sm:gap-2.5 text-sm sm:text-base lg:text-lg font-bold tracking-tight text-slate-900 dark:text-white flex-shrink-0"
          aria-label="Hessam Mamagani"
        >
          <span className="relative w-9 h-9 flex-shrink-0">
            <span
              className={`absolute inset-0 rounded-lg font-extrabold text-xs grid place-items-center shadow-sm transition-all duration-300 ${
                onHeroLight
                  ? "bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-500 text-white ring-1 ring-sky-200/45"
                  : "bg-gradient-to-br from-indigo-600 via-blue-600 to-sky-500 dark:from-emerald-400 dark:via-sky-400 dark:to-violet-500 text-white dark:text-slate-950"
              } ${
                showIdentity
                  ? "opacity-0 scale-75 pointer-events-none"
                  : "opacity-100 scale-100"
              }`}
            >
              HM
            </span>
            <span
              className={`absolute inset-0 rounded-full p-[2px] bg-gradient-to-br from-indigo-600 via-blue-500 to-sky-400 dark:from-emerald-400 dark:via-sky-400 dark:to-violet-500 shadow-sm transition-all duration-300 ${
                showIdentity
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-75 pointer-events-none"
              }`}
            >
              <span className="block w-full h-full rounded-full overflow-hidden border-[1.5px] border-white dark:border-[#050811] bg-slate-900">
                <img
                  src="/profile.jpg"
                  alt=""
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/images/profile.jpg";
                  }}
                />
              </span>
            </span>
          </span>
          <span
            className={`transition-all duration-300 overflow-hidden whitespace-nowrap ${
              showIdentity ? "max-w-[200px] opacity-100" : "max-w-0 opacity-0"
            }`}
          >
            Hessam Mamagani
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-6">
          <ul className="flex items-center gap-5">
            {menuItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`text-sm font-medium transition-colors ${
                    onHeroLight
                      ? "text-blue-100 hover:text-white"
                      : "text-slate-700 hover:text-indigo-700 dark:text-slate-300 dark:hover:text-sky-400"
                  }`}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={showcaseHref}
              className={`h-8 px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${
                onHeroLight
                  ? "bg-gradient-to-r from-sky-400 to-blue-500 text-slate-950 font-bold hover:brightness-110 shadow-sm shadow-blue-950/30"
                  : "bg-gradient-to-r from-indigo-600 to-blue-600 text-white hover:from-indigo-700 hover:to-blue-700 shadow-sm shadow-indigo-600/25 dark:bg-none dark:bg-emerald-500/15 dark:text-emerald-300 dark:border dark:border-emerald-400/35 dark:shadow-none dark:hover:bg-emerald-500/25"
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              {t.showcase}
            </a>
            <a
              href={`/cv/Hessam_Mamagani_CV_EN.pdf?v=${__CV_VERSION__}`}
              target="_blank"
              rel="noreferrer"
              className={`h-8 px-2.5 rounded-lg text-xs font-semibold inline-flex items-center transition-all ${
                onHeroLight
                  ? "bg-white text-slate-950 hover:bg-blue-50 shadow-sm"
                  : "bg-slate-900 text-white hover:bg-slate-800 dark:bg-sky-500/15 dark:text-sky-300 dark:border dark:border-sky-400/35 dark:hover:bg-sky-500/25"
              }`}
            >
              CV (EN)
            </a>
            <a
              href={`/cv/Hessam_Mamagani_CV_TR.pdf?v=${__CV_VERSION__}`}
              target="_blank"
              rel="noreferrer"
              className={`h-8 px-2.5 rounded-lg text-xs font-semibold inline-flex items-center border transition-all ${
                onHeroLight
                  ? "bg-white/10 text-white border-sky-200/35 hover:bg-white/20 hover:border-sky-200/70"
                  : "bg-white text-slate-800 border-slate-300 hover:border-indigo-500 hover:text-indigo-700 dark:bg-slate-800/80 dark:text-slate-200 dark:border-slate-700 dark:hover:bg-slate-700 dark:hover:text-white"
              }`}
            >
              CV (TR)
            </a>

            {/* EN / TR Language Toggle */}
            <div
              className={`h-8 inline-flex items-center rounded-lg p-0.5 border transition-colors ${
                onHeroLight
                  ? "bg-slate-950/35 border-sky-200/30"
                  : "bg-slate-100 border-slate-300 dark:bg-slate-900 dark:border-slate-700"
              }`}
            >
              <button
                type="button"
                onClick={() => onSetLang("en")}
                className={`h-full px-2 rounded-md font-mono text-[11px] font-bold transition-colors ${
                  lang === "en"
                    ? onHeroLight
                      ? "bg-sky-400 text-slate-950"
                      : "bg-indigo-600 text-white dark:bg-sky-400 dark:text-slate-950"
                    : onHeroLight
                      ? "text-blue-100 hover:text-white"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onSetLang("tr")}
                className={`h-full px-2 rounded-md font-mono text-[11px] font-bold transition-colors ${
                  lang === "tr"
                    ? onHeroLight
                      ? "bg-sky-400 text-slate-950"
                      : "bg-indigo-600 text-white dark:bg-sky-400 dark:text-slate-950"
                    : onHeroLight
                      ? "text-blue-100 hover:text-white"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                TR
              </button>
            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? t.lightTitle : t.darkTitle}
              title={isDark ? t.lightTitle : t.darkTitle}
              className={`h-8 w-8 rounded-lg inline-flex items-center justify-center border transition-colors ${
                onHeroLight
                  ? "border-sky-200/35 bg-white/10 text-sky-100 hover:bg-white/20"
                  : "border-slate-300 bg-white text-indigo-700 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-900 dark:text-amber-300 dark:hover:bg-slate-800"
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Actions */}
        <div className="lg:hidden flex items-center gap-1.5">
          <div
            className={`h-9 inline-flex items-center rounded-lg p-0.5 border transition-colors ${
              onHeroLight
                ? "bg-slate-950/35 border-sky-200/30"
                : "bg-white/90 border-slate-300 dark:bg-slate-900/90 dark:border-slate-700"
            }`}
          >
            <button
              type="button"
              onClick={() => onSetLang("en")}
              className={`h-full px-2 rounded-md font-mono text-[11px] font-bold ${
                lang === "en"
                  ? onHeroLight
                    ? "bg-sky-400 text-slate-950"
                    : "bg-indigo-600 text-white dark:bg-sky-400 dark:text-slate-950"
                  : onHeroLight
                    ? "text-blue-100"
                    : "text-slate-600 dark:text-slate-400"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onSetLang("tr")}
              className={`h-full px-2 rounded-md font-mono text-[11px] font-bold ${
                lang === "tr"
                  ? onHeroLight
                    ? "bg-sky-400 text-slate-950"
                    : "bg-indigo-600 text-white dark:bg-sky-400 dark:text-slate-950"
                  : onHeroLight
                    ? "text-blue-100"
                    : "text-slate-600 dark:text-slate-400"
              }`}
            >
              TR
            </button>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? t.lightTitle : t.darkTitle}
            className={`h-9 w-9 rounded-lg inline-flex items-center justify-center border transition-colors ${
              onHeroLight
                ? "border-sky-200/35 bg-white/10 text-sky-100"
                : "border-slate-300 bg-white/90 text-indigo-700 dark:border-slate-700 dark:bg-slate-900/90 dark:text-amber-300"
            }`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <motion.button
            type="button"
            className={`flex items-center justify-center h-9 w-9 rounded-lg border transition-colors ${
              onHeroLight
                ? "border-sky-200/35 bg-white/10 text-white"
                : "border-slate-300 bg-white/90 text-slate-800 dark:border-slate-700 dark:bg-slate-900/90 dark:text-white"
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileTap={{ scale: 0.92 }}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="lg:hidden bg-white dark:bg-[#0b1120] border-b border-indigo-200/80 dark:border-slate-800 shadow-2xl absolute top-full left-0 right-0"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="py-4 px-4 space-y-1">
              {menuItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="block py-2.5 px-3 text-slate-800 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-slate-800/80 rounded-lg font-medium transition-colors"
                    onClick={(e) => scrollToSection(e, item.href)}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
              <li className="pt-3 flex flex-col gap-2.5">
                <a
                  href={showcaseHref}
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-3 bg-gradient-to-r from-indigo-600 to-blue-600 dark:from-emerald-600 dark:to-sky-600 text-white rounded-lg text-sm font-semibold"
                >
                  <ShieldCheck className="w-4 h-4" />
                  {t.showcaseLong}
                </a>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`/cv/Hessam_Mamagani_CV_EN.pdf?v=${__CV_VERSION__}`}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[44px] inline-flex items-center justify-center px-3 bg-slate-900 dark:bg-sky-700 text-white rounded-lg text-sm font-semibold"
                  >
                    CV (EN)
                  </a>
                  <a
                    href={`/cv/Hessam_Mamagani_CV_TR.pdf?v=${__CV_VERSION__}`}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[44px] inline-flex items-center justify-center px-3 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg text-sm font-semibold"
                  >
                    CV (TR)
                  </a>
                </div>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
