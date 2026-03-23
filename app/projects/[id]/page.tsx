import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import fs from "fs";
import path from "path";
import projectsData from "../../data/projects.json";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
import "katex/dist/katex.min.css";

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    id: project.id,
  }));
}

export default async function ProjectPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  // Define explicitly where md files live
  const markdownPath = path.join(process.cwd(), "app/data/content", `${id}.md`);
  const htmlPath = path.join(process.cwd(), "app/data/content", `${id}.html`);
  
  let content = "Content for this project serves as a placeholder.";
  let isHtml = false;
  
  try {
    if (fs.existsSync(markdownPath)) {
      content = fs.readFileSync(markdownPath, "utf-8");
    } else if (fs.existsSync(htmlPath)) {
      content = fs.readFileSync(htmlPath, "utf-8");
      isHtml = true;
    }
  } catch (err) {
    console.error(`Failed to read content for ${id}`, err);
  }

  return (
    <article className="max-w-4xl mx-auto py-8 lg:py-12 flex flex-col gap-10">
      {/* Header section */}
      <header className="space-y-4">
        <Link 
          href="/projects" 
          className="inline-flex items-center text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors mb-2"
        >
          &larr; Back to Projects
        </Link>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 rounded-full bg-zinc-100 text-zinc-700 text-xs font-semibold uppercase tracking-wider">
              {tag}
            </span>
          ))}
        </div>
        
        <h1 className="academic-title text-4xl sm:text-5xl leading-tight text-zinc-900">
          {project.title}
        </h1>
        
        <div className="flex items-center gap-3 text-zinc-500 font-serif italic text-lg mt-2">
          {project.author && project.author.length > 0 && <span>{project.author.join(", ")}</span>}
          {project.author && project.author.length > 0 && project.date && <span>&middot;</span>}
          {project.date && <span>{new Date(project.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>}
        </div>
      </header>

      {/* Main image gallery */}
      {project.images && project.images.length > 0 && (
        <figure className="w-full rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-50">
          <img 
            src={project.images[0]} 
            alt={project.title} 
            className="w-full h-auto object-cover max-h-[600px]"
          />
        </figure>
      )}

      {/* Content layout */}
      <div className="flex flex-col md:flex-row gap-12 items-start mt-4">
        
        {/* Main Content (left) */}
        <div className="flex-1 min-w-0">
          <div className="prose prose-zinc max-w-none prose-headings:font-serif prose-headings:font-semibold prose-a:text-blue-600 hover:prose-a:text-blue-500 prose-img:rounded-xl prose-img:border prose-img:border-zinc-200">
            {isHtml ? (
              <div dangerouslySetInnerHTML={{ __html: content }} />
            ) : (
              <ReactMarkdown
                remarkPlugins={[remarkGfm, remarkMath]}
                rehypePlugins={[rehypeKatex, rehypeRaw]}
              >
                {content}
              </ReactMarkdown>
            )}
          </div>
        </div>

        {/* Sidebar (right) */}
        <aside className="w-full md:w-64 shrink-0 flex flex-col gap-6 sticky top-24">
          <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-5 space-y-4">
            <div>
              <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Description</h3>
              <p className="text-sm text-zinc-700 leading-relaxed text-balance">
                {project.description}
              </p>
            </div>
            
            {project.github && (
              <div className="pt-4 border-t border-zinc-200">
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full rounded-md text-sm font-medium bg-zinc-900 text-zinc-50 h-10 px-4 hover:bg-zinc-800 transition-colors"
                >
                  View Repository
                </a>
              </div>
            )}
          </div>
        </aside>
      </div>
    </article>
  );
}
