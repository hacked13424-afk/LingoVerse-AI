import { useState } from "react"
import { BookOpen, Volume2, CheckCircle2, Lock, Star, Trophy, Headphones, Mic, Brain, Target, Flame, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useTheme } from "@/components/theme-provider"

const UNITS = [
  {
    id: 1,
    title: 'Foundations',
    description: 'Greetings, alphabet, and basic phrases',
    emoji: '🌱',
    color: 'oklch(0.6 0.18 165)',
    lessons: [
      { id: 1, title: 'Hiragana Basics', type: 'Vocabulary', duration: '8 min', xp: 50, completed: true, stars: 3 },
      { id: 2, title: 'Basic Greetings', type: 'Speaking', duration: '10 min', xp: 60, completed: true, stars: 2 },
      { id: 3, title: 'Numbers 1-10', type: 'Vocabulary', duration: '7 min', xp: 40, completed: true, stars: 3 },
      { id: 4, title: 'Introducing Yourself', type: 'Grammar', duration: '12 min', xp: 75, completed: false, stars: 0 },
      { id: 5, title: 'Colors & Adjectives', type: 'Vocabulary', duration: '9 min', xp: 55, completed: false, stars: 0, locked: true },
    ],
    progress: 60,
  },
  {
    id: 2,
    title: 'Daily Life',
    description: 'Food, shopping, and everyday vocabulary',
    emoji: '🏙️',
    color: 'oklch(0.55 0.22 255)',
    lessons: [
      { id: 6, title: 'At the Restaurant', type: 'Conversation', duration: '15 min', xp: 90, completed: false, stars: 0 },
      { id: 7, title: 'Shopping Phrases', type: 'Vocabulary', duration: '11 min', xp: 70, completed: false, stars: 0, locked: true },
      { id: 8, title: 'Directions & Maps', type: 'Listening', duration: '13 min', xp: 80, completed: false, stars: 0, locked: true },
    ],
    progress: 0,
    locked: true,
  },
  {
    id: 3,
    title: 'Advanced Grammar',
    description: 'Complex sentences and particles',
    emoji: '📚',
    color: 'oklch(0.6 0.18 300)',
    lessons: [
      { id: 9, title: 'て-form Verbs', type: 'Grammar', duration: '18 min', xp: 110, completed: false, stars: 0, locked: true },
      { id: 10, title: 'Conditionals', type: 'Grammar', duration: '20 min', xp: 120, completed: false, stars: 0, locked: true },
    ],
    progress: 0,
    locked: true,
  },
]

const LESSON_TYPES: Record<string, { icon: typeof BookOpen, color: string }> = {
  'Vocabulary': { icon: BookOpen, color: 'oklch(0.55 0.22 255)' },
  'Speaking': { icon: Mic, color: 'oklch(0.6 0.18 165)' },
  'Grammar': { icon: Brain, color: 'oklch(0.6 0.18 300)' },
  'Listening': { icon: Headphones, color: 'oklch(0.65 0.2 30)' },
  'Conversation': { icon: Target, color: 'oklch(0.78 0.15 75)' },
}

interface LessonViewProps {
  onBack: () => void
  isDark: boolean
}

function LessonView({ onBack, isDark }: LessonViewProps) {
  const [stage, setStage] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)

  type Stage =
    | { type: 'intro'; content: { title: string; meaning: string; romaji: string; notes: string; examples: string[] }; question?: never; answers?: never; correct?: never }
    | { type: 'quiz'; question: string; answers: string[]; correct: number; content?: never }

  const STAGES: Stage[] = [
    {
      type: 'intro',
      content: {
        title: 'こんにちは (Konnichiwa)',
        meaning: 'Hello / Good afternoon',
        romaji: 'Ko-n-ni-chi-wa',
        notes: 'Used from late morning until evening. The most common Japanese greeting.',
        examples: ['こんにちは！元気ですか？', 'こんにちは、田中さん。'],
      },
    },
    {
      type: 'quiz',
      question: 'What does "こんにちは" mean?',
      answers: ['Good morning', 'Hello / Good afternoon', 'Good evening', 'Goodbye'],
      correct: 1,
    },
    {
      type: 'quiz',
      question: 'When do you use "こんにちは"?',
      answers: ['Early morning only', 'Any time of day', 'Late morning to evening', 'Only at night'],
      correct: 2,
    },
  ]

  const stage_data = STAGES[stage]

  const handleAnswer = (idx: number) => {
    setSelectedAnswer(idx)
    setShowResult(true)
  }

  const nextStage = () => {
    if (stage < STAGES.length - 1) {
      setStage(s => s + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      onBack()
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 flex items-center justify-center aurora-bg">
      <div className="max-w-2xl w-full space-y-6">
        {/* Progress bar */}
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="text-sm transition-opacity hover:opacity-100" style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.5 0.01 240)', opacity: 0.8 }}>
            ← Back
          </button>
          <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: isDark ? 'oklch(1 0 0 / 0.06)' : 'oklch(0 0 0 / 0.05)' }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${((stage + 1) / STAGES.length) * 100}%`,
                background: 'linear-gradient(90deg, oklch(0.5 0.22 255), oklch(0.6 0.2 290))',
                boxShadow: '0 2px 8px oklch(0.5 0.22 255 / 0.3)',
              }}
            />
          </div>
          <span className="text-xs font-medium" style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.5 0.01 240)' }}>
            {stage + 1}/{STAGES.length}
          </span>
        </div>

        {/* Content card */}
        <div className="glass glass-reflect glass-glow rounded-3xl p-8 animate-fade-in-scale">
          {stage_data.type === 'intro' && stage_data.content && (
            <div className="space-y-6 text-center">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: isDark ? 'oklch(0.55 0.01 240)' : 'oklch(0.5 0.01 240)' }}>
                  New Word
                </p>
                <h2 className="text-6xl font-bold mb-3" style={{ color: isDark ? 'oklch(0.95 0 0)' : 'oklch(0.1 0.01 240)' }}>
                  {stage_data.content.title}
                </h2>
                <p className="text-2xl font-medium mb-1 text-gradient-blue">
                  {stage_data.content.meaning}
                </p>
                <p className="text-sm" style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.5 0.01 240)' }}>
                  {stage_data.content.romaji}
                </p>
              </div>

              <button
                className="size-14 rounded-full flex items-center justify-center mx-auto transition-all hover:scale-110 active:scale-95 btn-premium shimmer-sweep"
                style={{
                  background: 'linear-gradient(135deg, oklch(0.5 0.22 255), oklch(0.55 0.2 290))',
                  boxShadow: '0 8px 24px oklch(0.5 0.22 255 / 0.3), inset 0 1px 0 oklch(1 0 0 / 0.2)',
                }}
              >
                <Volume2 className="size-6 text-white" />
              </button>

              <div className="glass rounded-2xl p-4 text-left">
                <p className="text-xs font-medium mb-2" style={{ color: isDark ? 'oklch(0.55 0.01 240)' : 'oklch(0.5 0.01 240)' }}>
                  Notes
                </p>
                <p className="text-sm" style={{ color: isDark ? 'oklch(0.8 0.005 240)' : 'oklch(0.25 0.01 240)' }}>
                  {stage_data.content.notes}
                </p>
              </div>

              <div className="text-left">
                <p className="text-xs font-medium mb-2" style={{ color: isDark ? 'oklch(0.55 0.01 240)' : 'oklch(0.5 0.01 240)' }}>
                  Examples
                </p>
                {stage_data.content.examples.map((ex, i) => (
                  <p key={i} className="text-sm py-1 border-b last:border-0"
                    style={{
                      color: isDark ? 'oklch(0.8 0.005 240)' : 'oklch(0.25 0.01 240)',
                      borderColor: isDark ? 'oklch(1 0 0 / 0.06)' : 'oklch(0 0 0 / 0.04)',
                    }}>
                    {ex}
                  </p>
                ))}
              </div>
            </div>
          )}

          {stage_data.type === 'quiz' && stage_data.answers && (
            <div className="space-y-6">
              <div className="text-center">
                <p className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: 'oklch(0.55 0.18 255)' }}>
                  Quick Quiz
                </p>
                <h2 className="text-xl font-bold" style={{ color: isDark ? 'oklch(0.95 0 0)' : 'oklch(0.1 0.01 240)' }}>
                  {stage_data.question}
                </h2>
              </div>

              <div className="space-y-3">
                {stage_data.answers.map((answer, idx) => {
                  let bg = isDark ? 'oklch(1 0 0 / 0.04)' : 'oklch(0 0 0 / 0.02)'
                  let border = isDark ? 'oklch(1 0 0 / 0.08)' : 'oklch(0 0 0 / 0.06)'
                  let color = isDark ? 'oklch(0.85 0.005 240)' : 'oklch(0.2 0.01 240)'

                  if (showResult) {
                    if (idx === stage_data.correct) {
                      bg = 'oklch(0.6 0.18 165 / 0.12)'
                      border = 'oklch(0.6 0.18 165 / 0.4)'
                      color = 'oklch(0.5 0.16 165)'
                    } else if (idx === selectedAnswer && idx !== stage_data.correct) {
                      bg = 'oklch(0.65 0.2 30 / 0.12)'
                      border = 'oklch(0.65 0.2 30 / 0.4)'
                      color = 'oklch(0.55 0.18 30)'
                    }
                  } else if (selectedAnswer === idx) {
                    bg = 'oklch(0.5 0.22 255 / 0.1)'
                    border = 'oklch(0.5 0.22 255 / 0.4)'
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => !showResult && handleAnswer(idx)}
                      className="w-full p-4 rounded-2xl text-left text-sm font-medium transition-all duration-200 hover:scale-[1.01] glass-reflect"
                      style={{ background: bg, border: `1px solid ${border}`, color }}
                    >
                      <span className="mr-3 font-bold">{['A', 'B', 'C', 'D'][idx]}.</span>
                      {answer}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Next button */}
          <Button
            onClick={nextStage}
            disabled={stage_data.type === 'quiz' && !showResult}
            className="w-full h-12 rounded-2xl mt-6 text-sm font-semibold btn-premium shimmer-sweep"
            style={{
              background: 'linear-gradient(135deg, oklch(0.5 0.22 255), oklch(0.55 0.2 290))',
              border: 'none',
              color: 'white',
              boxShadow: '0 8px 24px oklch(0.5 0.22 255 / 0.25)',
              opacity: (stage_data.type === 'quiz' && !showResult) ? 0.5 : 1,
            }}
          >
            {stage === STAGES.length - 1 ? '🎉 Complete Lesson' : 'Continue →'}
          </Button>
        </div>
      </div>
    </div>
  )
}

export function Lessons() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [activeLesson, setActiveLesson] = useState<number | null>(null)

  if (activeLesson !== null) {
    return <LessonView onBack={() => setActiveLesson(null)} isDark={isDark} />
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 aurora-bg">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">🇯🇵</span>
            <div>
              <h1
                className="text-3xl font-extrabold tracking-tight"
                style={{ color: isDark ? 'oklch(0.95 0.005 240)' : 'oklch(0.1 0.01 240)' }}
              >
                Japanese Course
              </h1>
              <p className="text-sm" style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.5 0.01 240)' }}>
                JLPT N5 → N4 Pathway • 48 lessons
              </p>
            </div>
          </div>

          {/* Overall progress */}
          <div className="glass glass-reflect glass-glow mt-4 p-4 rounded-2xl flex items-center gap-4">
            <div
              className="size-12 rounded-2xl flex items-center justify-center shrink-0"
              style={{ background: 'linear-gradient(135deg, oklch(0.5 0.22 255 / 0.15), oklch(0.55 0.2 290 / 0.15))' }}
            >
              <Trophy className="size-5" style={{ color: 'oklch(0.78 0.15 75)' }} />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium" style={{ color: isDark ? 'oklch(0.85 0.005 240)' : 'oklch(0.2 0.01 240)' }}>
                  Overall Progress
                </span>
                <span className="text-sm font-bold" style={{ color: 'oklch(0.55 0.18 255)' }}>3/48 lessons</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: isDark ? 'oklch(1 0 0 / 0.06)' : 'oklch(0 0 0 / 0.05)' }}>
                <div
                  className="h-full rounded-full"
                  style={{
                    width: '6%',
                    background: 'linear-gradient(90deg, oklch(0.5 0.22 255), oklch(0.6 0.2 290))',
                    boxShadow: '0 2px 8px oklch(0.5 0.22 255 / 0.3)',
                  }}
                />
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <Flame className="size-4" style={{ color: 'oklch(0.65 0.2 30)' }} />
              <span className="text-sm font-bold" style={{ color: 'oklch(0.65 0.2 30)' }}>47</span>
            </div>
          </div>
        </div>

        {/* Units */}
        <div className="space-y-6">
          {UNITS.map((unit) => (
            <div key={unit.id}>
              {/* Unit header */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="size-10 rounded-2xl flex items-center justify-center text-xl glass-reflect"
                  style={{
                    background: `${unit.color.replace(')', ' / 0.12)')}`,
                    border: `1px solid ${unit.color.replace(')', ' / 0.2)')}`,
                    opacity: unit.locked ? 0.5 : 1,
                  }}
                >
                  {unit.emoji}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h2
                      className="font-bold text-base"
                      style={{
                        color: isDark ? 'oklch(0.9 0.005 240)' : 'oklch(0.12 0.01 240)',
                        opacity: unit.locked ? 0.5 : 1,
                      }}
                    >
                      Unit {unit.id}: {unit.title}
                    </h2>
                    {unit.locked && <Lock className="size-3.5" style={{ color: isDark ? 'oklch(0.5 0.01 240)' : 'oklch(0.55 0.01 240)' }} />}
                  </div>
                  <p className="text-xs" style={{ color: isDark ? 'oklch(0.55 0.01 240)' : 'oklch(0.5 0.01 240)', opacity: unit.locked ? 0.5 : 1 }}>
                    {unit.description}
                  </p>
                </div>
                {!unit.locked && (
                  <span className="text-xs font-bold" style={{ color: unit.color }}>
                    {unit.progress}%
                  </span>
                )}
              </div>

              {/* Lessons */}
              <div className="space-y-3">
                {unit.lessons.map((lesson) => {
                  const typeData = LESSON_TYPES[lesson.type]
                  const Icon = typeData?.icon ?? BookOpen

                  return (
                    <div
                      key={lesson.id}
                      className="relative group glass glass-reflect glass-glow rounded-2xl p-4 flex items-center gap-4 card-lift"
                      style={{
                        opacity: lesson.locked ? 0.5 : 1,
                        cursor: lesson.locked ? 'not-allowed' : 'pointer',
                      }}
                      onClick={() => !lesson.locked && setActiveLesson(lesson.id)}
                    >
                      {/* Status icon */}
                      <div
                        className="size-10 rounded-2xl flex items-center justify-center shrink-0"
                        style={{
                          background: lesson.completed
                            ? 'oklch(0.6 0.18 165 / 0.12)'
                            : lesson.locked
                              ? (isDark ? 'oklch(1 0 0 / 0.04)' : 'oklch(0 0 0 / 0.03)')
                              : `${typeData?.color.replace(')', ' / 0.1)')}`,
                        }}
                      >
                        {lesson.locked ? (
                          <Lock className="size-4" style={{ color: isDark ? 'oklch(0.5 0.01 240)' : 'oklch(0.55 0.01 240)' }} />
                        ) : lesson.completed ? (
                          <CheckCircle2 className="size-5" style={{ color: 'oklch(0.6 0.18 165)' }} />
                        ) : (
                          <Icon className="size-4" style={{ color: typeData?.color }} />
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span
                            className="font-semibold text-sm"
                            style={{ color: isDark ? 'oklch(0.88 0.005 240)' : 'oklch(0.15 0.01 240)' }}
                          >
                            {lesson.title}
                          </span>
                          {lesson.completed && lesson.stars > 0 && (
                            <div className="flex gap-0.5">
                              {Array.from({ length: lesson.stars }).map((_, i) => (
                                <Star key={i} className="size-3 fill-current" style={{ color: 'oklch(0.78 0.15 75)' }} />
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            className="text-[10px] h-4 rounded-full"
                            style={{
                              background: typeData?.color.replace(')', ' / 0.1)') ?? '',
                              border: `1px solid ${typeData?.color.replace(')', ' / 0.2)') ?? ''}`,
                              color: typeData?.color,
                            }}
                          >
                            {lesson.type}
                          </Badge>
                          <span className="text-xs" style={{ color: isDark ? 'oklch(0.5 0.01 240)' : 'oklch(0.55 0.01 240)' }}>
                            {lesson.duration}
                          </span>
                          <span className="text-xs font-medium" style={{ color: 'oklch(0.78 0.15 75)' }}>
                            +{lesson.xp} XP
                          </span>
                        </div>
                      </div>

                      {/* Arrow */}
                      {!lesson.locked && (
                        <ChevronRight
                          className="size-4 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.5 0.01 240)' }}
                        />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
