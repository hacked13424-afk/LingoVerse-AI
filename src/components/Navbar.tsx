import { useState, useEffect, useRef, useCallback } from "react"
import { Globe, BookOpen, MessageSquare, LayoutDashboard, Sun, Moon, Menu, X, Sparkles, Mic } from "lucide-react"
import { useTheme } from "@/components/theme-provider"

interface NavbarProps {
  activePage: string
  onNavigate: (page: string) => void
}

const NAV_ITEMS = [
  { id: 'home',      label: 'Home',      icon: Globe         },
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'lessons',   label: 'Lessons',   icon: BookOpen      },
  { id: 'chat',      label: 'AI Chat',   icon: MessageSquare },
  { id: 'practice',  label: 'Practice',  icon: Mic           },
]

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen]     = useState(false)
  const [scrolled, setScrolled]         = useState(false)
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0, opacity: 0 })
  const [hovered, setHovered]           = useState<string | null>(null)
  const [themeAnimating, setThemeAnimating] = useState(false)

  const navRef  = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  const { theme, setTheme } = useTheme()
  const isDark = theme === 'dark' ||
    (theme === 'system' && typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches)

  /* ── Sliding pill indicator ── */
  const updateIndicator = useCallback((pageId: string) => {
    const el  = itemRefs.current[pageId]
    const nav = navRef.current
    if (!el || !nav) return
    const navRect  = nav.getBoundingClientRect()
    const itemRect = el.getBoundingClientRect()
    setIndicatorStyle({
      left:    itemRect.left - navRect.left,
      width:   itemRect.width,
      opacity: 1,
    })
  }, [])

  useEffect(() => {
    // Defer so refs are mounted
    const id = requestAnimationFrame(() => updateIndicator(activePage))
    const onResize = () => updateIndicator(activePage)
    window.addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(id); window.removeEventListener('resize', onResize) }
  }, [activePage, updateIndicator])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleThemeToggle = () => {
    setThemeAnimating(true)
    setTheme(isDark ? 'light' : 'dark')
    setTimeout(() => setThemeAnimating(false), 550)
  }

  const handleNavigate = (page: string) => {
    onNavigate(page)
    setMobileOpen(false)
    requestAnimationFrame(() => updateIndicator(page))
  }

  /* ── Hover: move indicator to hovered item, return to active on leave ── */
  const handleMouseEnter = (id: string) => {
    setHovered(id)
    updateIndicator(id)
  }
  const handleMouseLeave = () => {
    setHovered(null)
    updateIndicator(activePage)
  }

  const pillColor = isDark
    ? 'oklch(0.12 0.018 255 / 0.72)'
    : 'oklch(0.99 0.003 240 / 0.68)'

  const pillBorder = isDark
    ? 'oklch(1 0 0 / 0.10)'
    : 'oklch(1 0 0 / 0.55)'

  const pillShadow = isDark
    ? '0 8px 40px oklch(0 0 0 / 0.55), 0 2px 0 oklch(1 0 0 / 0.07) inset, 0 -1px 0 oklch(0 0 0 / 0.25) inset'
    : '0 8px 40px oklch(0 0 0 / 0.12), 0 1px 0 oklch(1 0 0 / 0.9) inset, 0 -1px 0 oklch(0 0 0 / 0.04) inset'

  const activeItemColor = isDark ? 'oklch(0.97 0 0)' : 'oklch(0.12 0.01 240)'
  const dimItemColor    = isDark ? 'oklch(0.58 0.01 240)' : 'oklch(0.48 0.01 240)'

  return (
    <>
      {/* ───────── Desktop nav ───────── */}
      <nav
        className="fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-500"
        style={{ top: scrolled ? '0.625rem' : '1rem' }}
        aria-label="Main navigation"
      >
        <div
          ref={navRef}
          className="relative flex items-center gap-0.5 px-2 py-1.5 rounded-full overflow-visible"
          style={{
            background:           pillColor,
            backdropFilter:       'blur(40px) saturate(220%) brightness(1.05)',
            WebkitBackdropFilter: 'blur(40px) saturate(220%) brightness(1.05)',
            border:               `1px solid ${pillBorder}`,
            boxShadow:            pillShadow,
            /* Horizontal width caps */
            width: 'min(700px, calc(100vw - 1.5rem))',
            /* Liquid glass top reflection */
          }}
        >
          {/* Top reflection streak */}
          <span
            aria-hidden
            className="pointer-events-none absolute left-[12%] right-[12%] top-0 h-px rounded-full"
            style={{
              background: isDark
                ? 'linear-gradient(90deg, transparent, oklch(1 0 0 / 0.22), transparent)'
                : 'linear-gradient(90deg, transparent, oklch(1 0 0 / 0.85), transparent)',
            }}
          />

          {/* ── Logo ── */}
          <button
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full shrink-0 group transition-opacity duration-200 hover:opacity-80"
          >
            <div
              className="size-6 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105"
              style={{
                background: 'linear-gradient(140deg, oklch(0.52 0.24 255), oklch(0.58 0.22 290))',
                boxShadow:  '0 0 0 2px oklch(0.55 0.22 255 / 0.25), 0 2px 8px oklch(0.5 0.22 255 / 0.4)',
              }}
            >
              <Globe className="size-3 text-white" strokeWidth={2.5} />
            </div>
            <span
              className="text-[13px] font-bold tracking-tight leading-none hidden sm:block"
              style={{ color: isDark ? 'oklch(0.92 0.005 240)' : 'oklch(0.14 0.01 240)' }}
            >
              LingoVerse
            </span>
          </button>

          {/* ── Divider ── */}
          <span
            aria-hidden
            className="hidden md:block shrink-0 mx-0.5"
            style={{
              width: '1px', height: '18px', borderRadius: '1px',
              background: isDark ? 'oklch(1 0 0 / 0.1)' : 'oklch(0 0 0 / 0.1)',
            }}
          />

          {/* ── Nav items ── */}
          <div className="hidden md:flex items-center gap-0.5 flex-1 relative">
            {/* Sliding liquid indicator */}
            <div
              aria-hidden
              className="absolute top-0 bottom-0 pointer-events-none rounded-full"
              style={{
                left:   indicatorStyle.left,
                width:  indicatorStyle.width,
                opacity: indicatorStyle.opacity,
                background: isDark
                  ? 'oklch(0.28 0.035 255 / 0.90)'
                  : 'oklch(0.99 0.003 240 / 0.90)',
                border: `1px solid ${isDark ? 'oklch(1 0 0 / 0.18)' : 'oklch(0 0 0 / 0.07)'}`,
                boxShadow: isDark
                  ? '0 1px 0 oklch(1 0 0 / 0.18) inset, 0 4px 16px oklch(0 0 0 / 0.4)'
                  : '0 1px 0 oklch(1 0 0 / 0.95) inset, 0 2px 8px oklch(0 0 0 / 0.07)',
                transition: 'left 0.38s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.38s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.25s ease',
              }}
            />

            {NAV_ITEMS.map((item) => {
              const isActive  = activePage === item.id
              const isHovered = hovered === item.id
              return (
                <button
                  key={item.id}
                  ref={(el) => { itemRefs.current[item.id] = el }}
                  onClick={() => handleNavigate(item.id)}
                  onMouseEnter={() => handleMouseEnter(item.id)}
                  onMouseLeave={handleMouseLeave}
                  className="relative z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 select-none whitespace-nowrap"
                  style={{
                    color: (isActive || isHovered) ? activeItemColor : dimItemColor,
                    letterSpacing: '-0.01em',
                  }}
                >
                  <item.icon
                    className="shrink-0 transition-all duration-200"
                    style={{
                      width: 13, height: 13,
                      color: isActive
                        ? 'oklch(0.6 0.2 255)'
                        : (isHovered ? (isDark ? 'oklch(0.75 0.01 240)' : 'oklch(0.35 0.01 240)') : 'currentColor'),
                      transform: isActive ? 'scale(1.08)' : 'scale(1)',
                    }}
                  />
                  {item.label}
                </button>
              )
            })}
          </div>

          {/* ── Right controls ── */}
          <div className="flex items-center gap-1 ml-auto shrink-0">
            {/* Theme toggle */}
            <button
              onClick={handleThemeToggle}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="relative size-8 rounded-full flex items-center justify-center overflow-hidden transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                background: isDark ? 'oklch(1 0 0 / 0.07)' : 'oklch(0 0 0 / 0.05)',
                border: `1px solid ${isDark ? 'oklch(1 0 0 / 0.10)' : 'oklch(0 0 0 / 0.07)'}`,
              }}
            >
              {/* Outgoing icon */}
              <span
                aria-hidden
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  opacity:    themeAnimating ? 0 : 1,
                  transform:  themeAnimating
                    ? (isDark ? 'rotate(90deg) scale(0.4)' : 'rotate(-90deg) scale(0.4)')
                    : 'rotate(0deg) scale(1)',
                  transition: 'opacity 0.28s ease, transform 0.38s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  color: isDark ? 'oklch(0.82 0.14 75)' : 'oklch(0.45 0.08 240)',
                }}
              >
                {isDark ? <Sun className="size-3.5" strokeWidth={2} /> : <Moon className="size-3.5" strokeWidth={2} />}
              </span>
              {/* Incoming icon */}
              <span
                aria-hidden
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  opacity:   themeAnimating ? 1 : 0,
                  transform: themeAnimating
                    ? 'rotate(0deg) scale(1)'
                    : (isDark ? 'rotate(-90deg) scale(0.4)' : 'rotate(90deg) scale(0.4)'),
                  transition: 'opacity 0.28s ease, transform 0.38s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  color: isDark ? 'oklch(0.45 0.08 240)' : 'oklch(0.82 0.14 75)',
                }}
              >
                {isDark ? <Moon className="size-3.5" strokeWidth={2} /> : <Sun className="size-3.5" strokeWidth={2} />}
              </span>
            </button>

            {/* CTA — desktop only */}
            <button
              onClick={() => handleNavigate('lessons')}
              className="hidden md:flex items-center gap-1.5 h-7 px-3 rounded-full text-[12px] font-semibold transition-all duration-200 hover:scale-105 active:scale-95 select-none shimmer-sweep btn-premium overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, oklch(0.52 0.24 255), oklch(0.58 0.22 290))',
                color:      'oklch(0.98 0 0)',
                boxShadow:  '0 3px 14px oklch(0.52 0.24 255 / 0.38), 0 1px 0 oklch(1 0 0 / 0.2) inset',
                border:     'none',
              }}
            >
              <Sparkles className="size-3" strokeWidth={2.5} />
              Start Free
            </button>

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setMobileOpen(o => !o)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="md:hidden size-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                background: isDark ? 'oklch(1 0 0 / 0.07)' : 'oklch(0 0 0 / 0.05)',
                border: `1px solid ${isDark ? 'oklch(1 0 0 / 0.10)' : 'oklch(0 0 0 / 0.07)'}`,
                color: isDark ? 'oklch(0.75 0 0)' : 'oklch(0.3 0 0)',
              }}
            >
              <span style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transform: mobileOpen ? 'rotate(90deg)' : 'rotate(0deg)',
                transition: 'transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}>
                {mobileOpen ? <X className="size-3.5" strokeWidth={2.5} /> : <Menu className="size-3.5" strokeWidth={2.5} />}
              </span>
            </button>
          </div>
        </div>

        {/* ───────── Mobile drawer ───────── */}
        <div
          className="md:hidden overflow-hidden"
          style={{
            maxHeight:  mobileOpen ? '480px' : '0px',
            opacity:    mobileOpen ? 1 : 0,
            transition: 'max-height 0.42s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease',
            marginTop:  mobileOpen ? '6px' : '0px',
          }}
        >
          <div
            className="rounded-3xl px-2.5 py-2 space-y-0.5"
            style={{
              background:           pillColor,
              backdropFilter:       'blur(40px) saturate(220%)',
              WebkitBackdropFilter: 'blur(40px) saturate(220%)',
              border:               `1px solid ${pillBorder}`,
              boxShadow:            pillShadow,
            }}
          >
            {NAV_ITEMS.map(item => {
              const isActive = activePage === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-[14px] font-medium transition-all duration-200"
                  style={{
                    background: isActive
                      ? (isDark ? 'oklch(0.22 0.025 255 / 0.8)' : 'oklch(0.97 0.005 240 / 0.8)')
                      : 'transparent',
                    color: isActive ? activeItemColor : dimItemColor,
                  }}
                >
                  <item.icon
                    className="size-4 shrink-0"
                    style={{ color: isActive ? 'oklch(0.6 0.2 255)' : 'currentColor' }}
                  />
                  {item.label}
                </button>
              )
            })}

            <div
              className="mx-1 my-1"
              style={{ height: '1px', background: isDark ? 'oklch(1 0 0 / 0.07)' : 'oklch(0 0 0 / 0.06)' }}
            />

            <button
              onClick={() => handleNavigate('lessons')}
              className="w-full flex items-center justify-center gap-2 h-10 rounded-2xl text-[14px] font-semibold transition-all duration-200 hover:opacity-90 active:scale-[0.98] btn-premium shimmer-sweep overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, oklch(0.52 0.24 255), oklch(0.58 0.22 290))',
                color:      'oklch(0.98 0 0)',
                boxShadow:  '0 3px 14px oklch(0.52 0.24 255 / 0.35)',
                border:     'none',
              }}
            >
              <Sparkles className="size-4" strokeWidth={2} />
              Start Learning Free
            </button>
          </div>
        </div>
      </nav>
    </>
  )
}
