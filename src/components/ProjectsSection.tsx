import Link from "next/link";
import Image from "next/image";
import { getAllProjects } from "@/lib/projects";

export default function ProjectsSection() {
  const projects = getAllProjects().slice(0, 3);

  return (
    <section id="projects" className="bg-slate-50 py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-violet-500 mb-2">
              Projects
            </p>
            <h2 className="text-4xl font-black text-slate-900">
              Things I&apos;ve built.
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-sm text-slate-400 hover:text-slate-700 flex items-center gap-1 transition-colors"
          >
            View all ↗
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-20 text-slate-400 text-sm">
            Projects coming soon.
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-5">
            {projects.map((project) => (
              <div
                key={project.slug}
                className="bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all"
              >
                {project.image && (
                  <Link href={`/projects/${project.slug}`} className="block">
                    <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-100 mb-4 -mt-1">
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
                <h3 className="font-bold text-slate-900 text-lg mb-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="hover:text-blue-600 transition-colors"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="text-slate-500 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full"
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
                      className="text-xs text-slate-400 hover:text-slate-700 transition-colors"
                    >
                      GitHub ↗
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-violet-500 hover:text-blue-700 transition-colors"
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
    </section>
  );
}
