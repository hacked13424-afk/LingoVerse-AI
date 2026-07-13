import { useState, useEffect, useRef } from "react"
import { Sparkles, ArrowRight, Play, Star, Mic, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useTheme } from "@/components/theme-provider"

interface HeroProps {
  onNavigate: (page: string) => void
}

const LANGUAGE_CARDS = [
  { flag: '🇯🇵', lang: 'Japanese', level: 'N3', color: 'oklch(0.65 0.22 30)' },
  { flag: '🇪🇸', lang: 'Spanish', level: 'B2', color: 'oklch(0.65 0.2 165)' },
  { flag: '🇫🇷', lang: 'French', level: 'A2', color: 'oklch(0.55 0.22 255)' },
  { flag: '🇩🇪', lang: 'German', level: 'B1', color: 'oklch(0.6 0.18 300)' },
  { flag: '🇨🇳', lang: 'Chinese', level: 'HSK3', color: 'oklch(0.65 0.22 30)' },
  { flag: '🇦🇪', lang: 'Arabic', level: 'A1', color: 'oklch(0.6 0.18 165)' },
]

const STATS = [
  { value: '50+', label: 'Languages' },
  { value: '2M+', label: 'Learners' },
  { value: '98%', label: 'Satisfaction' },
]

// AI connection nodes on the globe
const GLOBE_NODES = [
  { lat: 35, lon: 139, label: 'Tokyo' },
  { lat: 40, lon: -74, label: 'NYC' },
  { lat: 51, lon: 0, label: 'London' },
  { lat: -33, lon: 151, label: 'Sydney' },
  { lat: 19, lon: 72, label: 'Mumbai' },
  { lat: 25, lon: 55, label: 'Dubai' },
  { lat: 48, lon: 2, label: 'Paris' },
  { lat: 39, lon: 116, label: 'Beijing' },
  { lat: -23, lon: -46, label: 'São Paulo' },
  { lat: 52, lon: 13, label: 'Berlin' },
  { lat: 37, lon: 127, label: 'Seoul' },
  { lat: 41, lon: 28, label: 'Istanbul' },
]

function latLonToXY(lat: number, lon: number, radius: number, rotation: number) {
  const latRad = (lat * Math.PI) / 180
  const lonRad = ((lon + rotation) * Math.PI) / 180
  const x = radius * Math.cos(latRad) * Math.sin(lonRad)
  const y = -radius * Math.sin(latRad)
  const z = radius * Math.cos(latRad) * Math.cos(lonRad)
  return { x, y, z, visible: z > -radius * 0.3 }
}

function PremiumGlobe({ isDark, mousePos }: { isDark: boolean, mousePos: { x: number, y: number } }) {
  const [rotation, setRotation] = useState(0)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const animate = () => {
      setRotation(r => (r + 0.15) % 360)
      rafRef.current = requestAnimationFrame(animate)
    }
    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  const radius = 120
  const globeSize = radius * 2

  return (
    <div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{
        width: globeSize + 80,
        height: globeSize + 80,
        transform: `translate(${mousePos.x * 15}px, ${mousePos.y * 15}px)`,
        transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Outer orbit rings */}
      <div
        className="absolute inset-0 rounded-full animate-spin-slow"
        style={{
          border: `1px solid ${isDark ? 'oklch(0.55 0.18 255 / 0.15)' : 'oklch(0.55 0.18 255 / 0.12)'}`,
          borderTop: `2px solid ${isDark ? 'oklch(0.6 0.2 255 / 0.4)' : 'oklch(0.55 0.18 255 / 0.3)'}`,
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          inset: '12px',
          border: `1px dashed ${isDark ? 'oklch(0.55 0.18 300 / 0.12)' : 'oklch(0.55 0.18 300 / 0.1)'}`,
          animation: 'spin-slow 30s linear infinite reverse',
        }}
      />

      {/* Globe sphere */}
      <div
        className="absolute rounded-full overflow-hidden"
        style={{
          inset: '40px',
          width: globeSize,
          height: globeSize,
          background: isDark
            ? 'radial-gradient(circle at 35% 30%, oklch(0.25 0.08 255), oklch(0.1 0.04 255) 60%, oklch(0.06 0.02 255))'
            : 'radial-gradient(circle at 35% 30%, oklch(0.8 0.12 255), oklch(0.55 0.15 255) 60%, oklch(0.4 0.12 255))',
          boxShadow: isDark
            ? '0 0 60px oklch(0.5 0.22 255 / 0.3), inset 0 0 40px oklch(0 0 0 / 0.4), inset 8px 8px 30px oklch(0.3 0.1 255 / 0.3)'
            : '0 0 60px oklch(0.55 0.18 255 / 0.2), inset 0 0 40px oklch(0 0 0 / 0.1), inset -8px -8px 30px oklch(0 0 0 / 0.15)',
        }}
      >
        {/* SVG grid lines + connection lines + city nodes */}
        <svg className="absolute inset-0 pointer-events-none" width={globeSize} height={globeSize}>
          {/* Latitude lines */}
          {[...Array(7)].map((_, i) => {
            const lat = -60 + i * 20
            const y = -radius * Math.sin((lat * Math.PI) / 180)
            const ellipseRadius = radius * Math.cos((lat * Math.PI) / 180)
            return (
              <ellipse
                key={`lat-${i}`}
                cx={radius}
                cy={radius + y}
                rx={ellipseRadius}
                ry={ellipseRadius * 0.15}
                fill="none"
                stroke={isDark ? 'oklch(0.6 0.15 255 / 0.15)' : 'oklch(1 0 0 / 0.2)'}
                strokeWidth="0.5"
              />
            )
          })}

          {/* Longitude lines */}
          {[...Array(6)].map((_, i) => {
            const lon = i * 30 + rotation
            const lonRad = (lon * Math.PI) / 180
            const rx = radius * Math.abs(Math.sin(lonRad))
            return (
              <ellipse
                key={`lon-${i}`}
                cx={radius}
                cy={radius}
                rx={Math.max(1, rx)}
                ry={radius}
                fill="none"
                stroke={isDark ? 'oklch(0.6 0.15 255 / 0.12)' : 'oklch(1 0 0 / 0.15)'}
                strokeWidth="0.5"
              />
            )
          })}

          {/* Connection lines between nodes */}
          {GLOBE_NODES.map((nodeA, i) => {
            const posA = latLonToXY(nodeA.lat, nodeA.lon, radius, rotation)
            if (!posA.visible) return null
            return GLOBE_NODES.slice(i + 1).map((nodeB, j) => {
              const posB = latLonToXY(nodeB.lat, nodeB.lon, radius, rotation)
              if (!posB.visible) return null
              const dist = Math.sqrt((posA.x - posB.x) ** 2 + (posA.y - posB.y) ** 2)
              if (dist > radius * 1.2) return null
              const opacity = Math.min(posA.z / radius, posB.z / radius) * 0.3
              return (
                <line
                  key={`line-${i}-${j}`}
                  x1={radius + posA.x}
                  y1={radius + posA.y}
                  x2={radius + posB.x}
                  y2={radius + posB.y}
                  stroke={isDark ? 'oklch(0.6 0.2 255)' : 'oklch(0.5 0.18 255)'}
                  strokeWidth="0.5"
                  opacity={Math.max(0, opacity)}
                  strokeDasharray="2 3"
                />
              )
            })
          })}

          {/* City nodes as SVG circles */}
          {GLOBE_NODES.map((node, i) => {
            const pos = latLonToXY(node.lat, node.lon, radius, rotation)
            if (!pos.visible) return null
            const opacity = Math.max(0.2, pos.z / radius + 0.3)
            const nodeColor = isDark ? 'oklch(0.7 0.2 255)' : 'oklch(0.5 0.2 255)'
            return (
              <g key={node.label}>
                <circle
                  cx={radius + pos.x}
                  cy={radius + pos.y}
                  r={3}
                  fill={nodeColor}
                  opacity={opacity}
                />
                <circle
                  cx={radius + pos.x}
                  cy={radius + pos.y}
                  r={6}
                  fill="none"
                  stroke={nodeColor}
                  strokeWidth="0.5"
                  opacity={opacity * 0.5}
                  style={{ animation: `pulse-glow ${2 + i * 0.2}s ease-in-out infinite` }}
                />
              </g>
            )
          })}
        </svg>

        {/* Inner shadow for 3D depth */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 70% 70%, transparent 40%, oklch(0 0 0 / 0.3) 100%)',
          }}
        />

        {/* Highlight */}
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            top: '15%',
            left: '20%',
            width: '30%',
            height: '30%',
            background: isDark
              ? 'radial-gradient(circle, oklch(1 0 0 / 0.08), transparent 70%)'
              : 'radial-gradient(circle, oklch(1 0 0 / 0.3), transparent 70%)',
          }}
        />
      </div>

      {/* Orbiting particles */}
      {[0, 72, 144, 216, 288].map((angle, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top: '50%',
            left: '50%',
            width: '6px',
            height: '6px',
            transform: `rotate(${angle + rotation * 0.5}deg) translateX(${radius + 30}px) translateY(-50%)`,
            transformOrigin: '0 0',
          }}
        >
          <div
            className="size-1.5 rounded-full"
            style={{
              background: ['oklch(0.7 0.2 255)', 'oklch(0.7 0.2 165)', 'oklch(0.7 0.2 300)', 'oklch(0.78 0.15 75)', 'oklch(0.7 0.2 30)'][i],
              boxShadow: `0 0 10px ${['oklch(0.7 0.2 255)', 'oklch(0.7 0.2 165)', 'oklch(0.7 0.2 300)', 'oklch(0.78 0.15 75)', 'oklch(0.7 0.2 30)'][i]}`,
            }}
          />
        </div>
      ))}
    </div>
  )
}

export function Hero({ onNavigate }: HeroProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [activeCard, setActiveCard] = useState(0)
  const [scrollY, setScrollY] = useState(0)
  const { theme } = useTheme()
  const heroRef = useRef<HTMLDivElement>(null)
  const isDark = theme === 'dark'

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (!heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      setMousePos({
        x: (e.clientX - rect.left) / rect.width - 0.5,
        y: (e.clientY - rect.top) / rect.height - 0.5,
      })
    }
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('mousemove', handleMouse, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('mousemove', handleMouse)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveCard(c => (c + 1) % LANGUAGE_CARDS.length)
    }, 2500)
    return () => clearInterval(timer)
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen pt-24 pb-16 overflow-hidden flex items-center aurora-bg"
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg grid-fade pointer-events-none" />

      {/* Animated background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute animate-orb"
          style={{
            width: '600px', height: '600px',
            top: '-100px', left: '-100px',
            background: isDark
              ? 'radial-gradient(circle, oklch(0.5 0.22 255 / 0.1) 0%, transparent 70%)'
              : 'radial-gradient(circle, oklch(0.7 0.18 255 / 0.1) 0%, transparent 70%)',
            filter: 'blur(40px)',
            transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px)`,
            transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
        <div
          className="absolute"
          style={{
            width: '500px', height: '500px',
            bottom: '-50px', right: '-50px',
            background: isDark
              ? 'radial-gradient(circle, oklch(0.55 0.2 300 / 0.08) 0%, transparent 70%)'
              : 'radial-gradient(circle, oklch(0.65 0.15 300 / 0.08) 0%, transparent 70%)',
            filter: 'blur(50px)',
            transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -15}px)`,
            transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
            animation: 'orb-float 10s ease-in-out infinite 2s',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-8 items-center">

          {/* Left column */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium glass glass-reflect"
                style={{
                  color: 'oklch(0.55 0.2 255)',
                }}
              >
                <Sparkles className="size-3" />
                Powered by Advanced AI
                <span
                  className="size-1.5 rounded-full animate-pulse-glow"
                  style={{ background: 'oklch(0.6 0.2 165)', boxShadow: '0 0 6px oklch(0.6 0.2 165)' }}
                />
              </div>
            </div>

            {/* Headline */}
            <div className="space-y-4 animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
              <h1
                className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]"
                style={{ textWrap: 'balance' as never }}
              >
                <span style={{ color: isDark ? 'oklch(0.95 0.005 240)' : 'oklch(0.1 0.01 240)' }}>
                  Learn Any
                </span>
                <br />
                <span className="text-gradient-blue">
                  Language
                </span>
                <br />
                <span style={{ color: isDark ? 'oklch(0.95 0.005 240)' : 'oklch(0.1 0.01 240)' }}>
                  with{' '}
                </span>
                <span className="text-gradient-gold">AI</span>
              </h1>
              <p
                className="text-base sm:text-lg max-w-lg leading-relaxed w-full"
                style={{ color: isDark ? 'oklch(0.65 0.01 240)' : 'oklch(0.45 0.01 240)' }}
              >
                Immerse yourself in natural AI conversations, adaptive lessons, and real-time pronunciation feedback. Master any language at your own pace — completely free.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 animate-slide-in-up" style={{ animationDelay: '0.3s' }}>
              <Button
                size="lg"
                onClick={() => onNavigate('lessons')}
                className="h-12 px-6 rounded-2xl text-sm font-semibold btn-premium shimmer-sweep group relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, oklch(0.5 0.22 255), oklch(0.55 0.2 290))',
                  border: 'none',
                  boxShadow: '0 8px 24px oklch(0.5 0.22 255 / 0.35)',
                  color: 'white',
                }}
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="size-4" />
                  Start Learning Free
                  <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </Button>

              <button
                onClick={() => onNavigate('chat')}
                className="flex items-center gap-2.5 h-12 px-5 rounded-2xl text-sm font-medium transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group glass glass-reflect glass-glow"
                style={{
                  color: isDark ? 'oklch(0.8 0.01 240)' : 'oklch(0.3 0.01 240)',
                }}
              >
                <div
                  className="size-6 rounded-full flex items-center justify-center transition-transform group-hover:scale-110"
                  style={{ background: 'oklch(0.55 0.18 255 / 0.15)' }}
                >
                  <Play className="size-3 ml-0.5" style={{ color: 'oklch(0.55 0.18 255)' }} />
                </div>
                See AI Demo
              </button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 animate-slide-in-up" style={{ animationDelay: '0.4s' }}>
              {STATS.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl font-bold" style={{ color: isDark ? 'oklch(0.95 0 0)' : 'oklch(0.1 0.01 240)' }}>
                    {stat.value}
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: isDark ? 'oklch(0.55 0.01 240)' : 'oklch(0.55 0.01 240)' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
              <div className="h-8 w-px mx-2" style={{ background: isDark ? 'oklch(1 0 0 / 0.08)' : 'oklch(0 0 0 / 0.06)' }} />
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-3 fill-current" style={{ color: 'oklch(0.78 0.15 75)' }} />
                ))}
                <span className="text-xs ml-1" style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.5 0.01 240)' }}>
                  4.9/5
                </span>
              </div>
            </div>
          </div>

          {/* Right column - Premium Globe + floating cards */}
          <div
            className="relative h-[380px] sm:h-[500px] lg:h-[600px] animate-slide-in-up"
            style={{
              animationDelay: '0.2s',
              transform: `perspective(1000px) rotateY(${mousePos.x * -3}deg) rotateX(${mousePos.y * 2}deg)`,
              transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              opacity: Math.max(0, 1 - scrollY / 600),
            }}
          >
            <PremiumGlobe isDark={isDark} mousePos={mousePos} />

            {/* Language cards - floating around globe */}
            {LANGUAGE_CARDS.map((card, i) => {
              const positions = [
                { top: '5%', left: '2%' },
                { top: '15%', right: '5%' },
                { bottom: '30%', left: '-5%' },
                { bottom: '20%', right: '0%' },
                { top: '55%', left: '5%' },
                { top: '45%', right: '2%' },
              ]
              const pos = positions[i]
              const isActive = activeCard === i

              return (
                <div
                  key={i}
                  className="absolute card-lift"
                  style={{
                    ...pos,
                    transform: isActive ? 'scale(1.08) translateY(-4px)' : 'scale(1) translateY(0)',
                    animation: `floating ${3 + i * 0.5}s ease-in-out infinite ${i * 0.3}s`,
                    zIndex: isActive ? 10 : 5,
                  }}
                >
                  <div
                    className="glass glass-reflect glass-glow flex items-center gap-2 px-3 py-2 rounded-2xl"
                    style={{
                      boxShadow: isActive
                        ? `0 12px 32px ${card.color.replace(')', ' / 0.25)')}, 0 4px 12px oklch(0 0 0 / 0.1), inset 0 1px 0 oklch(1 0 0 / 0.15)`
                        : '0 4px 16px oklch(0 0 0 / 0.1), inset 0 1px 0 oklch(1 0 0 / 0.1)',
                      borderColor: isActive ? card.color.replace(')', ' / 0.3)') : undefined,
                    }}
                  >
                    <span className="text-lg">{card.flag}</span>
                    <div>
                      <div className="text-xs font-semibold" style={{ color: isDark ? 'oklch(0.9 0 0)' : 'oklch(0.15 0.01 240)' }}>
                        {card.lang}
                      </div>
                      <div
                        className="text-[10px] font-medium"
                        style={{ color: card.color }}
                      >
                        {card.level}
                      </div>
                    </div>
                    {isActive && (
                      <div className="size-1.5 rounded-full animate-pulse-glow ml-1"
                        style={{ background: card.color, boxShadow: `0 0 6px ${card.color}` }} />
                    )}
                  </div>
                </div>
              )
            })}

            {/* AI Assistant bubble */}
            <div
              className="absolute bottom-8 right-8 max-w-[200px] floating"
              style={{ animationDelay: '1s' }}
            >
              <div
                className="p-3 rounded-2xl rounded-br-sm glass-reflect"
                style={{
                  background: 'linear-gradient(135deg, oklch(0.5 0.22 255), oklch(0.55 0.2 290))',
                  boxShadow: '0 8px 24px oklch(0.5 0.22 255 / 0.3), inset 0 1px 0 oklch(1 0 0 / 0.2)',
                }}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="size-5 rounded-full bg-white/20 flex items-center justify-center">
                    <MessageSquare className="size-2.5 text-white" />
                  </div>
                  <span className="text-[10px] font-medium text-white/80">AI Tutor</span>
                  <span className="size-1.5 rounded-full bg-emerald-400 ml-auto animate-pulse" />
                </div>
                <p className="text-xs text-white leading-snug">
                  Konnichiwa! Let's practice your Japanese conversation today 🎯
                </p>
              </div>
              <div className="absolute -bottom-1.5 right-3 w-3 h-3 rotate-45"
                style={{ background: 'oklch(0.55 0.2 290)' }} />
            </div>

            {/* Mic indicator */}
            <div className="absolute top-10 left-12 floating-delayed">
              <div className="glass glass-reflect glass-glow flex items-center gap-2 px-3 py-2 rounded-2xl">
                <div className="size-6 rounded-full flex items-center justify-center"
                  style={{ background: 'oklch(0.65 0.2 165 / 0.15)' }}>
                  <Mic className="size-3" style={{ color: 'oklch(0.6 0.18 165)' }} />
                </div>
                <div>
                  <div className="text-[10px] font-semibold" style={{ color: isDark ? 'oklch(0.9 0 0)' : 'oklch(0.15 0.01 240)' }}>
                    Speaking Score
                  </div>
                  <div className="text-xs font-bold" style={{ color: 'oklch(0.6 0.18 165)' }}>94%</div>
                </div>
              </div>
            </div>

            {/* Streak badge */}
            <div className="absolute top-1/2 right-2 -translate-y-1/2 floating-slow">
              <div className="glass glass-reflect glass-glow flex flex-col items-center px-3 py-2.5 rounded-2xl"
                style={{ boxShadow: '0 8px 24px oklch(0.78 0.15 75 / 0.15), inset 0 1px 0 oklch(1 0 0 / 0.1)' }}>
                <span className="text-2xl">🔥</span>
                <div className="text-xs font-bold mt-0.5" style={{ color: 'oklch(0.78 0.15 75)' }}>47 day</div>
                <div className="text-[10px]" style={{ color: isDark ? 'oklch(0.55 0.01 240)' : 'oklch(0.5 0.01 240)' }}>streak</div>
              </div>
            </div>
          </div>
        </div>

        {/* Language marquee */}
        <div className="mt-16 relative">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {['🇬🇧 English', '🇯🇵 Japanese', '🇪🇸 Spanish', '🇫🇷 French', '🇩🇪 German', '🇨🇳 Chinese', '🇦🇪 Arabic', '🇰🇷 Korean', '🇮🇹 Italian', '🇵🇹 Portuguese', '🇷🇺 Russian', '🇮🇳 Hindi', '🇵🇰 Urdu', '🇹🇷 Turkish'].map((lang, i) => (
              <Badge
                key={i}
                variant="outline"
                className="text-xs px-3 py-1.5 rounded-full font-medium glass glass-reflect card-lift"
                style={{ color: isDark ? 'oklch(0.65 0.01 240)' : 'oklch(0.4 0.01 240)' }}
              >
                {lang}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
