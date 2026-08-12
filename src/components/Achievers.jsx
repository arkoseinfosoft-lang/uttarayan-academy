import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import SmartImage from "./SmartImage";
import { IMAGES } from "../data/images";
import { TESTIMONIALS } from "../data/content";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Achievers() {
  return (
    <section id="achievers" className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="absolute inset-0 opacity-[0.14]">
        <SmartImage src={IMAGES.achievers} alt="" className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/95 to-ink" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="eyebrow text-brass-light mb-4"
          >
            Achievers
          </motion.p>
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
            className="font-display text-4xl sm:text-5xl text-white leading-tight"
          >
            Results, not promises.
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={2}
            className="mt-5 text-white/60 max-w-lg"
          >
            A sample of candidates who trained with us. Illustrative profiles —
            replace with your institute's verified results before launch.
          </motion.p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.blockquote
              key={t.name}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              custom={i}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm transition-colors hover:border-brass/40"
            >
              <Quote size={26} className="text-brass" />
              <p className="mt-5 text-lg text-white/90 leading-relaxed font-display">
                “{t.quote}”
              </p>
              <footer className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brass/20 font-display text-brass-light">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-brass-light">{t.result}</p>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
