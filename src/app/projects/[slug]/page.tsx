import { getProjectBySlug, getAllProjects } from "@/lib/projects";
import { MDXRemote } from "next-mdx-remote/rsc";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Architecture from "@/components/Architecture";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Ashen Perera`,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <Nav />
      <main className="min-h-screen bg-ink-950 pt-32 pb-24 px-6 overflow-x-clip">
        <div className="max-w-2xl mx-auto">
          {/* Back */}
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-white transition-colors mb-10"
          >
            ← Back to projects
          </Link>

          {/* Header */}
          <div className="mb-10">
            <div className="flex flex-wrap gap-1.5 mb-5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 bg-white/[0.04] text-slate-400 border border-white/10 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">
              {project.title}
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed mb-5">
              {project.fullDescription ?? project.description}
            </p>
            <div className="flex gap-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-500 hover:text-white transition-colors"
                >
                  GitHub ↗
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-violet-400 hover:text-violet-300 transition-colors"
                >
                  Live ↗
                </a>
              )}
            </div>
          </div>

          {/* Cover image */}
          {project.image && (
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/10 mb-10">
              <Image
                src={project.image}
                alt={project.imageAlt ?? project.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
            </div>
          )}

          {/* Gallery — additional screenshots, shown in full (no crop) */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="space-y-6 mb-10">
              {project.gallery.map((shot) => (
                <div
                  key={shot.src}
                  className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-ink-900"
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt ?? project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 672px"
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          )}

          {/* Architecture — breaks out to a slightly wider band than the prose */}
          {project.architecture && (
            <section className="relative left-1/2 w-screen -translate-x-1/2 my-12">
              <div className="max-w-4xl mx-auto px-6">
                <h2 className="text-2xl font-bold text-white mb-2">
                  Architecture
                </h2>
                <p className="text-sm text-slate-500 mb-4">
                  A high-level view. Drag nodes, or use the controls to zoom.
                </p>
                <Architecture
                  nodes={project.architecture.nodes}
                  edges={project.architecture.edges}
                  direction={project.architecture.direction}
                  height={project.architecture.height ?? 380}
                />
              </div>
            </section>
          )}

          {/* Content */}
          <article className="article-content">
            <MDXRemote source={project.content} />
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
