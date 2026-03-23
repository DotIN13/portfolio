import Link from "next/link";
import projectsData from "./data/projects.json";

export default function Home() {
  // Get top 3 projects to highlight
  const highlights = projectsData.filter(p => p.images.length > 0).slice(0, 3);

  return (
    <div className="flex flex-col gap-16 py-8">
      <section className="space-y-6 max-w-2xl">
        <h1 className="academic-title text-4xl sm:text-5xl leading-tight">
          Hi, I'm Peter.
        </h1>
        <p className="text-lg text-zinc-600 leading-relaxed text-balance">
          I'm a researcher and developer exploring the intersection of political science, artificial intelligence, and complex systems. Welcome to my portfolio.
        </p>
        <div className="flex gap-4 pt-4">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-zinc-900 text-zinc-50 h-10 px-6 py-2 hover:bg-zinc-800 transition-colors"
          >
            View Projects
          </Link>
          <Link
            href="/intro"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium border border-zinc-200 bg-white text-zinc-900 h-10 px-6 py-2 hover:bg-zinc-100 hover:text-zinc-900 transition-colors"
          >
            Read About Me
          </Link>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="academic-title text-2xl">Featured Research</h2>
          <Link href="/projects" className="text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors">
            View all &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((project) => (
            <Link key={project.id} href={`/projects/${project.id}`} className="group flex flex-col gap-3 group">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-zinc-100 border border-zinc-200">
                {project.images[0] ? (
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex items-center justify-center w-full h-full text-zinc-400">
                    No image available
                  </div>
                )}
              </div>
              <div>
                <h3 className="font-serif font-semibold text-zinc-900 group-hover:text-zinc-600 transition-colors line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-sm text-zinc-500 line-clamp-2 mt-1">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
