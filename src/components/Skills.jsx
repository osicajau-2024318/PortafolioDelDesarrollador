import { profile } from "../data/profile"
import Reveal from "./Reveal"

export default function Skills() {
  return (
    <section id="skills" className="border-t border-carbon-600/50 bg-[#041a33] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-14 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.3em] text-carbon-400">Habilidades</p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-snug text-carbon-50 md:text-5xl">
            Tecnologías clave.
          </h2>
          <p className="mt-3 text-base text-carbon-200 md:text-lg">
            Niveles reales de dominio técnico, presentados como bloques rápidos de leer.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {profile.skills.map((skill, i) => (
            <Reveal key={skill.name} delay={(i % 3) * 100}>
              <div className="hover-lift rounded-[2rem] border border-[#38b6ff]/15 bg-[#071f3f]/80 p-6 shadow-[0_32px_90px_-40px_rgba(56,182,255,0.18)]">
                <div className="mb-6 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="font-display text-lg font-semibold text-carbon-50">
                      {skill.name}
                    </p>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.35em] text-carbon-400">
                      {skill.level}
                    </p>
                    <p className="mt-3 text-xs uppercase tracking-[0.35em] text-carbon-400">
                      Dominio
                    </p>
                  </div>
                  <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-[#06172d]">
                    <div
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: `conic-gradient(#38b6ff ${skill.percent}%, rgba(255,255,255,0.08) ${skill.percent}% 100%)`,
                      }}
                    />
                    <div className="absolute inset-2 rounded-full bg-[#041028]" />
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#071f3f]">
                      <span className="text-lg font-semibold text-[#f8fbff]">
                        {skill.percent}%
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-carbon-200">
                  {skill.percent}% de confianza para proyectos reales.
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
