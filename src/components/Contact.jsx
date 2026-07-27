import { ExternalLink, Mail } from "lucide-react"
import GitHubIcon from "./GitHubIcon"
import Reveal from "./Reveal"
import { profile } from "../data/profile"

export default function Contact() {
  return (
    <section id="contacto" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="hover-lift rounded-3xl border border-carbon-600/50 bg-carbon-800/30 p-10 md:p-16">
            <p className="text-center text-xs uppercase tracking-[0.3em] text-carbon-400">
              Contacto y redes profesionales
            </p>
            <h2 className="mt-4 text-center font-display text-4xl font-semibold leading-snug text-carbon-50 md:text-5xl">
              Conectemos.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-center text-base leading-relaxed text-carbon-200 md:text-lg">
              Correo institucional y perfil en GitHub — canales recomendados para
              oportunidades laborales.
            </p>

            <div className="mx-auto mt-10 grid max-w-2xl gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="hover-soft inline-flex w-full items-center justify-center gap-2 rounded-[1.5rem] bg-gradient-to-r from-[#38b6ff] to-[#f7d743] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#020a1b]"
              >
                <Mail size={16} />
                {profile.email}
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="hover-soft inline-flex w-full items-center justify-center gap-2 rounded-[1.5rem] border border-[#f7d743]/50 bg-[#062041]/90 px-6 py-3.5 text-xs uppercase tracking-wider text-carbon-50 hover:border-[#f7d743]"
              >
                <GitHubIcon size={16} />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover-soft inline-flex w-full items-center justify-center gap-2 rounded-[1.5rem] border border-[#38b6ff]/20 bg-[#07172d]/90 px-6 py-3.5 text-xs uppercase tracking-wider text-carbon-50 hover:border-[#38b6ff]"
              >
                <ExternalLink size={16} />
                LinkedIn
              </a>
              <a
                href={profile.computrabajo}
                target="_blank"
                rel="noreferrer"
                className="hover-soft inline-flex w-full items-center justify-center gap-2 rounded-[1.5rem] border border-[#38b6ff]/20 bg-[#07172d]/90 px-6 py-3.5 text-xs uppercase tracking-wider text-carbon-50 hover:border-[#38b6ff]"
              >
                <ExternalLink size={16} />
                CompuTrabajo
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
