import { getAllProjects } from "@/lib/projects";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects — Ashen Perera",
  description: "A collection of things I've built — products, tools, and experiments.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <>
      <Nav />
      <main className="min-h-screen bg-ink-950 pt-32 pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-2">
            Work
          </p>
          <h1 className="text-5xl font-black text-white mb-4">Projects</h1>
          <p className="text-lg text-slate-400 mb-16 max-w-xl leading-relaxed">
            A collection of things I&apos;ve built — products, tools, and
            experiments using AI-powered engineering.
          </p>

          {projects.length === 0 ? (
            <div className="text-center py-24 text-slate-500 text-sm">
              Projects coming soon.
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-5">
              {projects.map((project) => (
                <div
                  key={project.slug}
                  className="group bg-white/[0.03] rounded-2xl p-6 border border-white/10 hover:border-violet-400/40 hover:bg-white/[0.06] hover:-translate-y-1 transition-all duration-300"
                >
                  {project.image && (
                    <Link href={`/projects/${project.slug}`} className="block">
                      <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-white/10 mb-4 -mt-1">
                        <Image
                          src={project.image}
                          alt={project.imageAlt ?? project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover"
                        />
                      </div>
                    </Link>
                  )}
                  <h2 className="font-bold text-white text-lg mb-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="hover:text-violet-300 transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h2>
                  <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 bg-white/[0.04] text-slate-400 rounded-full border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-slate-500 hover:text-white transition-colors"
                      >
                        GitHub ↗
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-violet-400 hover:text-violet-300 transition-colors"
                      >
                        Live ↗
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
