import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_SECTIONS } from "../data/content";

function Logo({ dark }) {
  return (
    <a
      href="#home"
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
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(184,137,74,0.25)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-5 sm:px-8 h-[72px] flex items-center justify-between">
        <Logo />

        <ul className="hidden lg:flex items-center gap-9">
          {NAV_SECTIONS.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={`relative text-sm font-semibold tracking-wide py-2 transition-colors ${
                  activeId === s.id ? "text-ink" : "text-stone hover:text-ink"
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

        <div className="hidden lg:block">
          <a
            href="#admissions"
            className="inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-oxblood"
          >
            Book Free Counselling
          </a>
        </div>

        <button
          className="lg:hidden p-2 text-ink"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-white border-t border-brass-light/40"
          >
            <ul className="px-6 py-4 flex flex-col gap-1">
              {NAV_SECTIONS.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={() => setOpen(false)}
                    className={`block py-3 text-base font-semibold border-b border-ivory ${
                      activeId === s.id ? "text-brass-dark" : "text-ink"
                    }`}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
              <li className="pt-4">
                <a
                  href="#admissions"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white"
                >
                  Book Free Counselling
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
