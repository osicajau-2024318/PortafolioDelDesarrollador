import { Mail, MapPin, GraduationCap, Calendar, User } from "lucide-react"
import { profile } from "../data/profile"
import Reveal from "./Reveal"

const items = [
  { icon: User, label: "Nombre", value: profile.name },
  { icon: Calendar, label: "Edad", value: `${profile.age} años` },
  { icon: MapPin, label: "Ubicación", value: profile.location },
  { icon: Mail, label: "Contacto", value: profile.email, href: `mailto:${profile.email}` },
  {
    icon: GraduationCap,
    label: "Formación",
    value: profile.currentlyStudying
      ? `En formación — ${profile.career}`
      : profile.career,
  },
  {
    icon: Calendar,
    label: "Experiencia",
    value: `${profile.yearsDeveloping} años desarrollando`,
  },
]

export default function GeneralData() {
  return (
    <section id="datos" className="border-t border-carbon-600/50 bg-[#04112b] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-carbon-400">Datos generales</p>
          <h2 className="mt-4 font-display text-4xl font-semibold text-carbon-50 md:text-5xl">
            Más que un CV digital.
          </h2>
          <p className="mt-3 max-w-xl text-base text-carbon-200 md:text-lg">
            Información clara para que quien revise tu portafolio entienda tu perfil rápido.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map(({ icon: Icon, label, value, href }, i) => (
              <Reveal key={label} delay={i * 90}>
                <div className="hover-lift relative overflow-hidden rounded-[1.75rem] border border-[#38b6ff]/20 bg-[#081a33]/85 p-5 shadow-[0_28px_60px_-30px_rgba(56,182,255,0.18)]">
                  <div className="absolute inset-x-0 top-0 h-16 bg-[radial-gradient(circle_at_top_left,_rgba(56,182,255,0.08),_transparent_70%)]" />
                  <dt className="relative flex items-center gap-2 text-[10px] uppercase tracking-widest text-carbon-400">
                    <Icon size={14} aria-hidden />
                    {label}
                  </dt>
                  <dd className="relative mt-2 text-sm font-semibold text-carbon-50">
                    {href ? (
                      <a href={href} className="hover-soft transition hover:text-white">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={240}>
            <div className="rounded-[2rem] border border-[#38b6ff]/20 bg-[#071728]/90 p-8 shadow-[0_32px_90px_-60px_rgba(56,182,255,0.24)]">
              <p className="text-xs uppercase tracking-[0.35em] text-carbon-400">Resumen rápido</p>
              <h3 className="mt-4 text-2xl font-semibold text-carbon-50">Tu perfil en un vistazo</h3>
              <ul className="mt-6 space-y-4 text-sm text-carbon-200">
                <li className="rounded-3xl border border-[#38b6ff]/10 bg-[#0b2141]/70 p-4">
                  Entrega de portfolio con repositorios ordenados y enlaces directos.
                </li>
                <li className="rounded-3xl border border-[#38b6ff]/10 bg-[#0b2141]/70 p-4">
                  Contacto profesional vía correo institucional y GitHub activo.
                </li>
                <li className="rounded-3xl border border-[#38b6ff]/10 bg-[#0b2141]/70 p-4">
                  Perfil técnico con foco en full stack, APIs y interfaces modernas.
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
