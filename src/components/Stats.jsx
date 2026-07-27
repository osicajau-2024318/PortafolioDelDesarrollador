import { profile } from "../data/profile"
import Reveal from "./Reveal"

export default function Stats() {
  return (
    <section id="stats" className="border-y border-[#38b6ff]/20 bg-[#071729]">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-12 md:grid-cols-4 md:px-0 md:py-16">
        {profile.stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 120} className="rounded-[1.75rem] border border-[#f7d743]/20 bg-[#0f1219]/95 px-6 py-10 text-center shadow-[0_30px_90px_-60px_rgba(247,215,67,0.22)]">
            <p className="font-display text-5xl font-bold text-[#f8fbff] md:text-6xl">
              {stat.value}
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.35em] text-[#f8fbff] md:text-sm">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
