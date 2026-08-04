import { getAllPosts } from "@/lib/blog";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — Ashen Perera",
  description: "Thoughts on software engineering, AI, and building products.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <Nav />
      <main className="min-h-screen bg-ink-950 pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-400 mb-2">
            Writing
          </p>
          <h1 className="text-5xl font-black text-white mb-4">Blog</h1>
          <p className="text-lg text-slate-400 mb-16 max-w-xl leading-relaxed">
            Thoughts on software engineering, AI, and building products without
            the overhead.
          </p>

          {posts.length === 0 ? (
            <div className="text-center py-24 text-slate-500 text-sm">
              Posts coming soon.
            </div>
          ) : (
            <div className="divide-y divide-white/10">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="flex items-start justify-between py-6 group"
                >
                  <div className="flex-1 pr-6">
                    <h2 className="font-semibold text-white group-hover:text-violet-300 transition-colors mb-1.5 text-lg">
                      {post.title}
                    </h2>
                    <p className="text-sm text-slate-400 leading-relaxed mb-3">
                      {post.excerpt}
                    </p>
                    <div className="flex gap-1.5">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-0.5 bg-white/[0.04] text-slate-400 border border-white/10 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mt-1 shrink-0">
                    <span className="text-xs text-slate-500">
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    <span className="text-slate-600 group-hover:text-violet-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                      ↗
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
