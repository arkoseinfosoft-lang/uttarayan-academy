import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Menu, Phone, Sparkles, X } from "lucide-react";
import { NAV_SECTIONS } from "../data/content";

function Logo({ dark, onClick }) {
  return (
    <a
      href="#home"
      onClick={onClick}
      className="flex items-center gap-2.5 shrink-0"
      aria-label="Uttarayan Academy, back to top"
    >
      <svg width="34" height="34" viewBox="0 0 64 64" className="shrink-0">
        <rect width="64" height="64" rx="14" fill={dark ? "#1B1A18" : "#FBF9F4"} />
        <path
          d="M12 40 A20 20 0 0 1 52 40"
          stroke="#B8894A"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="32" cy="40" r="8" fill="#D9B67C" />
      </svg>
      <span className="leading-tight">
        <span className={`block font-display text-lg tracking-tight ${dark ? "text-ink" : "text-ink"}`}>
          Uttarayan
        </span>
        <span className="block eyebrow text-[0.55rem] text-brass-dark">Academy</span>
      </span>
    </a>
  );
}

export default function Navbar({ activeId }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const scrollToSection = useCallback((e, targetId) => {
    if (e) {
      e.preventDefault();
    }
    
    // Unlock body scroll immediately so browser can scroll
    document.body.style.overflow = "";
    setOpen(false);

    const el = document.getElementById(targetId);
    if (el) {
      const headerOffset = 72;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: "smooth",
      });

      if (window.history.pushState) {
        window.history.pushState(null, "", `#${targetId}`);
      }
    }
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || open
            ? "bg-white/95 backdrop-blur-md shadow-[0_2px_12px_rgba(27,26,24,0.06)] border-b border-ivory"
            : "bg-white/60 sm:bg-transparent backdrop-blur-sm sm:backdrop-blur-none"
        }`}
      >
        <nav className="mx-auto max-w-7xl px-4 sm:px-8 h-[72px] flex items-center justify-between">
          <Logo onClick={(e) => scrollToSection(e, "home")} />

          <ul className="hidden lg:flex items-center gap-8">
            {NAV_SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={(e) => scrollToSection(e, s.id)}
                  className={`relative text-sm font-semibold tracking-wide py-2 transition-colors ${
                    activeId === s.id ? "text-ink font-bold" : "text-stone hover:text-ink"
                  }`}
                >
                  {s.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-[2px] bg-brass transition-all duration-300 ${
                      activeId === s.id ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#admissions"
              onClick={(e) => scrollToSection(e, "admissions")}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-oxblood hover:shadow-md hover:shadow-oxblood/10"
            >
              <Sparkles size={14} className="text-brass-light" />
              Book Free Counselling
            </a>
          </div>

          <button
            type="button"
            className="lg:hidden relative p-2.5 -mr-1 rounded-xl text-ink hover:bg-ivory transition-colors"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </nav>

        {/* Mobile menu dropdown */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden bg-white border-t border-brass-light/30 shadow-xl"
            >
              <div className="px-5 py-5 max-h-[calc(100vh-80px)] overflow-y-auto">
                <ul className="flex flex-col gap-1.5">
                  {NAV_SECTIONS.map((s) => {
                    const isActive = activeId === s.id;
                    return (
                      <li key={s.id}>
                        <a
                          href={`#${s.id}`}
                          onClick={(e) => scrollToSection(e, s.id)}
                          className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                            isActive
                              ? "bg-brass/10 text-brass-dark font-bold pl-5 border-l-4 border-brass"
                              : "text-ink hover:bg-ivory active:bg-ivory/80"
                          }`}
                        >
                          <span>{s.label}</span>
                          <ChevronRight
                            size={18}
                            className={`transition-transform ${
                              isActive ? "text-brass-dark translate-x-0.5" : "text-stone/50"
                            }`}
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-5 pt-4 border-t border-ivory space-y-3">
                  <a
                    href="#admissions"
                    onClick={(e) => scrollToSection(e, "admissions")}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-sm font-semibold text-white shadow-md active:bg-oxblood transition-colors"
                  >
                    <Sparkles size={16} className="text-brass-light" />
                    Book Free Counselling
                  </a>

                  <a
                    href="tel:+919876543210"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-ivory bg-ivory/50 px-5 py-3 text-xs font-semibold text-stone hover:text-ink transition-colors"
                  >
                    <Phone size={14} className="text-brass" />
                    Call: +91 98765 43210
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile backdrop overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-ink/30 backdrop-blur-[2px] lg:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </>
  );
}
