"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const reasons = [
  {
    label: "Full-stack delivery, solo",
    detail: "From architecture to deployment — no handoffs, no delays.",
  },
  {
    label: "AI accelerates everything",
    detail: "3–5× faster than traditional teams, no quality tradeoff.",
  },
  {
    label: "Team output, one hire",
    detail: "You get what a full team ships — without the overhead.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-ink-950 py-28 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-[300px_1fr] gap-16 items-center">

        {/* Photo + floating badge */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-ink-900 shadow-xl shadow-black/40">
            <div className="relative w-full aspect-[4/5]">
              <Image
                src="/images/Ashen_perera.png"
                alt="Ashen Perera"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
            <div className="px-5 py-4 bg-ink-900 border-t border-white/10">
              <p className="text-xs uppercase tracking-widest text-slate-500 mb-0.5">
                Software Engineer
              </p>
              <p className="text-sm font-bold text-white">Ashen Perera</p>
            </div>
          </div>

          {/* Floating AI badge */}
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-3 -right-3 z-10 flex items-center gap-2 px-3.5 py-2 bg-violet-400 text-ink-950 text-xs font-semibold rounded-full shadow-lg shadow-violet-500/30"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-ink-950 animate-pulse" />
            AI-Powered
          </motion.div>

          {/* Floating speed badge */}
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
            className="absolute -bottom-3 -left-3 z-10 flex items-center gap-2 px-3.5 py-2 bg-ink-800 text-slate-200 text-xs font-semibold rounded-full shadow-lg shadow-black/40 border border-white/10"
          >
            <svg className="w-3.5 h-3.5 text-violet-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
            </svg>
            Ships 3–5× faster
          </motion.div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-6">
            About
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
            One engineer.{" "}
            <span className="text-violet-400">AI</span>-powered.
            <br />
            <span className="font-serif font-normal italic text-[#e0b088]">
              Team output.
            </span>
          </h2>
          <p className="text-base text-slate-400 leading-relaxed mb-8">
            I&apos;m a software engineer who uses{" "}
            <span className="text-white font-semibold">AI</span> as a
            genuine force multiplier — not a buzzword. I design and ship
            scalable systems, full-stack products, and production
            infrastructure solo. You get the output of a full team without
            the coordination cost.
          </p>

          {/* Why hire me */}
          <ul className="space-y-4">
            {reasons.map((r) => (
              <li key={r.label} className="flex items-start gap-3">
                <span className="mt-1 w-4 h-4 rounded-full bg-violet-400/10 border border-violet-400/30 flex items-center justify-center shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                </span>
                <div>
                  <span className="text-sm font-semibold text-slate-200">
                    {r.label}
                  </span>
                  <span className="text-sm text-slate-500"> — {r.detail}</span>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>

      </div>
    </section>
  );
}
