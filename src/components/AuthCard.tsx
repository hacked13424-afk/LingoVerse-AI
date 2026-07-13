import { useState } from "react"
import { Eye, EyeOff, Globe, ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface AuthCardProps {
  onSuccess: () => void
  visible: boolean
}

export function AuthCard({ onSuccess, visible }: AuthCardProps) {
  const [mode, setMode] = useState<"login" | "signup">("login")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({ name: "", email: "", password: "" })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      onSuccess()
    }, 1200)
  }

  const switchMode = () => {
    setMode(m => m === "login" ? "signup" : "login")
    setFormData({ name: "", email: "", password: "" })
  }

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-4 z-20"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.97)',
        transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
        pointerEvents: visible ? 'all' : 'none',
      }}
    >
      {/* Card */}
      <div
        className="relative w-full max-w-sm rounded-3xl overflow-hidden glass-strong glass-reflect glass-glow"
        style={{
          boxShadow: '0 32px 80px oklch(0 0 0 / 0.5), inset 0 1px 0 oklch(1 0 0 / 0.15)',
        }}
      >
        {/* Glow orbs behind card */}
        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full pointer-events-none"
          style={{
            background: 'oklch(0.6 0.22 255 / 0.15)',
            filter: 'blur(40px)',
          }}
        />
        <div className="absolute -bottom-12 -left-12 w-40 h-40 rounded-full pointer-events-none"
          style={{
            background: 'oklch(0.6 0.18 300 / 0.12)',
            filter: 'blur(40px)',
          }}
        />

        <div className="relative p-8 pb-6">
          {/* Logo */}
          <div className="flex items-center gap-2.5 mb-8">
            <div className="size-9 rounded-xl flex items-center justify-center glass-reflect"
              style={{
                background: 'linear-gradient(135deg, oklch(0.5 0.22 255), oklch(0.55 0.2 290))',
                boxShadow: '0 4px 16px oklch(0.5 0.22 255 / 0.4), inset 0 1px 0 oklch(1 0 0 / 0.2)',
              }}>
              <Globe className="size-4 text-white" strokeWidth={1.5} />
            </div>
            <span className="font-semibold text-sm tracking-wide text-white/90">LingoVerse AI</span>
          </div>

          {/* Tab switcher */}
          <div className="relative flex rounded-xl p-1 mb-6"
            style={{ background: 'oklch(0 0 0 / 0.2)' }}>
            <div
              className="absolute top-1 bottom-1 rounded-lg transition-all duration-300 ease-out glass-reflect"
              style={{
                left: mode === 'login' ? '4px' : 'calc(50% + 2px)',
                width: 'calc(50% - 6px)',
                background: 'oklch(1 0 0 / 0.1)',
                border: '1px solid oklch(1 0 0 / 0.15)',
                boxShadow: 'inset 0 1px 0 oklch(1 0 0 / 0.1)',
              }}
            />
            {(["login", "signup"] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setMode(tab)}
                className="relative flex-1 py-2 text-sm font-medium rounded-lg transition-colors duration-200 z-10"
                style={{ color: mode === tab ? 'oklch(0.95 0 0)' : 'oklch(0.6 0.01 240)' }}
              >
                {tab === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          {/* Headline */}
          <div className="mb-6 overflow-hidden">
            <h1 className="text-2xl font-bold tracking-tight text-white">
              {mode === 'login' ? 'Welcome back' : 'Start your journey'}
            </h1>
            <p className="text-sm mt-1" style={{ color: 'oklch(0.65 0.01 240)' }}>
              {mode === 'login'
                ? 'Sign in to continue learning'
                : 'Learn any language with AI, for free'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div
                className="space-y-1.5 overflow-hidden"
                style={{ animation: 'slideInUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}
              >
                <Label className="text-xs font-medium" style={{ color: 'oklch(0.7 0.01 240)' }}>
                  Full Name
                </Label>
                <Input
                  placeholder="Alex Johnson"
                  value={formData.name}
                  onChange={e => setFormData(d => ({ ...d, name: e.target.value }))}
                  className="h-11 rounded-xl border-0 text-sm text-white placeholder:text-white/30 glass"
                  style={{ boxShadow: 'none', outline: 'none' }}
                />
              </div>
            )}

            <div className="space-y-1.5">
              <Label className="text-xs font-medium" style={{ color: 'oklch(0.7 0.01 240)' }}>
                Email
              </Label>
              <Input
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={e => setFormData(d => ({ ...d, email: e.target.value }))}
                className="h-11 rounded-xl border-0 text-sm text-white placeholder:text-white/30 glass"
                style={{ boxShadow: 'none' }}
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-medium" style={{ color: 'oklch(0.7 0.01 240)' }}>
                Password
              </Label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={e => setFormData(d => ({ ...d, password: e.target.value }))}
                  className="h-11 rounded-xl border-0 text-sm text-white placeholder:text-white/30 pr-10 glass"
                  style={{ boxShadow: 'none' }}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-opacity hover:opacity-100"
                  style={{ color: 'oklch(0.6 0.01 240)', opacity: 0.6 }}
                  onClick={() => setShowPassword(s => !s)}
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            {mode === 'login' && (
              <div className="text-right">
                <button type="button" className="text-xs hover:opacity-100 transition-opacity"
                  style={{ color: 'oklch(0.65 0.18 255)', opacity: 0.8 }}>
                  Forgot password?
                </button>
              </div>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 rounded-xl text-sm font-semibold mt-2 btn-premium shimmer-sweep group overflow-hidden relative"
              style={{
                background: 'linear-gradient(135deg, oklch(0.5 0.22 255), oklch(0.55 0.2 290))',
                border: 'none',
                boxShadow: '0 8px 24px oklch(0.5 0.22 255 / 0.35), inset 0 1px 0 oklch(1 0 0 / 0.2)',
                color: 'white',
              }}
            >
              <span className={`flex items-center justify-center gap-2 transition-all duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
                {mode === 'login' ? 'Sign In' : 'Create Account'}
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </span>
              {isLoading && (
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                </span>
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px" style={{ background: 'oklch(1 0 0 / 0.08)' }} />
            <span className="text-xs" style={{ color: 'oklch(0.5 0.01 240)' }}>or continue with</span>
            <div className="flex-1 h-px" style={{ background: 'oklch(1 0 0 / 0.08)' }} />
          </div>

          {/* Social buttons */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { name: 'Google', letter: 'G' },
              { name: 'Apple', letter: '' },
            ].map(p => (
              <button
                key={p.name}
                className="h-10 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] glass glass-reflect"
                style={{ color: 'oklch(0.8 0.01 240)' }}
              >
                {p.name === 'Apple' ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                )}
                {p.name}
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div
          className="px-8 py-4 text-center"
          style={{ borderTop: '1px solid oklch(1 0 0 / 0.07)', background: 'oklch(0 0 0 / 0.1)' }}
        >
          <p className="text-xs" style={{ color: 'oklch(0.55 0.01 240)' }}>
            {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={switchMode}
              className="font-semibold hover:opacity-100 transition-opacity"
              style={{ color: 'oklch(0.65 0.18 255)', opacity: 0.9 }}
            >
              {mode === 'login' ? 'Sign up free' : 'Sign in'}
            </button>
          </p>
          <div className="flex items-center justify-center gap-1 mt-2">
            <Sparkles className="size-3" style={{ color: 'oklch(0.78 0.15 75)' }} />
            <p className="text-xs" style={{ color: 'oklch(0.4 0.01 240)' }}>
              Always 100% free. No credit card required.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
