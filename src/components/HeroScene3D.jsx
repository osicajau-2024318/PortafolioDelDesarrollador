import { Suspense, useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { ContactShadows, Float, Html } from "@react-three/drei"
import * as THREE from "three"
import { graphEdges, graphNodes } from "../data/portfolioGraph"
import { subscribeScroll } from "../lib/scrollSync"

function lerp(a, b, t) {
  return a + (b - a) * t
}

function lerp3(a, b, t) {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]
}

function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
}

/** Pico ensamblado al centro; se desarma al pasar */
function assembleFromRect(rect, vh) {
  const center = rect.top + rect.height * 0.45
  const ideal = vh * 0.42
  const dist = Math.abs(center - ideal)
  const raw = 1 - Math.min(1, dist / (vh * 0.75))
  if (rect.bottom < vh * 0.12) return Math.min(raw, 0.12)
  return raw
}

const KIND_COLOR = {
  core: "#f5f5f5",
  project: "#e8e8e8",
  hub: "#b3b3b3",
  skill: "#6b6b6b",
}

function GraphEdge({ idA, idB, positionsRef, assembleRef, hot, cold }) {
  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(6), 3))
    return g
  }, [])
  const mat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: "#6b6b6b",
        transparent: true,
        opacity: 0.35,
        depthWrite: false,
      }),
    [],
  )

  useFrame(() => {
    const pa = positionsRef.current[idA]
    const pb = positionsRef.current[idB]
    if (!pa || !pb) return
    const arr = geom.attributes.position.array
    arr[0] = pa[0]
    arr[1] = pa[1]
    arr[2] = pa[2]
    arr[3] = pb[0]
    arr[4] = pb[1]
    arr[5] = pb[2]
    geom.attributes.position.needsUpdate = true

    const a = assembleRef.current
    mat.opacity = (cold ? 0.05 : 0.12 + a * 0.48) * (hot ? 1.6 : 1)
    mat.color.set(hot ? "#f5f5f5" : "#6b6b6b")
  })

  return <line geometry={geom} material={mat} />
}

function GraphNode({
  node,
  positionsRef,
  assembleRef,
  active,
  dimmed,
  onHover,
  onLeave,
  onClick,
}) {
  const group = useRef(null)
  const mesh = useRef(null)
  const [labelOn, setLabelOn] = useState(true)

  useFrame((_, delta) => {
    if (!group.current || !mesh.current) return
    const pos = positionsRef.current[node.id]
    if (pos) group.current.position.set(pos[0], pos[1], pos[2])

    const a = assembleRef.current
    const target = node.size * (active ? 1.35 : 1) * (0.55 + a * 0.45)
    const cur = mesh.current.scale.x
    mesh.current.scale.setScalar(cur + (target - cur) * Math.min(1, delta * 8))

    const mat = mesh.current.material
    mat.opacity = Math.max(0.12, a) * (dimmed ? 0.3 : 1)
    mat.emissiveIntensity = active ? 0.25 : node.kind === "core" ? 0.09 : 0.03

    const shouldShow = a > 0.28 || active
    if (shouldShow !== labelOn) setLabelOn(shouldShow)
  })

  return (
    <group ref={group}>
      <mesh
        ref={mesh}
        onPointerOver={(e) => {
          e.stopPropagation()
          onHover(node.id)
          document.body.style.cursor = "pointer"
        }}
        onPointerOut={() => {
          onLeave()
          document.body.style.cursor = "grab"
        }}
        onClick={(e) => {
          e.stopPropagation()
          onClick(node)
        }}
      >
        <sphereGeometry args={[1, 28, 28]} />
        <meshStandardMaterial
          color={KIND_COLOR[node.kind] ?? "#b3b3b3"}
          metalness={node.kind === "core" ? 0.9 : 0.55}
          roughness={node.kind === "core" ? 0.2 : 0.4}
          emissive="#ffffff"
          emissiveIntensity={0.05}
          transparent
          opacity={0.9}
        />
      </mesh>

      {node.kind === "core" && (
        <mesh scale={1.45}>
          <sphereGeometry args={[node.size, 16, 16]} />
          <meshBasicMaterial color="#f5f5f5" wireframe transparent opacity={0.22} />
        </mesh>
      )}

      {labelOn && (
        <Html center distanceFactor={8} style={{ pointerEvents: "none", transform: "translateY(22px)" }}>
          <div className={`graph-label graph-label--${node.kind} ${active ? "is-active" : ""}`}>
            <span className="graph-label__title">{node.label}</span>
            {node.sub && <span className="graph-label__sub">{node.sub}</span>}
          </div>
        </Html>
      )}
    </group>
  )
}

function PortfolioGraph({ pointer, dragRef, assembleRef, pulse }) {
  const root = useRef(null)
  const vel = useRef({ x: 0, y: 0 })
  const rot = useRef({ x: 0.18, y: 0.45 })
  const positionsRef = useRef({})
  const [hoverId, setHoverId] = useState(null)

  const linked = useMemo(() => {
    if (!hoverId) return null
    const set = new Set([hoverId])
    graphEdges.forEach(([a, b]) => {
      if (a === hoverId || b === hoverId) {
        set.add(a)
        set.add(b)
      }
    })
    return set
  }, [hoverId])

  useFrame((_, delta) => {
    if (!root.current) return
    const d = Math.min(delta, 0.05)
    const drag = dragRef.current
    const a = assembleRef.current
    const t = easeInOut(a)

    graphNodes.forEach((n) => {
      positionsRef.current[n.id] = lerp3(n.burst, n.assembled, t)
    })

    if (drag.active) {
      rot.current.y += drag.deltaX
      rot.current.x += drag.deltaY
      vel.current.x = drag.deltaX
      vel.current.y = drag.deltaY
      drag.deltaX = 0
      drag.deltaY = 0
    } else {
      vel.current.x *= 0.93
      vel.current.y *= 0.93
      rot.current.y += vel.current.x + d * (0.12 + (1 - a) * 0.3)
      rot.current.x += vel.current.y
      rot.current.x += (pointer.y * 0.35 - rot.current.x * 0.02) * 0.04
      rot.current.y += pointer.x * 0.008 * d * 60
    }

    rot.current.x = Math.max(-0.7, Math.min(0.7, rot.current.x))
    root.current.rotation.x = rot.current.x
    root.current.rotation.y = rot.current.y
    root.current.rotation.z = pointer.x * 0.06
    root.current.scale.setScalar(0.88 + a * 0.18 + pulse.current * 0.08)
    pulse.current = Math.max(0, pulse.current - d * 1.6)
  })

  const onNodeClick = (node) => {
    pulse.current = 1
    if (node.external && node.href.startsWith("http")) {
      window.open(node.href, "_blank", "noreferrer")
      return
    }
    const el = document.querySelector(node.href)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <Float speed={0.85} rotationIntensity={0.05} floatIntensity={0.18}>
      <group ref={root}>
        <mesh rotation={[Math.PI / 2.6, 0.2, 0.15]}>
          <torusGeometry args={[3.15, 0.008, 12, 128]} />
          <meshBasicMaterial color="#6b6b6b" transparent opacity={0.35} />
        </mesh>
        <mesh rotation={[0.5, Math.PI / 4, 0]}>
          <torusGeometry args={[3.65, 0.006, 12, 128]} />
          <meshBasicMaterial color="#2a2a2a" transparent opacity={0.28} />
        </mesh>

        {graphEdges.map(([a, b]) => {
          const hot = linked ? linked.has(a) && linked.has(b) : false
          const cold = Boolean(linked && !hot)
          return (
            <GraphEdge
              key={`${a}-${b}`}
              idA={a}
              idB={b}
              positionsRef={positionsRef}
              assembleRef={assembleRef}
              hot={hot}
              cold={cold}
            />
          )
        })}

        {graphNodes.map((node) => (
          <GraphNode
            key={node.id}
            node={node}
            positionsRef={positionsRef}
            assembleRef={assembleRef}
            active={hoverId === node.id}
            dimmed={Boolean(linked && !linked.has(node.id))}
            onHover={setHoverId}
            onLeave={() => setHoverId(null)}
            onClick={onNodeClick}
          />
        ))}
      </group>
    </Float>
  )
}

function HeroCanvas({ sectionRef }) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 })
  const [grabbing, setGrabbing] = useState(false)
  const dragRef = useRef({ active: false, deltaX: 0, deltaY: 0, lastX: 0, lastY: 0 })
  const assembleRef = useRef(0.12)
  const pulse = useRef(0)
  const intro = useRef(0)

  useEffect(() => {
    let raf = 0
    const start = performance.now()
    const runIntro = (now) => {
      const t = Math.min(1, (now - start) / 1700)
      intro.current = easeInOut(t)
      if (t < 1) raf = requestAnimationFrame(runIntro)
    }
    raf = requestAnimationFrame(runIntro)

    const unsub = subscribeScroll((vh) => {
      const el = sectionRef?.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const scrollAssemble = assembleFromRect(rect, vh)
      if (intro.current < 1) {
        assembleRef.current = Math.min(scrollAssemble, 0.1 + intro.current * 0.9)
      } else {
        assembleRef.current = scrollAssemble
      }
    })

    return () => {
      cancelAnimationFrame(raf)
      unsub()
    }
  }, [sectionRef])

  const onPointerDown = (e) => {
    dragRef.current.active = true
    dragRef.current.lastX = e.clientX
    dragRef.current.lastY = e.clientY
    setGrabbing(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setPointer({
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: -(((e.clientY - rect.top) / rect.height) * 2 - 1),
    })
    if (!dragRef.current.active) return
    const dx = e.clientX - dragRef.current.lastX
    const dy = e.clientY - dragRef.current.lastY
    dragRef.current.lastX = e.clientX
    dragRef.current.lastY = e.clientY
    dragRef.current.deltaX += dx * 0.005
    dragRef.current.deltaY += dy * 0.004
  }

  const endDrag = (e) => {
    dragRef.current.active = false
    setGrabbing(false)
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {
      /* ignore */
    }
  }

  return (
    <div
      className={`hero-3d-stage h-full w-full ${grabbing ? "cursor-grabbing" : "cursor-grab"}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={(e) => {
        if (!dragRef.current.active) setPointer({ x: 0, y: 0 })
        else endDrag(e)
      }}
      onDoubleClick={() => {
        pulse.current = 1
      }}
      role="img"
      aria-label="Grafo 3D del portafolio"
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.25, 7.4], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent", touchAction: "none" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 6, 4]} intensity={1.2} />
          <directionalLight position={[-4, -2, -5]} intensity={0.35} color="#b3b3b3" />
          <PortfolioGraph
            pointer={pointer}
            dragRef={dragRef}
            assembleRef={assembleRef}
            pulse={pulse}
          />
          <ContactShadows
            position={[0, -2.8, 0]}
            opacity={0.28}
            scale={12}
            blur={2.8}
            far={5}
            color="#000000"
          />
        </Suspense>
      </Canvas>
    </div>
  )
}

export default function HeroScene3D({ sectionRef }) {
  const [ready, setReady] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    setReady(true)
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduceMotion(mq.matches)
    const onChange = () => setReduceMotion(mq.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  if (!ready) return <div className="hero-3d-fallback" aria-hidden />

  if (reduceMotion) {
    return (
      <div className="hero-3d-fallback flex flex-col items-center justify-center gap-3 p-6 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-carbon-400">Mapa del portafolio</p>
        <p className="text-sm text-carbon-200">osicajau · Proyectos · Skills · CV</p>
      </div>
    )
  }

  return <HeroCanvas sectionRef={sectionRef} />
}
