/** Bus de scroll compartido: un solo listener + rAF para todos los Reveals */
const listeners = new Set()
let attached = false
let ticking = false

function flush() {
  ticking = false
  const vh = window.innerHeight
  listeners.forEach((fn) => fn(vh))
}

function onScrollOrResize() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(flush)
}

function ensureAttached() {
  if (attached) return
  attached = true
  window.addEventListener("scroll", onScrollOrResize, { passive: true })
  window.addEventListener("resize", onScrollOrResize, { passive: true })
}

function maybeDetach() {
  if (listeners.size > 0 || !attached) return
  attached = false
  window.removeEventListener("scroll", onScrollOrResize)
  window.removeEventListener("resize", onScrollOrResize)
}

/**
 * Suscribe un callback que recibe la altura del viewport en cada frame de scroll.
 * @returns {() => void} unsubscribe
 */
export function subscribeScroll(fn) {
  ensureAttached()
  listeners.add(fn)
  // Primer tick inmediato
  requestAnimationFrame(() => fn(window.innerHeight))
  return () => {
    listeners.delete(fn)
    maybeDetach()
  }
}

/**
 * Progreso de revelado según posición del elemento:
 * 0 = debajo del fold, 1 = ya entró.
 * Al subir el scroll, baja de nuevo (rebobina sincronizado).
 */
export function progressFromRect(rect, vh, startRatio = 0.92, endRatio = 0.38) {
  const start = vh * startRatio
  const end = vh * endRatio
  const span = Math.max(start - end, 1)
  const raw = (start - rect.top) / span
  return Math.min(1, Math.max(0, raw))
}

/** Ease suave para que el unfold no se sienta lineal */
export function easeOutCubic(t) {
  return 1 - (1 - t) ** 3
}
