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
    <section className="hero-dark relative isolate min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 text-center pt-28 pb-24">

      {/* Drifting aurora blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob-a absolute -top-24 left-[8%] w-[38rem] h-[38rem] rounded-full bg-violet-600/25 blur-[110px]" />
        <div className="blob-b absolute top-[22%] right-[2%] w-[34rem] h-[34rem] rounded-full bg-fuchsia-700/20 blur-[120px]" />
        <div className="blob-c absolute -bottom-32 left-[30%] w-[40rem] h-[30rem] rounded-full bg-amber-500/10 blur-[130px]" />
      </div>

      {/* Vignette + grain */}
      <div aria-hidden className="hero-vignette pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden className="hero-grain pointer-events-none absolute inset-0 -z-10 mix-blend-overlay" />

      {/* Status badge */}
      <motion.div {...fadeUp(0)} className="mb-8">
        <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/10 text-sm text-slate-300">
          <span className="relative flex w-1.5 h-1.5">
            <span className="absolute inline-flex w-full h-full rounded-full bg-violet-400 opacity-75 animate-ping" />
            <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-violet-400" />
          </span>
          Available for new projects
        </span>
      </motion.div>

      {/* Eyebrow */}
      <motion.p
        {...fadeUp(0.1)}
        className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 mb-6"
      >
        Software Engineer · AI-Powered Delivery
      </motion.p>

      {/* Headline */}
      <motion.h1
        {...fadeUp(0.18)}
        className="font-extrabold tracking-[-0.03em] leading-[0.95] mb-8 max-w-4xl text-white text-5xl md:text-7xl"
      >
        <span className="block">I don&apos;t build demos.</span>
        <span className="block mt-1.5">
          I ship{" "}
          <span className="font-serif font-normal italic text-[#e0b088] tracking-normal">
            products.
          </span>
        </span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        {...fadeUp(0.28)}
        className="max-w-xl text-base md:text-lg text-slate-400 leading-relaxed mb-10"
      >
        Production-ready software — architecture, API, interface and deploy —
        delivered by one engineer moving at team speed.
      </motion.p>

      {/* CTAs */}
      <motion.div
        {...fadeUp(0.36)}
        className="flex flex-col sm:flex-row items-center gap-3"
      >
        <Link
          href="/#contact"
          className="group relative flex items-center gap-2 px-7 py-3.5 bg-violet-400 hover:bg-violet-300 text-[#050510] text-sm font-bold rounded-full transition-colors duration-200 ring-8 ring-violet-400/10 hover:ring-violet-400/20"
        >
          Let&apos;s talk
          <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
          </svg>
        </Link>
        <Link
          href="https://www.linkedin.com/in/ashen-perera-834747195/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-6 py-3.5 text-slate-400 text-sm font-semibold hover:text-white transition-colors group"
        >
          Connect on LinkedIn
          <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
          </svg>
        </Link>
      </motion.div>

    </section>
  );
}
