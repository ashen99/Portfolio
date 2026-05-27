import fs from "fs";
import path from "path";
import matter from "gray-matter";

const blogDir = path.join(process.cwd(), "content/blog");

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  content: string;
}

export function getAllPosts(): BlogPost[] {
  try {
    const files = fs.readdirSync(blogDir).filter((f) => f.endsWith(".mdx"));
    return files
      .map((file) => {
        const slug = file.replace(/\.mdx$/, "");
        const raw = fs.readFileSync(path.join(blogDir, file), "utf8");
        const { data, content } = matter(raw);
        return { slug, content, ...data } as BlogPost;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch {
    return [];
  }
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  try {
    const raw = fs.readFileSync(path.join(blogDir, `${slug}.mdx`), "utf8");
    const { data, content } = matter(raw);
    return { slug, content, ...data } as BlogPost;
  } catch {
    return undefined;
  }
}
