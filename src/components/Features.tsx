import { useState } from "react"
import { Brain, Mic, MessageSquare, BookOpen, Target, Trophy, Zap, Globe, Headphones, CheckCircle2 } from "lucide-react"
import { useTheme } from "@/components/theme-provider"

const FEATURES = [
  {
    icon: Brain,
    title: "Adaptive AI Learning",
    description: "Our AI analyzes your learning patterns and adapts lessons to your strengths and weaknesses in real-time.",
    color: 'oklch(0.55 0.22 255)',
    gradient: 'linear-gradient(135deg, oklch(0.5 0.22 255 / 0.15), oklch(0.55 0.2 290 / 0.15))',
  },
  {
    icon: MessageSquare,
    title: "Natural AI Conversations",
    description: "Practice realistic dialogues with an AI tutor that responds like a native speaker, correcting you gently.",
    color: 'oklch(0.6 0.18 165)',
    gradient: 'linear-gradient(135deg, oklch(0.55 0.18 165 / 0.15), oklch(0.6 0.15 180 / 0.15))',
  },
  {
    icon: Mic,
    title: "Real-time Pronunciation",
    description: "Get instant feedback on your pronunciation with AI that understands subtle phonetic nuances.",
    color: 'oklch(0.65 0.2 30)',
    gradient: 'linear-gradient(135deg, oklch(0.6 0.2 30 / 0.15), oklch(0.65 0.18 50 / 0.15))',
  },
  {
    icon: BookOpen,
    title: "Structured Lessons",
    description: "Follow scientifically designed curriculum that builds vocabulary, grammar, and fluency systematically.",
    color: 'oklch(0.6 0.18 300)',
    gradient: 'linear-gradient(135deg, oklch(0.55 0.18 300 / 0.15), oklch(0.6 0.15 280 / 0.15))',
  },
  {
    icon: Target,
    title: "Spaced Repetition",
    description: "Our SRS algorithm ensures you review words at the perfect moment, maximizing long-term retention.",
    color: 'oklch(0.78 0.15 75)',
    gradient: 'linear-gradient(135deg, oklch(0.73 0.15 75 / 0.15), oklch(0.78 0.12 60 / 0.15))',
  },
  {
    icon: Headphones,
    title: "Immersive Listening",
    description: "Train your ear with native audio content, podcasts, and shadowing exercises at multiple speeds.",
    color: 'oklch(0.65 0.2 200)',
    gradient: 'linear-gradient(135deg, oklch(0.6 0.2 200 / 0.15), oklch(0.65 0.18 220 / 0.15))',
  },
]

const LANGUAGES = [
  { flag: '🇬🇧', name: 'English', learners: '450K', level: 'All levels' },
  { flag: '🇯🇵', name: 'Japanese', learners: '210K', level: 'All levels' },
  { flag: '🇪🇸', name: 'Spanish', learners: '380K', level: 'All levels' },
  { flag: '🇫🇷', name: 'French', learners: '290K', level: 'All levels' },
  { flag: '🇩🇪', name: 'German', learners: '180K', level: 'All levels' },
  { flag: '🇨🇳', name: 'Chinese', learners: '320K', level: 'All levels' },
  { flag: '🇦🇪', name: 'Arabic', learners: '150K', level: 'All levels' },
  { flag: '🇰🇷', name: 'Korean', learners: '260K', level: 'All levels' },
  { flag: '🇮🇹', name: 'Italian', learners: '140K', level: 'All levels' },
  { flag: '🇵🇹', name: 'Portuguese', learners: '190K', level: 'All levels' },
  { flag: '🇮🇳', name: 'Hindi', learners: '200K', level: 'All levels' },
  { flag: '🇹🇷', name: 'Turkish', learners: '120K', level: 'All levels' },
]

export function Features() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null)
  const [hoveredLang, setHoveredLang] = useState<number | null>(null)

  return (
    <div className="aurora-bg">
      {/* Features section */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16 space-y-4">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium glass glass-reflect"
              style={{ color: 'oklch(0.55 0.18 255)' }}
            >
              <Zap className="size-3" />
              AI-Powered Features
            </div>
            <h2
              className="text-4xl sm:text-5xl font-extrabold tracking-tight"
              style={{ color: isDark ? 'oklch(0.95 0.005 240)' : 'oklch(0.1 0.01 240)' }}
            >
              Everything you need to
              <br />
              <span className="text-gradient-blue">become fluent</span>
            </h2>
            <p
              className="text-lg max-w-2xl mx-auto"
              style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.45 0.01 240)' }}
            >
              LingoVerse AI combines cutting-edge language technology with proven learning methods to make fluency achievable for everyone.
            </p>
          </div>

          {/* Features grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature, i) => (
              <div
                key={i}
                className="relative group glass glass-reflect glass-glow rounded-3xl p-6 card-lift cursor-pointer"
                style={{
                  borderColor: hoveredFeature === i
                    ? feature.color.replace(')', ' / 0.3)')
                    : undefined,
                  boxShadow: hoveredFeature === i
                    ? `0 20px 40px ${feature.color.replace(')', ' / 0.1)')}, 0 8px 20px oklch(0 0 0 / 0.1), inset 0 1px 0 oklch(1 0 0 / 0.15)`
                    : undefined,
                }}
                onMouseEnter={() => setHoveredFeature(i)}
                onMouseLeave={() => setHoveredFeature(null)}
              >
                <div
                  className="size-12 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: feature.gradient,
                    boxShadow: `0 4px 12px ${feature.color.replace(')', ' / 0.2)')}`,
                  }}
                >
                  <feature.icon className="size-5" style={{ color: feature.color }} />
                </div>

                <h3
                  className="text-base font-bold mb-2"
                  style={{ color: isDark ? 'oklch(0.92 0.005 240)' : 'oklch(0.12 0.01 240)' }}
                >
                  {feature.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.48 0.01 240)' }}
                >
                  {feature.description}
                </p>

                {/* Bottom accent */}
                <div
                  className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${feature.color}, transparent)`,
                    opacity: hoveredFeature === i ? 0.6 : 0,
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Languages section */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16 space-y-4">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium glass glass-reflect"
              style={{ color: 'oklch(0.55 0.16 165)' }}
            >
              <Globe className="size-3" />
              50+ Languages Available
            </div>
            <h2
              className="text-4xl sm:text-5xl font-extrabold tracking-tight"
              style={{ color: isDark ? 'oklch(0.95 0.005 240)' : 'oklch(0.1 0.01 240)' }}
            >
              Learn any language,
              <br />
              <span className="text-gradient-aurora">anytime, anywhere</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {LANGUAGES.map((lang, i) => (
              <div
                key={i}
                className="glass glass-reflect glass-glow rounded-2xl p-4 card-lift cursor-pointer"
                style={{
                  borderColor: hoveredLang === i ? 'oklch(0.55 0.18 255 / 0.25)' : undefined,
                  boxShadow: hoveredLang === i
                    ? '0 12px 32px oklch(0 0 0 / 0.1), inset 0 1px 0 oklch(1 0 0 / 0.15)'
                    : undefined,
                }}
                onMouseEnter={() => setHoveredLang(i)}
                onMouseLeave={() => setHoveredLang(null)}
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl transition-transform duration-300"
                    style={{ transform: hoveredLang === i ? 'scale(1.2)' : 'scale(1)' }}>
                    {lang.flag}
                  </span>
                  <div>
                    <div className="text-sm font-semibold" style={{ color: isDark ? 'oklch(0.9 0.005 240)' : 'oklch(0.15 0.01 240)' }}>
                      {lang.name}
                    </div>
                    <div className="text-xs" style={{ color: isDark ? 'oklch(0.55 0.01 240)' : 'oklch(0.5 0.01 240)' }}>
                      {lang.learners} learners
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 mt-3">
                  <CheckCircle2 className="size-3" style={{ color: 'oklch(0.6 0.18 165)' }} />
                  <span className="text-xs" style={{ color: isDark ? 'oklch(0.55 0.01 240)' : 'oklch(0.5 0.01 240)' }}>
                    {lang.level}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* How it works */}
          <div className="mt-24">
            <div className="text-center mb-12">
              <h2
                className="text-3xl sm:text-4xl font-extrabold tracking-tight"
                style={{ color: isDark ? 'oklch(0.95 0.005 240)' : 'oklch(0.1 0.01 240)' }}
              >
                How LingoVerse <span className="text-gradient-blue">works</span>
              </h2>
            </div>
            <div className="grid sm:grid-cols-3 gap-8 relative">
              <div
                className="absolute top-10 left-1/6 right-1/6 h-px hidden sm:block"
                style={{
                  background: `linear-gradient(90deg, transparent, ${isDark ? 'oklch(0.5 0.22 255 / 0.3)' : 'oklch(0.55 0.18 255 / 0.25)'}, transparent)`,
                }}
              />
              {[
                { num: '01', title: 'Choose your language', desc: 'Pick from 50+ languages and set your learning goals and current level.', icon: Globe, color: 'oklch(0.55 0.22 255)' },
                { num: '02', title: 'AI creates your path', desc: 'Our AI builds a personalized curriculum just for you based on your goals.', icon: Brain, color: 'oklch(0.6 0.18 165)' },
                { num: '03', title: 'Learn & achieve fluency', desc: 'Practice daily with AI conversations, lessons, and speaking exercises.', icon: Trophy, color: 'oklch(0.78 0.15 75)' },
              ].map((step, i) => (
                <div key={i} className="relative flex flex-col items-center text-center space-y-4">
                  <div
                    className="size-20 rounded-3xl flex items-center justify-center relative glass glass-reflect"
                    style={{
                      borderColor: `${step.color.replace(')', ' / 0.2)')}`,
                      boxShadow: `0 8px 24px ${step.color.replace(')', ' / 0.15)')}, inset 0 1px 0 oklch(1 0 0 / 0.1)`,
                    }}
                  >
                    <step.icon className="size-8" style={{ color: step.color }} />
                    <span
                      className="absolute -top-2 -right-2 size-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ background: step.color, boxShadow: `0 2px 8px ${step.color.replace(')', ' / 0.4)')}` }}
                    >
                      {step.num.slice(-1)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-base mb-2" style={{ color: isDark ? 'oklch(0.9 0.005 240)' : 'oklch(0.15 0.01 240)' }}>
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.48 0.01 240)' }}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
