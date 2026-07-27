import { profile } from "../data/profile"
import Reveal from "./Reveal"

export default function Footer() {
  return (
    <footer className="border-t border-carbon-600/50 py-10">
      <Reveal className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-carbon-400 md:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.role}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 uppercase tracking-widest">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="hover-soft hover:text-carbon-50"
          >
            GitHub
          </a>
        </div>
      </Reveal>
    </footer>
  )
}
