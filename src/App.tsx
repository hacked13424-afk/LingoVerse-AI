import { useState, useCallback } from "react"
import { LampLanding } from "@/components/LampLanding"
import { AuthCard } from "@/components/AuthCard"
import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/Hero"
import { Features } from "@/components/Features"
import { Dashboard } from "@/components/Dashboard"
import { AiChat } from "@/components/AiChat"
import { Lessons } from "@/components/Lessons"
import { Practice } from "@/components/Practice"
import { useTheme } from "@/components/theme-provider"
import { Globe, Heart } from "lucide-react"

type AppState = 'lamp' | 'auth' | 'app'
type Page = 'home' | 'dashboard' | 'lessons' | 'chat' | 'practice'

function Footer() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  return (
    <footer
      className="py-12 px-4 sm:px-6 mt-8"
      style={{ borderTop: `1px solid ${isDark ? 'oklch(1 0 0 / 0.06)' : 'oklch(0 0 0 / 0.05)'}` }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div
              className="size-7 rounded-lg flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, oklch(0.5 0.22 255), oklch(0.55 0.2 290))',
                boxShadow: '0 2px 8px oklch(0.5 0.22 255 / 0.3)',
              }}
            >
              <Globe className="size-3.5 text-white" strokeWidth={2} />
            </div>
            <span className="font-bold text-sm" style={{ color: isDark ? 'oklch(0.9 0.005 240)' : 'oklch(0.15 0.01 240)' }}>
              LingoVerse AI
            </span>
          </div>

          <p className="text-xs flex items-center gap-1.5" style={{ color: isDark ? 'oklch(0.5 0.01 240)' : 'oklch(0.55 0.01 240)' }}>
            Made with <Heart className="size-3 fill-current" style={{ color: 'oklch(0.65 0.2 30)' }} /> for language learners worldwide
          </p>

          <div className="flex items-center gap-4">
            <span className="text-xs" style={{ color: isDark ? 'oklch(0.45 0.01 240)' : 'oklch(0.55 0.01 240)' }}>
              © 2025 LingoVerse AI • Always Free
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

function MainContent({ page, onNavigate }: { page: Page, onNavigate: (p: string) => void }) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <div
      className="min-h-screen transition-colors duration-500"
      style={{
        background: isDark
          ? 'oklch(0.08 0.01 250)'
          : 'oklch(0.975 0.005 240)',
      }}
    >
      <Navbar activePage={page} onNavigate={onNavigate} />
      {page === 'home' && (
        <>
          <Hero onNavigate={onNavigate} />
          <Features />
          <Footer />
        </>
      )}
      {page === 'dashboard' && <Dashboard />}
      {page === 'lessons' && <Lessons />}
      {page === 'chat' && <AiChat />}
      {page === 'practice' && <Practice />}
    </div>
  )
}

export function App() {
  const [appState, setAppState] = useState<AppState>('lamp')
  const [authVisible, setAuthVisible] = useState(false)
  const [page, setPage] = useState<Page>('home')
  const [isTransitioning, setIsTransitioning] = useState(false)
  const { theme: _theme } = useTheme()

  const handleLampActivate = useCallback(() => {
    setAuthVisible(true)
    setTimeout(() => setAppState('auth'), 100)
  }, [])

  const handleAuthSuccess = useCallback(() => {
    setIsTransitioning(true)
    setTimeout(() => {
      setAppState('app')
      setIsTransitioning(false)
    }, 700)
  }, [])

  const handleNavigate = useCallback((p: string) => {
    setPage(p as Page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return (
    <div className="relative overflow-hidden">
      {/* Lamp landing */}
      {(appState === 'lamp' || appState === 'auth') && (
        <div
          className="fixed inset-0 z-10"
          style={{
            opacity: isTransitioning ? 0 : 1,
            transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
            pointerEvents: isTransitioning ? 'none' : 'all',
          }}
        >
          <LampLanding onEnter={handleLampActivate} />
          <AuthCard
            onSuccess={handleAuthSuccess}
            visible={authVisible}
          />
        </div>
      )}

      {/* Main app */}
      <div
        className="relative z-0"
        style={{
          opacity: appState === 'app' ? 1 : 0,
          transform: appState === 'app' ? 'scale(1)' : 'scale(1.02)',
          transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
          pointerEvents: appState === 'app' ? 'all' : 'none',
        }}
      >
        <MainContent page={page} onNavigate={handleNavigate} />
      </div>

      {/* Dev shortcut: click logo area to skip lamp */}
      {appState === 'lamp' && (
        <button
          className="fixed bottom-4 right-4 z-50 text-xs px-3 py-1.5 rounded-full opacity-20 hover:opacity-60 transition-opacity"
          style={{
            background: 'oklch(1 0 0 / 0.1)',
            border: '1px solid oklch(1 0 0 / 0.15)',
            color: 'oklch(0.7 0 0)',
          }}
          onClick={() => { setAuthVisible(true); setAppState('auth') }}
        >
          Skip intro
        </button>
      )}
    </div>
  )
}

export default App
