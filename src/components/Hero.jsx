import { Mail } from "lucide-react"
import GitHubIcon from "./GitHubIcon"
import Reveal from "./Reveal"
import { profile } from "../data/profile"

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-24 md:pt-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,182,255,0.14),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(56,182,255,0.18),_transparent_25%)]" />
      <div className="absolute left-8 top-10 h-40 w-40 rounded-full bg-[#38b6ff]/15 blur-3xl" />
      <div className="absolute right-0 top-28 h-56 w-56 rounded-full bg-[#7ccfff]/12 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-8 px-6 pb-18 lg:grid-cols-[1.1fr_0.9fr] lg:pb-24">
        <div className="relative z-10 flex flex-col justify-center rounded-[2.5rem] border border-[#f7d743]/20 bg-[#061427]/95 p-8 shadow-[0_40px_120px_-70px_rgba(247,215,67,0.14)]">
          <Reveal delay={0}>
            <span className="inline-flex rounded-full border border-[#f7d743]/20 bg-[#101d30]/95 px-3 py-2 text-[9px] uppercase tracking-[0.35em] text-[#f7d743]">
              O.R.A.S.M Studio
            </span>
          </Reveal>

          <Reveal delay={60}>
            <h1 className="hero-title mt-8 text-3xl font-semibold leading-tight text-[#f8fbff] sm:text-[2.8rem] md:text-[3.4rem] lg:text-[3.8rem]">
              Diseño de productos
              <br />
              digitales con foco
              <br />
              en experiencia real.
            </h1>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#f6f8ff] sm:text-sm md:text-base lg:text-[0.95rem]">
              Soy <strong className="text-[#ffffff]">{profile.handle}</strong>, transformando ideas en productos web claros, rápidos y orientados a usuarios.
            </p>
          </Reveal>

        </div>

        <div className="relative z-10">
          <Reveal delay={120}>
            <div className="rounded-[2.5rem] border border-[#f7d743]/25 bg-[#081328]/95 p-8 shadow-[0_40px_100px_-70px_rgba(247,215,67,0.18)]">
              <div className="mb-6 flex items-center justify-between gap-4 rounded-[1.75rem] border border-[#f7d743]/15 bg-[#08142c]/95 px-6 py-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.35em] text-[#f6f8ff]">Último trabajo</p>
                  <p className="mt-2 text-lg font-semibold text-[#ffffff]">Panel de gestión</p>
                </div>
                <span className="rounded-full bg-[#f7d743]/20 px-3 py-1 text-[10px] uppercase tracking-[0.35em] text-[#ffffff]">
                  Full stack
                </span>
              </div>

              <div className="grid gap-4">
                <div className="rounded-[1.75rem] bg-[#12121f]/95 p-5">
                  <p className="text-[10px] uppercase tracking-[0.35em] text-[#f7d743]">Estado</p>
                  <p className="mt-2 text-sm font-semibold text-[#f8fbff]">Prototipo avanzado</p>
                </div>
                <div className="rounded-[1.75rem] bg-[#12121f]/95 p-5">
                  <p className="text-[10px] uppercase tracking-[0.35em] text-[#f7d743]">Impacto</p>
                  <p className="mt-2 text-sm font-semibold text-[#f8fbff]">Simplificar gestión de recursos</p>
                </div>
                <div className="rounded-[1.75rem] bg-[#12121f]/95 p-5">
                  <p className="text-[10px] uppercase tracking-[0.35em] text-[#f7d743]">Stack</p>
                  <p className="mt-2 text-sm font-semibold text-[#f8fbff]">React · Node.js · APIs · Docker</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
