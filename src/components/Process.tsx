"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Listen & Scope",
    description:
      "We start with a call about the outcome you want — not the tech. I ask the uncomfortable questions early, so nothing expensive surfaces late.",
  },
  {
    number: "02",
    title: "Strategy & Architecture",
    description:
      "I map the system, choose the stack, and write the plan down. You approve scope, timeline and cost before a single line of code exists.",
  },
  {
    number: "03",
    title: "Build & Iterate",
    description:
      "You get working slices every week, not status updates. AI handles the boilerplate, I handle the judgement calls. Nothing is a black box.",
  },
  {
    number: "04",
    title: "Ship & Support",
    description:
      "Deploy, monitor, hand over clean documentation. I stay reachable after launch — the first weeks in production are the ones that matter.",
  },
];

export default function Process() {
  return (
    <section id="process" className="pt-28 pb-24 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl mb-16"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-3">
            How I work
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">
            A process built for{" "}
            <span className="text-violet-400">speed without surprises.</span>
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            Four steps, no agency theatre. You always know what is being built,
            what it costs, and when it lands.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative grid gap-10 md:grid-cols-4 md:gap-8">
          {/* Connector — horizontal on desktop, vertical on mobile */}
          <div
            aria-hidden
            className="hidden md:block absolute top-7 left-8 right-8 h-px bg-gradient-to-r from-violet-500/40 via-white/15 to-transparent"
          />
          <div
            aria-hidden
            className="md:hidden absolute left-7 top-8 bottom-8 w-px bg-gradient-to-b from-violet-500/40 via-white/15 to-transparent"
          />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative flex md:flex-col gap-5 md:gap-0"
            >
              <div className="relative z-10 shrink-0 w-14 h-14 rounded-2xl bg-[#060812] border border-white/10 flex items-center justify-center md:mb-6 group-hover:border-violet-400/60 transition-colors duration-300">
                <span className="text-sm font-black tracking-wider text-violet-400">
                  {step.number}
                </span>
              </div>

              <div className="pt-1 md:pt-0">
                <h3 className="text-lg font-bold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-5 p-6 sm:p-7 rounded-2xl bg-white/[0.04] border border-white/10"
        >
          <div>
            <p className="text-base font-bold text-white mb-1">
              Step one takes 30 minutes.
            </p>
            <p className="text-sm text-slate-400">
              Bring the problem — you&apos;ll leave with a straight answer on
              scope and feasibility.
            </p>
          </div>
          <Link
            href="/#contact"
            className="shrink-0 flex items-center gap-2 px-6 py-3 bg-white hover:bg-violet-300 text-ink-950 text-sm font-semibold rounded-full transition-colors duration-200"
          >
            Book a call
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
