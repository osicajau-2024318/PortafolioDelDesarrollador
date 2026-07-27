import { useEffect, useRef } from "react"
import { easeOutCubic, progressFromRect, subscribeScroll } from "../lib/scrollSync"

/**
 * Reveal ligado al scroll.
 * Corrige el “corte” del hero: en el primer frame hace snap si ya está en vista.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
  once = false,
  variant = "unfold",
}) {
  const ref = useRef(null)
  const smooth = useRef(once ? 1 : 0)
  const rafSmooth = useRef(0)
  const booted = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--reveal", "1")
      el.classList.add("is-revealed")
      return
    }

    const stagger = Math.min(delay / 900, 0.28)
    const lerp = 0.08

    const apply = (p) => {
      el.style.setProperty("--reveal", p.toFixed(4))
      if (p > 0.92) el.classList.add("is-revealed")
      else el.classList.remove("is-revealed")
    }

    const computeTarget = (vh) => {
      const rect = el.getBoundingClientRect()
      let target = progressFromRect(rect, vh)
      if (stagger > 0) {
        target = Math.min(1, Math.max(0, (target - stagger) / (1 - stagger)))
      }
      return easeOutCubic(target)
    }

    const tickTarget = (vh) => {
      const target = computeTarget(vh)

      // Primer frame: snap inmediato si ya está en viewport (evita título cortado)
      if (!booted.current) {
        booted.current = true
        if (target > 0.35 || once) {
          smooth.current = target
          apply(target)
          return
        }
      }

      const step = () => {
        const cur = smooth.current
        const next = cur + (target - cur) * lerp
        smooth.current = Math.abs(target - next) < 0.001 ? target : next
        apply(smooth.current)
        if (Math.abs(target - smooth.current) > 0.001) {
          rafSmooth.current = requestAnimationFrame(step)
        }
      }

      cancelAnimationFrame(rafSmooth.current)
      rafSmooth.current = requestAnimationFrame(step)
    }

    const unsub = subscribeScroll(tickTarget)
    return () => {
      unsub()
      cancelAnimationFrame(rafSmooth.current)
    }
  }, [delay, once])

  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${variant} reveal-scrub ${className}`.trim()}
      style={{ "--reveal": once ? 1 : 0 }}
    >
      {children}
    </Tag>
  )
}
