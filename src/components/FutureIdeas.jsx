import Reveal from "./Reveal"
import { profile } from "../data/profile"

export default function FutureIdeas() {
  return (
    <section id="ideas" className="border-t border-carbon-600/50 bg-[#041a33] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-carbon-400">Ideas previstas</p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-carbon-50 md:text-5xl lg:text-6xl">
            Proyectos y conceptos próximos.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-carbon-200 sm:text-lg md:text-xl">
            Ideas de apps que demuestran ambición técnica y una línea de productos más amplia.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {profile.futureIdeas.map((idea, i) => (
            <Reveal key={idea.title} delay={i * 80}>
              <div className="hover-lift rounded-[2rem] border border-[#38b6ff]/15 bg-[#061f3f]/90 p-6 shadow-[0_30px_80px_-45px_rgba(56,182,255,0.22)]">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-[#38b6ff]/20 px-3 py-1 text-[10px] uppercase tracking-[0.35em] text-carbon-200">
                    {idea.category}
                  </span>
                  <span className="text-xs uppercase tracking-[0.35em] text-carbon-400">Próximo</span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-carbon-50 md:text-3xl">{idea.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-carbon-200">{idea.description}</p>
                <ul className="mt-6 space-y-2 text-base text-carbon-200">
                  {idea.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#38b6ff]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
