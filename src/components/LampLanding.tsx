import { useState, useRef, useCallback, useEffect } from "react"

interface LampLandingProps {
  onEnter: () => void
}

export function LampLanding({ onEnter }: LampLandingProps) {
  const [brightness, setBrightness]     = useState(0)
  const [isDragging, setIsDragging]     = useState(false)
  const [lampAngle, setLampAngle]       = useState(0)
  const [_, setHasActivated] = useState(false)
  const [showHint, setShowHint]         = useState(false)

  const dragStartY  = useRef(0)
  const startAngle  = useRef(0)
  const lastAngle  = useRef(0)
  const lastTime   = useRef(0)
  const velocityRef = useRef(0)
  const angleRef    = useRef(0)
  const rafId       = useRef<number>(0)
  const activatedRef = useRef(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowHint(true), 2800)
    return () => clearTimeout(timer)
  }, [])

  /* ── Spring physics: critically damped with slight overshoot ── */
  const springTo = useCallback((target: number, onComplete?: () => void) => {
    if (rafId.current) cancelAnimationFrame(rafId.current)

    const stiffness = 0.14
    const damping   = 0.72

    const animate = () => {
      const force = (target - angleRef.current) * stiffness
      velocityRef.current = (velocityRef.current + force) * damping
      angleRef.current += velocityRef.current

      const b = Math.max(0, Math.min(90, angleRef.current))
      setLampAngle(angleRef.current)
      setBrightness(b / 90)

      if (b > 0.85 * 90 && !activatedRef.current) {
        activatedRef.current = true
        setHasActivated(true)
      }

      if (Math.abs(target - angleRef.current) > 0.15 || Math.abs(velocityRef.current) > 0.15) {
        rafId.current = requestAnimationFrame(animate)
      } else {
        angleRef.current = target
        setLampAngle(target)
        setBrightness(target / 90)
        velocityRef.current = 0
        onComplete?.()
      }
    }
    rafId.current = requestAnimationFrame(animate)
  }, [])

  /* ── Drag handlers ── */
  const beginDrag = (clientY: number) => {
    if (rafId.current) cancelAnimationFrame(rafId.current)
    setIsDragging(true)
    dragStartY.current = clientY
    startAngle.current  = angleRef.current
    lastAngle.current   = angleRef.current
    lastTime.current    = Date.now()
    velocityRef.current = 0
  }

  const updateDrag = (clientY: number) => {
    const delta = dragStartY.current - clientY
    const newAngle = Math.max(0, Math.min(90, startAngle.current + delta * 0.55))
    const now = Date.now()
    const dt  = Math.max(1, now - lastTime.current)
    velocityRef.current = ((newAngle - lastAngle.current) / dt) * 16

    angleRef.current = newAngle
    setLampAngle(newAngle)
    setBrightness(newAngle / 90)
    lastAngle.current = newAngle
    lastTime.current  = now
  }

  const endDrag = useCallback(() => {
    setIsDragging(false)
    if (angleRef.current > 50 || velocityRef.current > 4) {
      springTo(90, () => setTimeout(() => onEnter(), 600))
    } else {
      springTo(0)
    }
  }, [springTo, onEnter])

  const handleClick = useCallback(() => {
    if (angleRef.current < 5) {
      springTo(90, () => setTimeout(() => onEnter(), 600))
    }
  }, [springTo, onEnter])

  /* mouse */
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    beginDrag(e.clientY)
  }, [])

  useEffect(() => {
    if (!isDragging) return
    const onMove = (e: MouseEvent) => updateDrag(e.clientY)
    const onUp   = () => endDrag()
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup',   onUp)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup',   onUp)
    }
  }, [isDragging, endDrag])

  /* touch */
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    beginDrag(e.touches[0].clientY)
  }, [])

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging) return
    e.preventDefault()
    updateDrag(e.touches[0].clientY)
  }, [isDragging])

  useEffect(() => {
    return () => { if (rafId.current) cancelAnimationFrame(rafId.current) }
  }, [])

  /* ── Derived visual values ── */
  const b       = brightness
  const warmHue = 65 - b * 5
  const warmChroma = 0.10 + b * 0.12
  const warmL   = 0.38 + b * 0.52
  const warm    = `oklch(${warmL} ${warmChroma} ${warmHue})`
  const warmSoft = `oklch(${warmL} ${warmChroma * 0.7} ${warmHue})`

  const glowR   = 80 + b * 520
  const bloomR  = 50 + b * 280
  const coneW   = 80 + b * 220
  const coneH   = 80 + b * 380

  const bgL     = 0.022 + b * 0.020
  const bgC     = 0.006 + b * 0.008
  const bgH     = 250 + b * 10

  return (
    <div
      className="fixed inset-0 overflow-hidden flex items-center justify-center"
      style={{
        background: `oklch(${bgL} ${bgC} ${bgH})`,
        transition: isDragging ? 'none' : 'background 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* ── Primary warm light spread (wide) ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse ${glowR}px ${glowR * 0.62}px at 50% 36%, ${warm.replace(')', ` / ${b * 0.42})`)} 0%, transparent 70%)`,
          transition: isDragging ? 'none' : 'background 0.35s ease',
        }}
      />

      {/* ── Bloom layer (tight, bright core) ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle ${bloomR}px at 50% 33%, ${warm.replace(')', ` / ${b * 0.65})`)} 0%, transparent 55%)`,
          filter: `blur(${24 + b * 36}px)`,
          opacity: b,
          transition: isDragging ? 'none' : 'all 0.35s ease',
        }}
      />

      {/* ── Inner bloom (very tight hot spot) ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle ${20 + b * 80}px at 50% 32%, oklch(0.95 ${0.10 + b * 0.06} ${warmHue} / ${b * 0.8}) 0%, transparent 50%)`,
          filter: `blur(${8 + b * 14}px)`,
          opacity: b,
          transition: isDragging ? 'none' : 'all 0.3s ease',
        }}
      />

      {/* ── Ambient cool wash (subtle fill as light grows) ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 900px 600px at 50% 50%, oklch(0.35 0.06 255 / ${b * 0.06}) 0%, transparent 70%)`,
          opacity: b,
          transition: isDragging ? 'none' : 'opacity 0.5s ease',
        }}
      />

      {/* ── Floor reflection ── */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: '42%',
          background: `linear-gradient(to top, ${warmSoft.replace(')', ` / ${b * 0.18})`)} 0%, transparent 100%)`,
          transition: isDragging ? 'none' : 'background 0.35s ease',
        }}
      />

      {/* ── Lamp reflection on floor ── */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '7%',
          left: '50%',
          transform: 'translateX(-50%) scaleY(-0.35)',
          width: '100px',
          height: '70px',
          background: `radial-gradient(ellipse, ${warm.replace(')', ` / ${b * 0.25})`)} 0%, transparent 70%)`,
          filter: 'blur(10px)',
          opacity: b,
        }}
      />

      {/* ── Dust particles in light cone ── */}
      {b > 0.15 && (
        <div className="absolute inset-0 pointer-events-none" style={{ opacity: b * 0.6 }}>
          {[...Array(12)].map((_, i) => {
            const x = 50 + (Math.sin(i * 1.7) * 30)
            const y = 38 + (i * 4) % 50
            const delay = i * 0.4
            return (
              <div
                key={i}
                className="absolute rounded-full"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  width: 2 + (i % 3),
                  height: 2 + (i % 3),
                  background: warm.replace(')', ' / 0.6)'),
                  filter: 'blur(1px)',
                  animation: `floating ${4 + i * 0.3}s ease-in-out ${delay}s infinite`,
                }}
              />
            )
          })}
        </div>
      )}

      {/* ───────── Lamp assembly ───────── */}
      <div
        className="relative flex flex-col items-center cursor-grab active:cursor-grabbing select-none"
        style={{
          transform: `translateY(${b * -14}px)`,
          transition: isDragging ? 'none' : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        onMouseDown={handleMouseDown}
        onClick={handleClick}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={endDrag}
      >
        {/* ── Lamp head (tilts with drag) ── */}
        <div
          className="relative"
          style={{
            transform: `rotate(${-lampAngle * 0.38}deg)`,
            transformOrigin: 'bottom center',
            transition: isDragging ? 'none' : 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Outer glow halo */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background: `radial-gradient(circle, ${warm.replace(')', ` / ${b * 0.95})`)} 0%, transparent 65%)`,
              transform: 'scale(3.5) translateY(28%)',
              filter: `blur(${18 + b * 30}px)`,
              transition: isDragging ? 'none' : 'all 0.35s ease',
            }}
          />

          {/* Lamp shade SVG */}
          <svg
            width="140"
            height="100"
            viewBox="0 0 140 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="relative z-10"
            style={{
              filter: b > 0.03
                ? `drop-shadow(0 0 ${12 + b * 35}px ${warm.replace(')', ' / 0.95)')}) drop-shadow(0 0 ${60 + b * 100}px ${warm.replace(')', ' / 0.45)')})`
                : 'drop-shadow(0 4px 14px oklch(0 0 0 / 0.65))',
              transition: isDragging ? 'none' : 'filter 0.35s ease',
            }}
          >
            {/* Shade outer body */}
            <path
              d="M24 14 L3 90 L137 90 L116 14 Q70 -2 24 14Z"
              fill={`oklch(${0.10 + b * 0.20} ${0.02 + b * 0.03} ${warmHue})`}
              stroke={`oklch(${0.22 + b * 0.38} ${0.04 + b * 0.06} ${warmHue})`}
              strokeWidth="1.5"
            />
            {/* Shade inner */}
            <path
              d="M29 19 L11 85 L129 85 L111 19 Q70 6 29 19Z"
              fill={`oklch(${0.06 + b * 0.28} ${0.03 + b * 0.05} ${warmHue} / 0.88)`}
            />
            {/* Specular highlight (left edge) */}
            <path
              d="M32 20 L18 54 L22 52 L34 22Z"
              fill={`oklch(1 0 0 / ${0.04 + b * 0.10})`}
            />
            {/* Warm inner glow ellipse */}
            <ellipse
              cx="70" cy="84" rx="58" ry="11"
              fill={warm.replace(')', ` / ${b * 0.95})`)}
            />
            {/* Bulb hot spot */}
            <ellipse
              cx="70" cy="82" rx="38" ry="7"
              fill={warm.replace(')', ` / ${b * 0.85})`)}
              filter="blur(3px)"
            />
            {/* Rim */}
            <rect x="3" y="87" width="134" height="7" rx="3.5"
              fill={`oklch(${0.13 + b * 0.27} ${0.03 + b * 0.04} ${warmHue})`}
            />
            {/* Top cap */}
            <ellipse cx="70" cy="14" rx="10" ry="4.5"
              fill={`oklch(${0.18 + b * 0.22} ${0.03 + b * 0.04} ${warmHue})`}
            />
          </svg>

          {/* ── Primary light cone ── */}
          <div
            className="absolute pointer-events-none"
            style={{
              bottom: '-10px',
              left: '50%',
              transform: 'translateX(-50%)',
              width:  `${coneW}px`,
              height: `${coneH}px`,
              background: `linear-gradient(to bottom, ${warm.replace(')', ` / ${b * 0.78})`)} 0%, ${warmSoft.replace(')', ` / ${b * 0.15})`)} 70%, transparent 100%)`,
              clipPath: 'polygon(26% 0%, 74% 0%, 100% 100%, 0% 100%)',
              filter: `blur(${4 + b * 12}px)`,
              transition: isDragging ? 'none' : 'all 0.35s ease',
            }}
          />

          {/* ── Secondary softer cone (wider, more diffuse) ── */}
          <div
            className="absolute pointer-events-none"
            style={{
              bottom: '-10px',
              left: '50%',
              transform: 'translateX(-50%)',
              width:  `${coneW * 1.5}px`,
              height: `${coneH * 1.25}px`,
              background: `linear-gradient(to bottom, ${warmSoft.replace(')', ` / ${b * 0.32})`)} 0%, transparent 100%)`,
              clipPath: 'polygon(18% 0%, 82% 0%, 100% 100%, 0% 100%)',
              filter: `blur(${18 + b * 24}px)`,
              transition: isDragging ? 'none' : 'all 0.35s ease',
            }}
          />

          {/* ── Tertiary ultra-soft cone (ambient spill) ── */}
          <div
            className="absolute pointer-events-none"
            style={{
              bottom: '-10px',
              left: '50%',
              transform: 'translateX(-50%)',
              width:  `${coneW * 2.2}px`,
              height: `${coneH * 1.6}px`,
              background: `linear-gradient(to bottom, ${warmSoft.replace(')', ` / ${b * 0.12})`)} 0%, transparent 80%)`,
              clipPath: 'polygon(12% 0%, 88% 0%, 100% 100%, 0% 100%)',
              filter: `blur(${30 + b * 30}px)`,
              transition: isDragging ? 'none' : 'all 0.4s ease',
            }}
          />
        </div>

        {/* ── Lamp neck/arm ── */}
        <div
          className="relative z-10"
          style={{
            width: '7px',
            height: '140px',
            background: `linear-gradient(to right, oklch(${0.12 + b * 0.08} 0.01 255), oklch(${0.28 + b * 0.14} 0.012 255), oklch(${0.12 + b * 0.08} 0.01 255))`,
            borderRadius: '3.5px',
            boxShadow: b > 0 ? `0 0 ${b * 14}px oklch(0.78 0.15 75 / ${b * 0.22})` : 'none',
            transition: isDragging ? 'none' : 'all 0.35s ease',
          }}
        />

        {/* ── Base ── */}
        <div
          style={{
            width: '120px',
            height: '20px',
            background: `linear-gradient(to bottom, oklch(${0.16 + b * 0.08} 0.01 255), oklch(${0.10 + b * 0.05} 0.008 255))`,
            borderRadius: '50%',
            boxShadow: `0 8px 28px oklch(0 0 0 / 0.65), ${b > 0 ? `0 0 ${b * 30}px oklch(0.78 0.15 75 / ${b * 0.18})` : 'none'}`,
            transition: isDragging ? 'none' : 'all 0.35s ease',
          }}
        />
      </div>

      {/* ── Hint text ── */}
      <div
        className="absolute bottom-12 sm:bottom-16 left-0 right-0 flex flex-col items-center gap-3 pointer-events-none"
        style={{
          opacity: showHint && b < 0.08 ? 1 : 0,
          transition: 'opacity 1.2s ease',
        }}
      >
        <p
          className="text-[13px] sm:text-[15px] font-light text-center px-8"
          style={{
            color: 'oklch(0.84 0.01 240)',
            textShadow: '0 0 20px oklch(0.7 0.02 240 / 0.4), 0 0 40px oklch(0.6 0.02 240 / 0.15)',
            animation: 'hint-pulse 2.8s ease-in-out infinite',
            letterSpacing: '0.14em',
          }}
        >
          Click or drag the lamp downward to continue
        </p>
        <div
          className="w-px h-8"
          style={{
            background: 'linear-gradient(to bottom, oklch(0.6 0.01 240 / 0.5), transparent)',
            animation: 'hint-pulse 2.8s ease-in-out infinite 0.4s',
          }}
        />
      </div>

      {/* ── Brand watermark ── */}
      <div
        className="absolute top-8 left-0 right-0 flex justify-center pointer-events-none"
        style={{
          opacity: b * 0.5,
          transition: isDragging ? 'none' : 'opacity 0.5s ease',
        }}
      >
        <span className="text-[11px] tracking-[0.5em] uppercase font-light"
          style={{ color: 'oklch(0.78 0.15 75)' }}>
          LingoVerse
        </span>
      </div>
    </div>
  )
}
