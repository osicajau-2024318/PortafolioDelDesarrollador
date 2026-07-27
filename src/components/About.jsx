import { profile } from "../data/profile"
import Reveal from "./Reveal"

export default function About() {
  return (
    <section id="sobre-mi" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="grid gap-12 md:grid-cols-[1.05fr_0.95fr] md:gap-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-[#f7d743]/20 bg-[#101721]/95 p-10 shadow-[0_40px_120px_-60px_rgba(247,215,67,0.25)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(247,215,67,0.12),_transparent_32%)]" />
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.35em] text-[#f7d743]">Sobre mí</p>
              <h2 className="mt-4 font-display text-4xl font-semibold text-[#f8fbff] sm:text-5xl md:text-6xl">
                Experiencia enfocada en productos digitales.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#f8fbff] sm:text-lg md:text-xl">
                {profile.intro}
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {profile.highlights.map((item) => (
                  <div key={item.title} className="rounded-3xl border border-[#38b6ff]/15 bg-[#07192f]/80 p-4">
                    <p className="text-[10px] uppercase tracking-[0.35em] text-carbon-400">
                      {item.title}
                    </p>
                    <p className="mt-3 text-sm text-carbon-200">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={160} className="space-y-6">
          <div className="rounded-[2rem] border border-[#38b6ff]/20 bg-[#071426]/80 p-8 shadow-[0_32px_90px_-60px_rgba(56,182,255,0.24)]">
            <p className="text-[10px] uppercase tracking-widest text-carbon-400">Datos destacados</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-[#38b6ff]/10 bg-[#0b1d38]/80 p-5">
                <p className="text-[10px] uppercase tracking-[0.35em] text-carbon-400">Formación</p>
                <p className="mt-3 text-sm text-carbon-200">{profile.currentlyStudying ? `Estudio en ${profile.school}` : profile.career}</p>
              </div>
              <div className="rounded-3xl border border-[#38b6ff]/10 bg-[#0b1d38]/80 p-5">
                <p className="text-[10px] uppercase tracking-[0.35em] text-carbon-400">Stack favorito</p>
                <p className="mt-3 text-sm text-carbon-200">React, Node.js, .NET y microservicios.</p>
              </div>
              <div className="rounded-3xl border border-[#38b6ff]/10 bg-[#0b1d38]/80 p-5">
                <p className="text-[10px] uppercase tracking-[0.35em] text-carbon-400">Objetivo</p>
                <p className="mt-3 text-sm text-carbon-200">Construir soluciones back-end y front-end con código elegante.</p>
              </div>
              <div className="rounded-3xl border border-[#38b6ff]/10 bg-[#0b1d38]/80 p-5">
                <p className="text-[10px] uppercase tracking-[0.35em] text-carbon-400">Foco real</p>
                <p className="mt-3 text-sm text-carbon-200">Presentar proyectos claros y listos para revisión.</p>
              </div>
            </div>
          </div>
          <div className="rounded-[2rem] border border-[#38b6ff]/20 bg-[#071d3e]/80 p-8 shadow-[0_32px_90px_-60px_rgba(56,182,255,0.24)]">
            <p className="text-[10px] uppercase tracking-widest text-carbon-400">Frase clave</p>
            <p className="mt-4 text-lg font-semibold text-carbon-50">
              Un portafolio que no es solo un sitio, sino una demostración de disciplina técnica.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
