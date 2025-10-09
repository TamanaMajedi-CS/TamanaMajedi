import { motion } from "motion/react";
import { Link } from "react-router-dom";
import LaptopHero from "./LaptopHero.jsx";
import { PROFILE } from "../data/profile.js";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 }
  }
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } }
};

export default function Hero() {
  return (
    <header className="px-4 py-12 md:py-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        {/* Left column (text) */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="text-sm text-[var(--accent)]">
            👋 Hello, I’m
          </motion.p>

          <motion.h1 variants={item} className="mt-2 text-4xl md:text-6xl font-semibold leading-tight">
            <span className="block text-[var(--text)]">{PROFILE.name} —</span>
            <span className="block text-[var(--accent)]">{PROFILE.title}</span>
          </motion.h1>

          <motion.p variants={item} className="mt-4 text-[var(--muted)]">
            {PROFILE.headline}
          </motion.p>
          <motion.p variants={item} className="mt-2 text-[var(--muted)]">
            {PROFILE.welcome}
          </motion.p>

          <motion.div variants={item} className="mt-6 flex gap-3">
            {/* subtle lift on hover */}
            <motion.div whileHover={{ y: -2 }} whileTap={{ y: 0 }}>
              <Link to="/projects" className="btn">View My Projects</Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ y: 0 }}>
              <Link to="/contact" className="btn-secondary">Let’s Connect</Link>
            </motion.div>
          </motion.div>

          <motion.p variants={item} className="mt-4 text-sm text-[var(--muted)]">
            {PROFILE.availability}
          </motion.p>
        </motion.div>

        {/* Right column (laptop art) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
        >
          <LaptopHero />
        </motion.div>
      </div>
    </header>
  );
}
