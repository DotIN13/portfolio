"use client";

import { useState } from "react";
import Link from "next/link";
import projectsData from "../data/projects.json";

export default function ProjectsPage() {
  const [selectedTag, setSelectedTag] = useState<string>("All");

  // Extract unique tags
  const allTags = ["All", ...Array.from(new Set(projectsData.flatMap((p) => p.tags)))].filter(Boolean);

  const filteredProjects = (selectedTag === "All"
    ? projectsData
    : projectsData.filter((p) => p.tags.includes(selectedTag))
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="flex flex-col gap-10 py-8">
      <section className="space-y-4">
        <h1 className="academic-title text-4xl">Projects</h1>
        <p className="text-lg text-zinc-600 max-w-2xl text-balance">
          My research, coursework, and personal explorations.
          Use the tags below to filter by category.
        </p>
      </section>

      {/* Filter Tags */}
      <div className="flex flex-wrap gap-2">
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${selectedTag === tag
              ? "bg-zinc-900 border-zinc-900 text-white"
              : "bg-white border-zinc-200 text-zinc-600 hover:border-zinc-400 hover:text-zinc-900"
              }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <Link
            href={`/projects/${project.id}`}
            key={project.id}
            className="group flex flex-col bg-white border border-zinc-200 rounded-xl overflow-hidden hover:shadow-md hover:border-zinc-300 transition-all duration-300"
          >
            <div className="relative aspect-video w-full bg-zinc-100 border-b border-zinc-100 overflow-hidden">
              {project.images && project.images.length > 0 ? (
                <img
                  src={project.images[0]}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex items-center justify-center w-full h-full text-zinc-400 font-serif italic text-sm">
                  No preview available
                </div>
              )}
            </div>
            <div className="p-5 flex flex-col flex-1 gap-3">
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className="font-serif font-semibold text-lg text-zinc-900 leading-snug group-hover:text-zinc-600 transition-colors line-clamp-2">
                {project.title}
              </h2>
              <p className="text-sm text-zinc-600 line-clamp-3 mt-auto">
                {project.description || "No description provided."}
              </p>
            </div>
          </Link>
        ))}
        {filteredProjects.length === 0 && (
          <div className="col-span-full py-12 text-center text-zinc-500">
            No projects found matching the selected tag.
          </div>
        )}
      </div>
    </div>
  );
}
