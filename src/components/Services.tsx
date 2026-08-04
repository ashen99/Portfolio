"use client";

import { motion } from "framer-motion";
import Link from "next/link";

type Service = {
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  icon: React.ReactNode;
};

const iconProps = {
  className: "w-6 h-6",
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor",
  strokeWidth: 1.5,
} as const;

const services: Service[] = [
  {
    title: "Agentic AI Development",
    tagline: "AI that does the work",
    description:
      "Autonomous agents, RAG pipelines, and LLM workflows wired into your real systems — not another chatbot demo. Scoped, evaluated, and shipped to production.",
    tags: ["Claude API", "LangChain", "RAG", "MCP", "Vector DBs"],
    icon: (
      <svg {...iconProps}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
        />
      </svg>
    ),
  },
  {
    title: "Full Stack Development",
    tagline: "Idea to production",
    description:
      "Architecture, API, database, interface and deploy — handled end to end by one engineer. No handoffs between teams, no translation loss, no waiting.",
    tags: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
    icon: (
      <svg {...iconProps}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
        />
      </svg>
    ),
  },
  {
    title: "SaaS & Product Engineering",
    tagline: "Built to charge money",
    description:
      "Auth, billing, multi-tenancy, dashboards, onboarding — the unglamorous machinery that turns a prototype into a product people pay for.",
    tags: ["Stripe", "Auth", "Multi-tenant", "Analytics", "Webhooks"],
    icon: (
      <svg {...iconProps}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
        />
      </svg>
    ),
  },
  {
    title: "Cloud & DevOps",
    tagline: "Deploys you forget about",
    description:
      "CI/CD, containers, infrastructure as code and observability set up properly the first time — so shipping on a Friday stops being a bad idea.",
    tags: ["Docker", "GitHub Actions", "Vercel", "Cloudflare", "IaC"],
    icon: (
      <svg {...iconProps}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-.41-8.98 4.5 4.5 0 018.42-1.98 3 3 0 013.66 3.7 3 3 0 01.66 5.94H6.75z"
        />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-ink-900 py-28 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl mb-14"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-3">
            What I offer
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">
            I build things that{" "}
            <span className="font-serif font-normal italic text-[#e0b088]">
              perform.
            </span>
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            Four services, one engineer, zero coordination overhead. Every
            engagement ends with something running in production — not a deck.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-5">
          {services.map((service, i) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative overflow-hidden bg-white/[0.03] rounded-2xl p-7 border border-white/10 hover:border-violet-400/40 hover:bg-white/[0.06] hover:-translate-y-1 transition-all duration-300"
            >
              {/* Corner glow on hover */}
              <div className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full bg-violet-400/0 group-hover:bg-violet-500/20 blur-2xl transition-colors duration-500" />

              <div className="relative">
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-11 h-11 rounded-xl bg-violet-400/10 border border-violet-400/20 text-violet-400 flex items-center justify-center group-hover:bg-violet-400 group-hover:text-ink-950 group-hover:border-violet-400 transition-colors duration-300">
                    {service.icon}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                    {service.tagline}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2.5">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-5">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 bg-white/[0.04] text-slate-400 border border-white/10 rounded-full group-hover:border-violet-400/25 group-hover:text-slate-300 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-2 text-sm"
        >
          <span className="text-slate-500">Not sure which one you need?</span>
          <Link
            href="/#contact"
            className="font-semibold text-violet-400 hover:text-violet-300 flex items-center gap-1 transition-colors group"
          >
            Tell me the problem instead
            <svg
              className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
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
