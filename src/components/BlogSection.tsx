import Link from "next/link";
import { getAllPosts } from "@/lib/blog";

export default function BlogSection() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <section id="blog" className="bg-white py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-violet-500 mb-2">
              Blog
            </p>
            <h2 className="text-4xl font-black text-slate-900">
              Writing & thoughts.
            </h2>
          </div>
          <Link
            href="/blog"
            className="text-sm text-slate-400 hover:text-slate-700 flex items-center gap-1 transition-colors"
          >
            Read all ↗
          </Link>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-20 text-slate-400 text-sm">
            Posts coming soon.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="flex items-center justify-between py-5 group"
              >
                <div>
                  <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors mb-1">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <div className="flex items-center gap-4 ml-6 shrink-0">
                  <span className="text-xs text-slate-400">
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  <span className="text-slate-300 group-hover:text-violet-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                    ↗
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
