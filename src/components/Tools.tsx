"use client";

import { motion } from "framer-motion";
import Image from "next/image";

type Tool = { slug: string; name: string };

type Group = {
  label: string;
  blurb: string;
  tools: Tool[];
};

const groups: Group[] = [
  {
    label: "AI & Agents",
    blurb: "The layer that multiplies everything else.",
    tools: [
      { slug: "claude", name: "Claude" },
      { slug: "langchain", name: "LangChain" },
      { slug: "huggingface", name: "Hugging Face" },
      { slug: "ollama", name: "Ollama" },
      { slug: "python", name: "Python" },
    ],
  },
  {
    label: "Frontend",
    blurb: "Interfaces that feel fast because they are.",
    tools: [
      { slug: "nextdotjs", name: "Next.js" },
      { slug: "react", name: "React" },
      { slug: "typescript", name: "TypeScript" },
      { slug: "tailwindcss", name: "Tailwind CSS" },
      { slug: "framer", name: "Framer Motion" },
    ],
  },
  {
    label: "Backend & Data",
    blurb: "Boring, predictable, hard to break.",
    tools: [
      { slug: "nodedotjs", name: "Node.js" },
      // Oracle's Java marks aren't distributable, so the OpenJDK logo stands in.
      { slug: "openjdk", name: "Java" },
      { slug: "springboot", name: "Spring Boot" },
      { slug: "fastapi", name: "FastAPI" },
      { slug: "postgresql", name: "PostgreSQL" },
      { slug: "supabase", name: "Supabase" },
    ],
  },
  {
    label: "Cloud & DevOps",
    blurb: "Ship on Friday, sleep on Saturday.",
    tools: [
      { slug: "vercel", name: "Vercel" },
      { slug: "docker", name: "Docker" },
      { slug: "cloudflare", name: "Cloudflare" },
      { slug: "github", name: "GitHub" },
      { slug: "githubactions", name: "GitHub Actions" },
    ],
  },
  {
    label: "Product",
    blurb: "Design and money, handled.",
    tools: [
      { slug: "figma", name: "Figma" },
      { slug: "stripe", name: "Stripe" },
    ],
  },
];

const marqueeTools = groups.flatMap((g) => g.tools);

function ToolLogo({ slug, name, size = 20 }: Tool & { size?: number }) {
  return (
    <Image
      src={`/logos/${slug}.svg`}
      alt=""
      aria-hidden
      width={size}
      height={size}
      unoptimized
      className="shrink-0"
      style={{ width: size, height: size }}
      title={name}
    />
  );
}

export default function Tools() {
  return (
    <section id="stack" className="pb-32 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl mb-12"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-3">
            Tools I trust
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">
            The stack behind the speed.
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            Nothing here is chosen for the résumé. Every tool earns its place by
            making the next release faster or safer than the last.
          </p>
        </motion.div>
      </div>

      {/* Full-bleed marquee */}
      <div className="marquee-mask relative -mx-6 mb-16 overflow-hidden py-6 border-y border-white/[0.07]">
        <div className="marquee-track flex w-max gap-3">
          {[0, 1].map((pass) => (
            <div key={pass} className="flex gap-3 pr-3" aria-hidden={pass === 1}>
              {marqueeTools.map((tool) => (
                <div
                  key={`${pass}-${tool.slug}`}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07] whitespace-nowrap"
                >
                  <ToolLogo {...tool} size={18} />
                  <span className="text-sm font-medium text-slate-400">
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Grouped grid */}
      <div className="max-w-5xl mx-auto">
        {groups.map((group, i) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="grid md:grid-cols-[200px_1fr] gap-4 md:gap-8 py-7 border-t border-white/[0.07] first:border-t-0 md:first:pt-0"
          >
            <div>
              <h3 className="text-sm font-bold text-white mb-1">
                {group.label}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {group.blurb}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {group.tools.map((tool) => (
                <div
                  key={tool.slug}
                  className="group flex items-center gap-2.5 pl-3.5 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-violet-400/50 hover:bg-white/[0.08] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span className="opacity-80 group-hover:opacity-100 transition-opacity">
                    <ToolLogo {...tool} />
                  </span>
                  <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
