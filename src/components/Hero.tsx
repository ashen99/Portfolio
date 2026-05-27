"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero() {
  return (
    <section className="hero-gradient-soft min-h-screen flex flex-col items-center justify-center px-6 text-center pt-24 pb-20">

      {/* Status badge */}
      <motion.div {...fadeUp(0)} className="mb-8">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-white/60 shadow-sm text-sm text-slate-600">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
          Open to collaborations
        </span>
      </motion.div>

      {/* Eyebrow */}
      <motion.p
        {...fadeUp(0.1)}
        className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 mb-5"
      >
        Software Engineer · AI-Powered Delivery
      </motion.p>

      {/* Headline */}
      <motion.h1
        {...fadeUp(0.18)}
        className="font-extrabold tracking-tight leading-none mb-8 max-w-3xl"
      >
        <span className="block text-5xl md:text-7xl text-slate-800">
          Build faster.
        </span>
        <span className="block text-6xl md:text-8xl text-slate-900 mt-1">
          Ship smarter.
        </span>
        <span className="block text-5xl md:text-7xl mt-1">
          <span className="text-slate-800">Powered by </span>
          <span className="text-violet-500">AI.</span>
        </span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        {...fadeUp(0.28)}
        className="max-w-md text-base text-slate-700 leading-relaxed mb-10"
      >
        One engineer. AI as the multiplier. I design, build, and ship
        production-ready products — faster and leaner than a full team.
      </motion.p>

      {/* CTAs */}
      <motion.div
        {...fadeUp(0.36)}
        className="flex flex-col sm:flex-row items-center gap-3"
      >
        <Link
          href="https://www.linkedin.com/in/ashen-perera-834747195/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-700 text-white text-sm font-semibold rounded-full transition-all duration-200"
        >
          Connect on LinkedIn
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
          </svg>
        </Link>
        <Link
          href="/#contact"
          className="flex items-center gap-1.5 px-6 py-3 text-slate-600 text-sm font-semibold hover:text-slate-900 transition-colors group"
        >
          Work with me
          <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
          </svg>
        </Link>
      </motion.div>

    </section>
  );
}
