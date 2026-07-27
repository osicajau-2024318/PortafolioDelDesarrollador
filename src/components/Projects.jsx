import { useState } from "react"
import { projects, categories } from "../data/projects"
import ProjectCard from "./ProjectCard"
import Reveal from "./Reveal"

export default function Projects() {
  const [filter, setFilter] = useState("featured")

  const filtered =
    filter === "all"
      ? projects
      : filter === "featured"
        ? projects.filter((p) => p.featured)
        : projects.filter((p) => p.category === filter)

  return (
    <section id="proyectos" className="border-t border-carbon-600/50 bg-[#041a33] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-12 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.3em] text-carbon-400">
            Portafolio de aplicaciones
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-snug text-carbon-50 md:text-5xl">
            Proyectos con propósito.
          </h2>
          <p className="mt-4 text-base text-carbon-200 md:text-lg">
            Cada proyecto muestra qué se construyó, qué se aprendió y qué impacto ofrece.
          </p>
        </Reveal>

        <Reveal delay={100} className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`hover-soft rounded-full px-4 py-2 text-sm uppercase tracking-wider ${
                filter === cat.id
                  ? "bg-[#38b6ff] text-[#020a1b]"
                  : "border border-[#38b6ff]/30 text-carbon-200 hover:border-[#38b6ff]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project, i) => (
            <Reveal key={project.id} delay={(i % 2) * 140} variant="soft">
              <ProjectCard project={project} large />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
