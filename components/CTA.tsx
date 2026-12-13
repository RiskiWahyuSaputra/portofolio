"use client";

import { useRef } from "react";
import CtaSuitUp from "./CtaSuitUp";
import { motion, useInView } from "framer-motion";
import MagneticButton from "./MagneticButton";
import StrokeText from "./StrokeText";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "./LangContext";
import { CtaCats } from "./CtaCats";

const phoneDisplay = "Contact me at: +62 857-8991-0963";
const whatsappHref = "https://wa.me/6285789910963";

const t = {
  EN: {
    label: "Get In Touch",
    heading: "Let's work\ntogether",
    sub: "I'm open for opportunities & freelance projects",
    cta: "Contact Me",
    github: "View GitHub",
  },
  ID: {
    label: "Hubungi Saya",
    heading: "Mari bekerja\nbersama",
    sub: "Saya terbuka untuk peluang kerja & proyek freelance",
    cta: "Hubungi Saya",
    github: "Lihat GitHub",
  },
};

export default function CTA() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });
  // Cats' idle animations only run while the section is on screen
  const isOnScreen = useInView(ref);
  const { lang } = useLang();
  const tx = t[lang];

  return (
    <section
      ref={ref}
      id="contact"
      className="relative py-32 md:py-48 px-6 md:px-12 lg:px-24 bg-[#0a0a0a]"
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
        >
          <span className="text-sm font-mono text-white/40 tracking-widest uppercase">
            {tx.label}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.33, 1, 0.68, 1] }}
          className={`mt-14 md:mt-20 ${isInView ? "ctacats--on" : ""} ${isOnScreen ? "" : "ctacats--paused"}`}
        >
          <StrokeText
            text={tx.heading.replace(/\n/g, " ")}
            strokeColor="#A78BFA"
            fillColor="#F8FAFC"
            strokeWidth={1.4}
            drawDuration={1.6}
            fillDelay={0.2}
            stagger={0.05}
            ease="power2.out"
            fontSize={128}
            fontWeight={800}
            letterSpacing={-4}
            active={isInView}
            overlay={(layout) => <CtaCats layout={layout} />}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.33, 1, 0.68, 1] }}
          className="mt-16 md:mt-24 text-lg md:text-xl text-white/50 font-light"
        >
          {tx.sub}
        </motion.p>

        {/* Half-body character above the buttons; hover or tap to suit up */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.33, 1, 0.68, 1] }}
          className="relative mx-auto mt-12 md:mt-16 w-[200px] md:w-[260px] aspect-[380/500] [mask-image:linear-gradient(to_bottom,black_80%,transparent)]"
        >
          <CtaSuitUp
            label={lang === "EN" ? "Suit up" : "Ganti kostum"}
            alt={lang === "EN" ? "Illustration of Riski" : "Ilustrasi Riski"}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.33, 1, 0.68, 1] }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticButton
            className="px-8 py-4 bg-white text-black rounded-full text-sm font-medium tracking-wide hover:bg-white/90 transition-colors flex items-center gap-2"
            onClick={() => {
              window.location.href = whatsappHref;
            }}
          >
            {tx.cta}
            <ArrowUpRight size={16} />
          </MagneticButton>

          <a
            href="https://github.com/RiskiWahyuSaputra"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 border border-white/20 text-white rounded-full text-sm font-medium tracking-wide hover:bg-white/5 transition-colors"
          >
            {tx.github}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 pt-8 border-t border-white/5"
        >
          <p className="text-white/30 text-sm">{phoneDisplay}</p>
        </motion.div>
      </div>
    </section>
  );
}
