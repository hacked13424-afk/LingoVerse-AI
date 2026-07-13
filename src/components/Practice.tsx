import { useState } from "react"
import { Mic, Volume2, RefreshCw, Star, Brain, Headphones, MessageSquare, ChevronRight, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/components/theme-provider"

type Mode = 'flashcards' | 'speaking' | 'listening' | 'conversation'

const FLASHCARDS = [
  { front: 'こんにちは', back: 'Konnichiwa', meaning: 'Hello / Good afternoon', lang: 'Japanese' },
  { front: 'ありがとう', back: 'Arigatou',   meaning: 'Thank you',              lang: 'Japanese' },
  { front: 'すみません', back: 'Sumimasen',   meaning: 'Excuse me / Sorry',      lang: 'Japanese' },
  { front: 'おはよう',   back: 'Ohayou',      meaning: 'Good morning',           lang: 'Japanese' },
  { front: 'さようなら', back: 'Sayounara',   meaning: 'Goodbye',                lang: 'Japanese' },
]

const MODES: { id: Mode; label: string; icon: typeof Mic; color: string; description: string }[] = [
  { id: 'flashcards',  label: 'Flashcards',  icon: Brain,       color: 'oklch(0.6 0.2 255)',   description: 'Review vocabulary with spaced repetition' },
  { id: 'speaking',    label: 'Speaking',    icon: Mic,          color: 'oklch(0.65 0.18 30)',  description: 'Practice pronunciation with AI feedback' },
  { id: 'listening',   label: 'Listening',   icon: Headphones,   color: 'oklch(0.6 0.18 165)',  description: 'Train your ear with native audio' },
  { id: 'conversation', label: 'Conversation', icon: MessageSquare, color: 'oklch(0.55 0.2 290)',  description: 'Role-play real-world scenarios' },
]

export function Practice() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [mode, setMode] = useState<Mode | null>(null)
  const [cardIdx, setCardIdx] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [known, setKnown] = useState<Set<number>>(new Set())

  const card = FLASHCARDS[cardIdx]

  const nextCard = () => {
    setFlipped(false)
    setTimeout(() => setCardIdx(i => (i + 1) % FLASHCARDS.length), 200)
  }

  const markKnown = () => {
    setKnown(s => new Set(s).add(cardIdx))
    nextCard()
  }

  if (mode) {
    const activeMode = MODES.find(m => m.id === mode)!
    return (
      <div
        className="min-h-screen pt-20 pb-12 px-4 sm:px-6 aurora-bg"
        style={{ background: isDark ? 'oklch(0.08 0.01 250)' : 'oklch(0.975 0.005 240)' }}
      >
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8 animate-fade-in-scale">
            <button
              onClick={() => setMode(null)}
              className="flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-70"
              style={{ color: isDark ? 'oklch(0.7 0.01 240)' : 'oklch(0.45 0.01 240)' }}
            >
              <ChevronRight className="size-4 rotate-180" />
              Back to modes
            </button>
            <div className="flex items-center gap-2">
              <activeMode.icon className="size-4" style={{ color: activeMode.color }} />
              <span className="text-sm font-semibold" style={{ color: isDark ? 'oklch(0.9 0.005 240)' : 'oklch(0.15 0.01 240)' }}>
                {activeMode.label}
              </span>
            </div>
          </div>

          {/* Flashcard mode */}
          {mode === 'flashcards' && (
            <div className="animate-fade-in-scale">
              {/* Progress */}
              <div className="flex items-center justify-center gap-2 mb-6">
                {FLASHCARDS.map((_, i) => (
                  <div
                    key={i}
                    className="h-1.5 rounded-full transition-all duration-300"
                    style={{
                      width: i === cardIdx ? 32 : 12,
                      background: known.has(i)
                        ? 'oklch(0.6 0.18 165)'
                        : i === cardIdx
                          ? (isDark ? 'oklch(0.65 0.22 255)' : 'oklch(0.5 0.2 255)')
                          : (isDark ? 'oklch(0.2 0.015 255)' : 'oklch(0.9 0.005 240)'),
                    }}
                  />
                ))}
              </div>

              {/* Card */}
              <div
                className="relative mx-auto perspective-1000"
                style={{ width: '100%', maxWidth: '420px', height: '320px' }}
              >
                <div
                  className="relative w-full h-full preserve-3d cursor-pointer"
                  style={{
                    transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                    transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                  onClick={() => setFlipped(f => !f)}
                >
                  {/* Front */}
                  <div
                    className="absolute inset-0 backface-hidden rounded-3xl flex flex-col items-center justify-center glass glass-reflect glass-glow"
                    style={{ padding: '2rem' }}
                  >
                    <span className="text-xs font-medium mb-4" style={{ color: isDark ? 'oklch(0.5 0.01 240)' : 'oklch(0.55 0.01 240)' }}>
                      {card.lang}
                    </span>
                    <p className="text-5xl font-bold mb-4" style={{ color: isDark ? 'oklch(0.95 0.005 240)' : 'oklch(0.12 0.01 240)' }}>
                      {card.front}
                    </p>
                    <p className="text-sm" style={{ color: isDark ? 'oklch(0.5 0.01 240)' : 'oklch(0.55 0.01 240)' }}>
                      Tap to flip
                    </p>
                  </div>
                  {/* Back */}
                  <div
                    className="absolute inset-0 backface-hidden rounded-3xl flex flex-col items-center justify-center glass glass-reflect glass-glow"
                    style={{ padding: '2rem', transform: 'rotateY(180deg)' }}
                  >
                    <p className="text-3xl font-bold mb-2" style={{ color: isDark ? 'oklch(0.9 0.005 240)' : 'oklch(0.15 0.01 240)' }}>
                      {card.back}
                    </p>
                    <p className="text-lg mb-4" style={{ color: isDark ? 'oklch(0.65 0.01 240)' : 'oklch(0.45 0.01 240)' }}>
                      {card.meaning}
                    </p>
                    <div className="flex gap-3 mt-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); markKnown() }}
                        className="flex items-center gap-1.5 h-9 px-4 rounded-xl text-sm font-medium transition-all hover:scale-105 active:scale-95"
                        style={{ background: 'oklch(0.6 0.18 165 / 0.15)', color: 'oklch(0.6 0.18 165)', border: '1px solid oklch(0.6 0.18 165 / 0.3)' }}
                      >
                        <Check className="size-4" /> Known
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); nextCard() }}
                        className="flex items-center gap-1.5 h-9 px-4 rounded-xl text-sm font-medium transition-all hover:scale-105 active:scale-95"
                        style={{ background: isDark ? 'oklch(0.5 0.01 240 / 0.1)' : 'oklch(0 0 0 / 0.05)', color: isDark ? 'oklch(0.7 0.01 240)' : 'oklch(0.4 0.01 240)', border: `1px solid ${isDark ? 'oklch(1 0 0 / 0.1)' : 'oklch(0 0 0 / 0.08)'}` }}
                      >
                        <X className="size-4" /> Skip
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-3 mt-8">
                <Button
                  variant="ghost"
                  onClick={() => { setFlipped(false); setCardIdx(0); setKnown(new Set()) }}
                  className="transition-all hover:scale-105 active:scale-95"
                  style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.5 0.01 240)' }}
                >
                  <RefreshCw className="size-4 mr-2" /> Restart
                </Button>
              </div>

              <p className="text-center text-xs mt-6" style={{ color: isDark ? 'oklch(0.4 0.01 240)' : 'oklch(0.55 0.01 240)' }}>
                {known.size} of {FLASHCARDS.length} mastered
              </p>
            </div>
          )}

          {/* Speaking mode */}
          {mode === 'speaking' && (
            <div className="animate-fade-in-scale flex flex-col items-center justify-center py-16">
              <div
                className="size-32 rounded-full flex items-center justify-center mb-8 transition-all duration-300 hover:scale-105"
                style={{
                  background: `${activeMode.color}15`,
                  border: `2px solid ${activeMode.color}40`,
                  boxShadow: `0 0 60px ${activeMode.color}30`,
                }}
              >
                <Mic className="size-12" style={{ color: activeMode.color }} />
              </div>
              <h2 className="text-2xl font-bold mb-2" style={{ color: isDark ? 'oklch(0.9 0.005 240)' : 'oklch(0.15 0.01 240)' }}>
                Pronunciation Practice
              </h2>
              <p className="text-sm mb-8 text-center max-w-sm" style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.5 0.01 240)' }}>
                Say the word below. AI will analyze your pronunciation and provide instant feedback.
              </p>
              <div
                className="px-8 py-6 rounded-2xl mb-8 glass glass-reflect"
                style={{ textAlign: 'center' }}
              >
                <p className="text-4xl font-bold mb-2" style={{ color: isDark ? 'oklch(0.95 0.005 240)' : 'oklch(0.12 0.01 240)' }}>
                  こんにちは
                </p>
                <p className="text-sm" style={{ color: isDark ? 'oklch(0.55 0.01 240)' : 'oklch(0.5 0.01 240)' }}>
                  Konnichiwa — Hello
                </p>
              </div>
              <Button
                className="h-12 px-8 rounded-2xl text-sm font-semibold btn-premium shimmer-sweep overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${activeMode.color}, oklch(0.5 0.15 30))`, color: 'white', border: 'none' }}
              >
                <Mic className="size-4 mr-2" /> Hold to Speak
              </Button>
            </div>
          )}

          {/* Listening mode */}
          {mode === 'listening' && (
            <div className="animate-fade-in-scale flex flex-col items-center justify-center py-16">
              <div
                className="size-32 rounded-full flex items-center justify-center mb-8 transition-all duration-300 hover:scale-105 cursor-pointer"
                style={{
                  background: `${activeMode.color}15`,
                  border: `2px solid ${activeMode.color}40`,
                  boxShadow: `0 0 60px ${activeMode.color}30`,
                }}
              >
                <Volume2 className="size-12" style={{ color: activeMode.color }} />
              </div>
              <h2 className="text-2xl font-bold mb-2" style={{ color: isDark ? 'oklch(0.9 0.005 240)' : 'oklch(0.15 0.01 240)' }}>
                Listening Practice
              </h2>
              <p className="text-sm mb-8 text-center max-w-sm" style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.5 0.01 240)' }}>
                Listen to the audio and type what you hear. Train your ear for natural speech.
              </p>
              <Button
                className="h-12 px-8 rounded-2xl text-sm font-semibold btn-premium shimmer-sweep overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${activeMode.color}, oklch(0.5 0.15 165))`, color: 'white', border: 'none' }}
              >
                <Volume2 className="size-4 mr-2" /> Play Audio
              </Button>
            </div>
          )}

          {/* Conversation mode */}
          {mode === 'conversation' && (
            <div className="animate-fade-in-scale flex flex-col items-center justify-center py-16">
              <div
                className="size-32 rounded-full flex items-center justify-center mb-8 transition-all duration-300 hover:scale-105"
                style={{
                  background: `${activeMode.color}15`,
                  border: `2px solid ${activeMode.color}40`,
                  boxShadow: `0 0 60px ${activeMode.color}30`,
                }}
              >
                <MessageSquare className="size-12" style={{ color: activeMode.color }} />
              </div>
              <h2 className="text-2xl font-bold mb-2" style={{ color: isDark ? 'oklch(0.9 0.005 240)' : 'oklch(0.15 0.01 240)' }}>
                Conversation Role-Play
              </h2>
              <p className="text-sm mb-8 text-center max-w-sm" style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.5 0.01 240)' }}>
                Practice real-world scenarios with AI. Order food, ask directions, make friends.
              </p>
              <Button
                className="h-12 px-8 rounded-2xl text-sm font-semibold btn-premium shimmer-sweep overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${activeMode.color}, oklch(0.5 0.15 290))`, color: 'white', border: 'none' }}
              >
                <MessageSquare className="size-4 mr-2" /> Start Conversation
              </Button>
            </div>
          )}
        </div>
      </div>
    )
  }

  /* ── Mode selection ── */
  return (
    <div
      className="min-h-screen pt-20 pb-12 px-4 sm:px-6 aurora-bg"
      style={{ background: isDark ? 'oklch(0.08 0.01 250)' : 'oklch(0.975 0.005 240)' }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-in-up" style={{ animationDelay: '0.05s' }}>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-3"
            style={{ color: isDark ? 'oklch(0.95 0.005 240)' : 'oklch(0.12 0.01 240)' }}>
            Practice Mode
          </h1>
          <p className="text-base sm:text-lg max-w-xl mx-auto"
            style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.5 0.01 240)' }}>
            Choose how you want to practice. Build skills with targeted exercises.
          </p>
        </div>

        {/* Mode cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {MODES.map((m, i) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className="text-left p-6 rounded-3xl glass glass-reflect glass-glow card-lift group animate-slide-in-up"
              style={{
                animationDelay: `${0.1 + i * 0.08}s`,
                border: `1px solid ${isDark ? 'oklch(1 0 0 / 0.08)' : 'oklch(0 0 0 / 0.06)'}`,
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="size-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `${m.color}15`,
                    border: `1px solid ${m.color}30`,
                  }}
                >
                  <m.icon className="size-5" style={{ color: m.color }} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold mb-1"
                    style={{ color: isDark ? 'oklch(0.9 0.005 240)' : 'oklch(0.15 0.01 240)' }}>
                    {m.label}
                  </h3>
                  <p className="text-sm"
                    style={{ color: isDark ? 'oklch(0.55 0.01 240)' : 'oklch(0.5 0.01 240)' }}>
                    {m.description}
                  </p>
                </div>
                <ChevronRight
                  className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                  style={{ color: isDark ? 'oklch(0.4 0.01 240)' : 'oklch(0.5 0.01 240)' }}
                />
              </div>
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 animate-slide-in-up" style={{ animationDelay: '0.4s' }}>
          {[
            { label: 'Day Streak', value: '47', icon: Star, color: 'oklch(0.78 0.15 75)' },
            { label: 'Cards Mastered', value: '218', icon: Brain, color: 'oklch(0.6 0.2 255)' },
            { label: 'XP This Week', value: '1,240', icon: Star, color: 'oklch(0.6 0.18 165)' },
          ].map(stat => (
            <div key={stat.label} className="flex items-center gap-2.5">
              <stat.icon className="size-4" style={{ color: stat.color }} />
              <span className="text-sm font-bold" style={{ color: isDark ? 'oklch(0.9 0.005 240)' : 'oklch(0.15 0.01 240)' }}>
                {stat.value}
              </span>
              <span className="text-xs" style={{ color: isDark ? 'oklch(0.5 0.01 240)' : 'oklch(0.55 0.01 240)' }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
