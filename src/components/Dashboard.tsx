import { useState } from "react"
import { Trophy, Flame, BookOpen, Target, TrendingUp, CheckCircle2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useTheme } from "@/components/theme-provider"

const WEEKLY_DATA = [
  { day: 'Mon', minutes: 25 },
  { day: 'Tue', minutes: 45 },
  { day: 'Wed', minutes: 30 },
  { day: 'Thu', minutes: 60 },
  { day: 'Fri', minutes: 40 },
  { day: 'Sat', minutes: 55 },
  { day: 'Sun', minutes: 35 },
]

const ACHIEVEMENTS = [
  { icon: '🔥', title: '7-Day Streak', desc: 'Week warrior', earned: true, color: 'oklch(0.65 0.2 30)' },
  { icon: '📚', title: '100 Words', desc: 'Vocabulary builder', earned: true, color: 'oklch(0.55 0.22 255)' },
  { icon: '🎯', title: 'Perfect Score', desc: '100% on a quiz', earned: true, color: 'oklch(0.6 0.18 165)' },
  { icon: '🌍', title: 'Polyglot', desc: 'Learn 3 languages', earned: false, color: 'oklch(0.6 0.18 300)' },
  { icon: '⚡', title: 'Speed Learner', desc: 'Complete 5 lessons/day', earned: false, color: 'oklch(0.78 0.15 75)' },
  { icon: '🏆', title: 'Champion', desc: 'Top 1% of learners', earned: false, color: 'oklch(0.78 0.15 75)' },
]

const RECENT_LESSONS = [
  { title: 'Greetings & Introductions', lang: '🇯🇵', progress: 100, type: 'Vocabulary' },
  { title: 'Basic Sentence Structure', lang: '🇯🇵', progress: 75, type: 'Grammar' },
  { title: 'Numbers & Time', lang: '🇯🇵', progress: 40, type: 'Vocabulary' },
  { title: 'Restaurant Conversations', lang: '🇯🇵', progress: 0, type: 'Speaking' },
]

export function Dashboard() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [_activeTab, _setActiveTab] = useState('overview')

  const maxMinutes = Math.max(...WEEKLY_DATA.map(d => d.minutes))

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 aurora-bg">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Welcome header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1
              className="text-3xl font-extrabold tracking-tight"
              style={{ color: isDark ? 'oklch(0.95 0.005 240)' : 'oklch(0.1 0.01 240)' }}
            >
              Good morning, Alex 👋
            </h1>
            <p className="mt-1 text-sm" style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.5 0.01 240)' }}>
              You're on a <strong style={{ color: 'oklch(0.65 0.2 30)' }}>47-day streak</strong>! Keep it going.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="glass glass-reflect glass-glow flex items-center gap-2 px-4 py-2 rounded-2xl">
              <span className="text-xl">🇯🇵</span>
              <div>
                <div className="text-xs font-medium" style={{ color: isDark ? 'oklch(0.7 0.01 240)' : 'oklch(0.4 0.01 240)' }}>
                  Current
                </div>
                <div className="text-sm font-bold" style={{ color: isDark ? 'oklch(0.9 0 0)' : 'oklch(0.15 0.01 240)' }}>
                  Japanese
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Flame, value: '47', label: 'Day Streak', sub: '+3 this week', color: 'oklch(0.65 0.2 30)', bg: 'oklch(0.65 0.2 30 / 0.12)' },
            { icon: BookOpen, value: '128', label: 'Lessons Done', sub: '12 this week', color: 'oklch(0.55 0.22 255)', bg: 'oklch(0.55 0.22 255 / 0.1)' },
            { icon: Target, value: '847', label: 'Words Learned', sub: '23 today', color: 'oklch(0.6 0.18 165)', bg: 'oklch(0.6 0.18 165 / 0.1)' },
            { icon: Trophy, value: 'N4', label: 'JLPT Level', sub: 'Progress: 68%', color: 'oklch(0.78 0.15 75)', bg: 'oklch(0.78 0.15 75 / 0.12)' },
          ].map((stat, i) => (
            <div key={i} className="glass glass-reflect glass-glow rounded-3xl p-5 card-lift">
              <div className="flex items-start justify-between mb-3">
                <div
                  className="size-10 rounded-2xl flex items-center justify-center"
                  style={{ background: stat.bg }}
                >
                  <stat.icon className="size-4" style={{ color: stat.color }} />
                </div>
                <TrendingUp className="size-3.5" style={{ color: 'oklch(0.6 0.18 165)', opacity: 0.7 }} />
              </div>
              <div className="text-2xl font-extrabold" style={{ color: isDark ? 'oklch(0.95 0 0)' : 'oklch(0.1 0.01 240)' }}>
                {stat.value}
              </div>
              <div className="text-xs font-medium mt-0.5" style={{ color: isDark ? 'oklch(0.65 0.01 240)' : 'oklch(0.45 0.01 240)' }}>
                {stat.label}
              </div>
              <div className="text-xs mt-1" style={{ color: stat.color }}>
                {stat.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Weekly activity chart */}
          <div className="lg:col-span-2 glass glass-reflect glass-glow rounded-3xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-bold text-base" style={{ color: isDark ? 'oklch(0.9 0.005 240)' : 'oklch(0.12 0.01 240)' }}>
                  Weekly Activity
                </h3>
                <p className="text-xs mt-0.5" style={{ color: isDark ? 'oklch(0.55 0.01 240)' : 'oklch(0.5 0.01 240)' }}>
                  290 minutes this week
                </p>
              </div>
              <Badge
                style={{
                  background: 'oklch(0.6 0.18 165 / 0.12)',
                  border: '1px solid oklch(0.6 0.18 165 / 0.2)',
                  color: 'oklch(0.55 0.16 165)',
                  fontSize: '10px',
                }}
              >
                +24% vs last week
              </Badge>
            </div>

            {/* Bar chart */}
            <div className="flex items-end gap-3 h-32">
              {WEEKLY_DATA.map((d, i) => {
                const height = (d.minutes / maxMinutes) * 100
                const isToday = i === 6
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div className="relative w-full flex justify-center group">
                      <div
                        className="w-full max-w-[40px] rounded-t-xl transition-all duration-500 relative"
                        style={{
                          height: `${height * 1.2}px`,
                          background: isToday
                            ? 'linear-gradient(to top, oklch(0.5 0.22 255), oklch(0.6 0.2 290))'
                            : (isDark ? 'oklch(1 0 0 / 0.08)' : 'oklch(0 0 0 / 0.06)'),
                          boxShadow: isToday ? '0 4px 16px oklch(0.5 0.22 255 / 0.3)' : 'none',
                          minHeight: '4px',
                        }}
                      >
                        <div
                          className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-lg text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
                          style={{
                            background: isDark ? 'oklch(0.2 0.02 250)' : 'oklch(0.15 0.02 250)',
                            color: 'white',
                          }}
                        >
                          {d.minutes}m
                        </div>
                      </div>
                    </div>
                    <span className="text-xs" style={{ color: isDark ? 'oklch(0.55 0.01 240)' : 'oklch(0.5 0.01 240)' }}>
                      {d.day}
                    </span>
                  </div>
                )
              })}
            </div>

            {/* Skills breakdown */}
            <div className="mt-6 space-y-3">
              {[
                { label: 'Speaking', value: 78, color: 'oklch(0.6 0.18 165)' },
                { label: 'Grammar', value: 85, color: 'oklch(0.55 0.22 255)' },
                { label: 'Vocabulary', value: 92, color: 'oklch(0.78 0.15 75)' },
                { label: 'Listening', value: 71, color: 'oklch(0.6 0.2 30)' },
              ].map((skill, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-xs w-20 font-medium" style={{ color: isDark ? 'oklch(0.7 0.01 240)' : 'oklch(0.4 0.01 240)' }}>
                    {skill.label}
                  </span>
                  <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: isDark ? 'oklch(1 0 0 / 0.06)' : 'oklch(0 0 0 / 0.04)' }}>
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{
                        width: `${skill.value}%`,
                        background: `linear-gradient(90deg, ${skill.color}, ${skill.color.replace(')', ' / 0.7)')})`,
                        boxShadow: `0 0 8px ${skill.color.replace(')', ' / 0.4)')}`,
                      }}
                    />
                  </div>
                  <span className="text-xs font-bold w-8 text-right" style={{ color: skill.color }}>
                    {skill.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {/* Daily goal */}
            <div className="glass glass-reflect glass-glow rounded-3xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-sm" style={{ color: isDark ? 'oklch(0.9 0.005 240)' : 'oklch(0.12 0.01 240)' }}>
                  Daily Goal
                </h3>
                <span className="text-xs font-bold" style={{ color: 'oklch(0.55 0.18 255)' }}>35/45 min</span>
              </div>
              <div className="relative">
                <div className="h-3 rounded-full overflow-hidden" style={{ background: isDark ? 'oklch(1 0 0 / 0.06)' : 'oklch(0 0 0 / 0.04)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: '78%',
                      background: 'linear-gradient(90deg, oklch(0.5 0.22 255), oklch(0.6 0.2 290))',
                      boxShadow: '0 2px 8px oklch(0.5 0.22 255 / 0.4)',
                    }}
                  />
                </div>
              </div>
              <p className="text-xs mt-2" style={{ color: isDark ? 'oklch(0.55 0.01 240)' : 'oklch(0.5 0.01 240)' }}>
                10 more minutes to reach your daily goal! 🎯
              </p>
            </div>

            {/* Achievements */}
            <div className="glass glass-reflect glass-glow rounded-3xl p-5">
              <h3 className="font-bold text-sm mb-4" style={{ color: isDark ? 'oklch(0.9 0.005 240)' : 'oklch(0.12 0.01 240)' }}>
                Achievements
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {ACHIEVEMENTS.map((a, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center gap-1.5 p-2 rounded-2xl card-lift"
                    style={{
                      background: a.earned
                        ? `${a.color.replace(')', ' / 0.1)')}`
                        : (isDark ? 'oklch(1 0 0 / 0.03)' : 'oklch(0 0 0 / 0.02)'),
                      border: `1px solid ${a.earned ? a.color.replace(')', ' / 0.2)') : (isDark ? 'oklch(1 0 0 / 0.05)' : 'oklch(0 0 0 / 0.04)')}`,
                      opacity: a.earned ? 1 : 0.5,
                    }}
                    title={a.desc}
                  >
                    <span className="text-lg">{a.earned ? a.icon : '🔒'}</span>
                    <span className="text-[9px] font-medium text-center leading-tight" style={{ color: isDark ? 'oklch(0.65 0.01 240)' : 'oklch(0.45 0.01 240)' }}>
                      {a.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent lessons */}
        <div className="glass glass-reflect glass-glow rounded-3xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-base" style={{ color: isDark ? 'oklch(0.9 0.005 240)' : 'oklch(0.12 0.01 240)' }}>
              Recent Lessons
            </h3>
            <button className="text-xs font-medium transition-opacity hover:opacity-100" style={{ color: 'oklch(0.55 0.18 255)', opacity: 0.8 }}>
              View all →
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {RECENT_LESSONS.map((lesson, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-4 rounded-2xl card-lift"
                style={{
                  background: isDark ? 'oklch(1 0 0 / 0.04)' : 'oklch(0 0 0 / 0.02)',
                  border: `1px solid ${isDark ? 'oklch(1 0 0 / 0.06)' : 'oklch(0 0 0 / 0.04)'}`,
                }}
              >
                <div
                  className="size-10 rounded-2xl flex items-center justify-center shrink-0"
                  style={{
                    background: lesson.progress === 100
                      ? 'oklch(0.6 0.18 165 / 0.12)'
                      : (isDark ? 'oklch(1 0 0 / 0.06)' : 'oklch(0 0 0 / 0.04)'),
                  }}
                >
                  {lesson.progress === 100
                    ? <CheckCircle2 className="size-5" style={{ color: 'oklch(0.6 0.18 165)' }} />
                    : <BookOpen className="size-4" style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.5 0.01 240)' }} />
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm">{lesson.lang}</span>
                    <span className="text-xs font-medium truncate" style={{ color: isDark ? 'oklch(0.85 0.005 240)' : 'oklch(0.2 0.01 240)' }}>
                      {lesson.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: isDark ? 'oklch(1 0 0 / 0.06)' : 'oklch(0 0 0 / 0.04)' }}>
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${lesson.progress}%`,
                          background: lesson.progress === 100
                            ? 'oklch(0.6 0.18 165)'
                            : 'linear-gradient(90deg, oklch(0.5 0.22 255), oklch(0.6 0.2 290))',
                        }}
                      />
                    </div>
                    <span className="text-xs font-medium" style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.5 0.01 240)' }}>
                      {lesson.progress}%
                    </span>
                  </div>
                  <Badge
                    className="text-[10px] mt-1 h-4"
                    style={{
                      background: isDark ? 'oklch(1 0 0 / 0.06)' : 'oklch(0 0 0 / 0.04)',
                      border: 'none',
                      color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.45 0.01 240)',
                    }}
                  >
                    {lesson.type}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
