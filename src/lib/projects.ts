import fs from "fs";
import path from "path";
import matter from "gray-matter";

const projectsDir = path.join(process.cwd(), "content/projects");

export interface ArchitectureNode {
  id: string;
  label: string;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ArchitectureData {
  direction?: "LR" | "TB";
  height?: number;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  fullDescription?: string;
  tags: string[];
  github?: string;
  live?: string;
  image?: string;
  imageAlt?: string;
  gallery?: { src: string; alt?: string }[];
  architecture?: ArchitectureData;
  date: string;
  featured?: boolean;
  content: string;
}

export function getAllProjects(): Project[] {
  try {
    const files = fs.readdirSync(projectsDir).filter((f) => f.endsWith(".mdx"));
    return files
      .map((file) => {
        const slug = file.replace(/\.mdx$/, "");
        const raw = fs.readFileSync(path.join(projectsDir, file), "utf8");
        const { data, content } = matter(raw);
        return { slug, content, ...data } as Project;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch {
    return [];
  }
}

export function getProjectBySlug(slug: string): Project | undefined {
  try {
    const raw = fs.readFileSync(path.join(projectsDir, `${slug}.mdx`), "utf8");
    const { data, content } = matter(raw);
    return { slug, content, ...data } as Project;
  } catch {
    return undefined;
  }
}
