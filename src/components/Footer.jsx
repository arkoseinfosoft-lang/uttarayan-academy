import { Instagram, Linkedin, Youtube } from "lucide-react";
import { NAV_SECTIONS } from "../data/content";

export default function Footer() {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 72;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: Math.max(0, offsetPosition), behavior: "smooth" });
      if (window.history.pushState) {
        window.history.pushState(null, "", `#${id}`);
      }
    }
  };

  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10">
          <div>
            <div className="flex items-center gap-2.5">
              <svg width="30" height="30" viewBox="0 0 64 64">
                <rect width="64" height="64" rx="14" fill="#FBF9F4" />
                <path
                  d="M12 40 A20 20 0 0 1 52 40"
                  stroke="#B8894A"
                  strokeWidth="3.5"
                  fill="none"
                  strokeLinecap="round"
                />
                <circle cx="32" cy="40" r="8" fill="#D9B67C" />
              </svg>
              <span className="font-display text-lg text-white">Uttarayan Academy</span>
            </div>
            <p className="mt-4 text-xs sm:text-sm leading-relaxed max-w-xs text-white/60">
              A premier coaching institute for competitive examinations,
              guiding disciplined preparation into examination success.
            </p>
            <div className="mt-6 flex items-center gap-3 sm:gap-4">
              {[Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-brass hover:text-brass-light"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow text-brass-light mb-3 sm:mb-4">Quick Links</p>
            <ul className="space-y-2 text-xs sm:text-sm">
              {NAV_SECTIONS.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={(e) => scrollToSection(e, s.id)}
                    className="hover:text-white transition-colors py-1 inline-block"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-brass-light mb-3 sm:mb-4">Reach Us</p>
            <ul className="space-y-2 text-xs sm:text-sm text-white/60">
              <li className="text-white/80">Hazratganj, Lucknow, Uttar Pradesh</li>
              <li>
                <a href="tel:+919876543210" className="hover:text-white transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li>
                <a href="mailto:admissions@uttarayanacademy.example" className="hover:text-white transition-colors break-all">
                  admissions@uttarayanacademy.example
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 sm:mt-14 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-6 sm:pt-8 text-xs text-white/40 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Uttarayan Academy. All rights reserved.</p>
          <p>Discipline before dawn. Distinction by design.</p>
        </div>
      </div>
    </footer>
  );
}
