import { useState, useRef, useEffect } from "react"
import { Send, Mic, MicOff, Copy, Trash2, Bot, User, Volume2, Sparkles, ChevronDown } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"
import { useTheme } from "@/components/theme-provider"

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  isTyping?: boolean
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    role: 'assistant',
    content: "こんにちは！私はあなたの日本語AIチューターです。(Hello! I'm your Japanese AI tutor.) Today we'll practice natural conversations. What topic would you like to explore? 🎌\n\n**Suggested topics:**\n• Daily greetings and introductions\n• Restaurant and food vocabulary\n• Asking for directions\n• Work and business Japanese",
    timestamp: new Date(Date.now() - 60000),
  },
]

const SUGGESTED_PHRASES = [
  "Can you teach me common greetings?",
  "How do I ask for directions?",
  "What's the difference between は and が?",
  "Can we practice a restaurant conversation?",
]

const LANGUAGES = [
  { flag: '🇯🇵', name: 'Japanese' },
  { flag: '🇪🇸', name: 'Spanish' },
  { flag: '🇫🇷', name: 'French' },
  { flag: '🇩🇪', name: 'German' },
  { flag: '🇨🇳', name: 'Chinese' },
]

const AI_RESPONSES: Record<string, string> = {
  default: "素晴らしい質問です！(Subarashii shitsumon desu! - Great question!) Let me help you with that.\n\nIn Japanese, we use different levels of politeness depending on the situation. The most important thing to remember is:\n\n• **Casual** - Used with friends and family\n• **Polite** - Standard for most situations\n• **Formal** - Business and very respectful contexts\n\nWould you like to practice any specific scenario? 😊",
  greet: "日本語の挨拶を練習しましょう！(Let's practice Japanese greetings!)\n\n**Morning:**\nおはようございます (Ohayou gozaimasu) - Good morning (formal)\nおはよう (Ohayou) - Good morning (casual)\n\n**Afternoon/Evening:**\nこんにちは (Konnichiwa) - Good afternoon/Hello\nこんばんは (Konbanwa) - Good evening\n\n**Farewell:**\nさようなら (Sayounara) - Goodbye (formal)\nじゃあね (Jaa ne) - See you later (casual)\n\nTry saying one of these! I'll check your pronunciation. 🎤",
}

export function AiChat() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [selectedLang, setSelectedLang] = useState(LANGUAGES[0])
  const [showLangPicker, setShowLangPicker] = useState(false)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const container = scrollContainerRef.current
    if (container) {
      container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' })
    }
  }, [messages])

  const sendMessage = (content: string = input) => {
    if (!content.trim() || isTyping) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const lowerContent = content.toLowerCase()
      const response = lowerContent.includes('greet') || lowerContent.includes('hello')
        ? AI_RESPONSES.greet
        : AI_RESPONSES.default

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      }
      setMessages(prev => [...prev, aiMsg])
      setIsTyping(false)
    }, 1500)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const copyMessage = (content: string) => {
    navigator.clipboard.writeText(content)
  }

  const clearChat = () => {
    setMessages(INITIAL_MESSAGES)
  }

  const renderContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      if (line.startsWith('**') && line.endsWith('**')) {
        return <p key={i} className="font-bold mt-2">{line.slice(2, -2)}</p>
      }
      if (line.startsWith('• ')) {
        return <p key={i} className="ml-3">{line}</p>
      }
      if (line === '') return <br key={i} />
      const parts = line.split(/(\*\*[^*]+\*\*)/)
      return (
        <p key={i}>
          {parts.map((part, j) =>
            part.startsWith('**') && part.endsWith('**')
              ? <strong key={j}>{part.slice(2, -2)}</strong>
              : part
          )}
        </p>
      )
    })
  }

  return (
    <div className="aurora-bg" style={{ height: '100vh', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', paddingTop: '80px', overflow: 'hidden' }}>
      <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 flex flex-col pb-4" style={{ flex: 1, minHeight: 0 }}>

        {/* Header */}
        <div className="flex items-center justify-between py-4 mb-2">
          <div className="flex items-center gap-3">
            <div
              className="size-10 rounded-2xl flex items-center justify-center glass-reflect"
              style={{
                background: 'linear-gradient(135deg, oklch(0.5 0.22 255), oklch(0.55 0.2 290))',
                boxShadow: '0 4px 12px oklch(0.5 0.22 255 / 0.3), inset 0 1px 0 oklch(1 0 0 / 0.2)',
              }}
            >
              <Bot className="size-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-base" style={{ color: isDark ? 'oklch(0.9 0.005 240)' : 'oklch(0.12 0.01 240)' }}>
                AI Language Tutor
              </h1>
              <div className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs" style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.5 0.01 240)' }}>
                  Online
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Language selector */}
            <div className="relative">
              <button
                onClick={() => setShowLangPicker(s => !s)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl glass glass-reflect glass-glow transition-all hover:scale-[1.02]"
              >
                <span className="text-base">{selectedLang.flag}</span>
                <span className="text-xs font-medium hidden sm:block" style={{ color: isDark ? 'oklch(0.8 0.01 240)' : 'oklch(0.3 0.01 240)' }}>
                  {selectedLang.name}
                </span>
                <ChevronDown className="size-3" style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.5 0.01 240)' }} />
              </button>

              {showLangPicker && (
                <div
                  className="absolute right-0 top-full mt-2 min-w-[160px] rounded-2xl overflow-hidden z-20 py-1 glass-strong glass-reflect"
                  style={{ boxShadow: isDark ? '0 16px 40px oklch(0 0 0 / 0.4)' : '0 16px 40px oklch(0 0 0 / 0.1)' }}
                >
                  {LANGUAGES.map(lang => (
                    <button
                      key={lang.name}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors"
                      style={{
                        background: selectedLang.name === lang.name
                          ? (isDark ? 'oklch(1 0 0 / 0.06)' : 'oklch(0 0 0 / 0.04)')
                          : 'transparent',
                        color: isDark ? 'oklch(0.85 0.005 240)' : 'oklch(0.2 0.01 240)',
                      }}
                      onClick={() => { setSelectedLang(lang); setShowLangPicker(false) }}
                    >
                      <span>{lang.flag}</span>
                      {lang.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={clearChat}
              className="size-9 rounded-xl flex items-center justify-center glass glass-reflect transition-all hover:scale-105"
              style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.5 0.01 240)' }}
              title="Clear chat"
            >
              <Trash2 className="size-3.5" />
            </button>
          </div>
        </div>

        {/* Messages area */}
        <div
          className="rounded-3xl overflow-hidden flex flex-col glass glass-reflect glass-glow"
          style={{ flex: 1, minHeight: 0 }}
        >
          {/* Messages scroll area */}
          <div ref={scrollContainerRef} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'} animate-slide-in-up`}
                style={{ animationDuration: '0.4s' }}
              >
                {/* Avatar */}
                <div
                  className="size-8 rounded-2xl shrink-0 flex items-center justify-center glass-reflect"
                  style={{
                    background: message.role === 'assistant'
                      ? 'linear-gradient(135deg, oklch(0.5 0.22 255), oklch(0.55 0.2 290))'
                      : (isDark ? 'oklch(1 0 0 / 0.1)' : 'oklch(0 0 0 / 0.06)'),
                    boxShadow: message.role === 'assistant' ? '0 2px 8px oklch(0.5 0.22 255 / 0.25), inset 0 1px 0 oklch(1 0 0 / 0.2)' : 'none',
                  }}
                >
                  {message.role === 'assistant'
                    ? <Bot className="size-4 text-white" />
                    : <User className="size-4" style={{ color: isDark ? 'oklch(0.7 0.01 240)' : 'oklch(0.4 0.01 240)' }} />
                  }
                </div>

                {/* Bubble */}
                <div className={`max-w-[85%] group ${message.role === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                  <div
                    className="px-4 py-3 rounded-2xl text-sm leading-relaxed glass-reflect"
                    style={message.role === 'user' ? {
                      background: 'linear-gradient(135deg, oklch(0.5 0.22 255), oklch(0.55 0.2 290))',
                      color: 'white',
                      borderRadius: '18px 18px 4px 18px',
                      boxShadow: '0 4px 12px oklch(0.5 0.22 255 / 0.25), inset 0 1px 0 oklch(1 0 0 / 0.2)',
                    } : {
                      background: isDark ? 'oklch(1 0 0 / 0.06)' : 'oklch(0 0 0 / 0.04)',
                      border: `1px solid ${isDark ? 'oklch(1 0 0 / 0.08)' : 'oklch(0 0 0 / 0.06)'}`,
                      color: isDark ? 'oklch(0.88 0.005 240)' : 'oklch(0.15 0.01 240)',
                      borderRadius: '18px 18px 18px 4px',
                      boxShadow: 'inset 0 1px 0 oklch(1 0 0 / 0.08)',
                    }}
                  >
                    <div className="space-y-1">
                      {renderContent(message.content)}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {message.role === 'assistant' && (
                      <button
                        className="size-6 rounded-lg flex items-center justify-center glass transition-all hover:scale-105"
                        style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.5 0.01 240)' }}
                        title="Read aloud"
                      >
                        <Volume2 className="size-3" />
                      </button>
                    )}
                    <button
                      className="size-6 rounded-lg flex items-center justify-center glass transition-all hover:scale-105"
                      style={{ color: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.5 0.01 240)' }}
                      onClick={() => copyMessage(message.content)}
                      title="Copy"
                    >
                      <Copy className="size-3" />
                    </button>
                    <span className="text-[10px] ml-1" style={{ color: isDark ? 'oklch(0.45 0.01 240)' : 'oklch(0.55 0.01 240)' }}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex gap-3 animate-slide-in-up" style={{ animationDuration: '0.3s' }}>
                <div
                  className="size-8 rounded-2xl shrink-0 flex items-center justify-center glass-reflect"
                  style={{
                    background: 'linear-gradient(135deg, oklch(0.5 0.22 255), oklch(0.55 0.2 290))',
                    boxShadow: '0 2px 8px oklch(0.5 0.22 255 / 0.25)',
                  }}
                >
                  <Bot className="size-4 text-white" />
                </div>
                <div
                  className="px-4 py-3 rounded-2xl flex items-center gap-1 glass glass-reflect"
                  style={{ borderRadius: '18px 18px 18px 4px' }}
                >
                  {[0, 1, 2].map(i => (
                    <span
                      key={i}
                      className="size-2 rounded-full"
                      style={{
                        background: isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.5 0.01 240)',
                        animation: `blink 1.4s ease-in-out infinite ${i * 0.2}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div />
          </div>

          {/* Suggested phrases */}
          {messages.length <= 2 && (
            <div className="px-4 pb-3 flex flex-wrap gap-2">
              {SUGGESTED_PHRASES.map((phrase, i) => (
                <button
                  key={i}
                  onClick={() => sendMessage(phrase)}
                  className="text-xs px-3 py-1.5 rounded-full glass glass-reflect transition-all hover:scale-[1.02] card-lift"
                  style={{ color: isDark ? 'oklch(0.7 0.01 240)' : 'oklch(0.4 0.01 240)' }}
                >
                  {phrase}
                </button>
              ))}
            </div>
          )}

          {/* Input area */}
          <div
            className="p-4"
            style={{ borderTop: `1px solid ${isDark ? 'oklch(1 0 0 / 0.07)' : 'oklch(0 0 0 / 0.05)'}` }}
          >
            <div className="flex items-end gap-3">
              <div className="flex-1 relative">
                <Textarea
                  ref={textareaRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type a message or ask anything about the language..."
                  className="min-h-[44px] max-h-[120px] resize-none rounded-2xl text-sm pr-3 glass glass-reflect"
                  style={{
                    color: isDark ? 'oklch(0.88 0.005 240)' : 'oklch(0.15 0.01 240)',
                    boxShadow: 'none',
                  }}
                  rows={1}
                />
              </div>

              {/* Voice button */}
              <button
                onClick={() => setIsRecording(r => !r)}
                className="size-11 rounded-2xl flex items-center justify-center transition-all hover:scale-105 active:scale-95 shrink-0 glass glass-reflect"
                style={{
                  background: isRecording
                    ? 'oklch(0.65 0.2 30 / 0.15)'
                    : undefined,
                  border: isRecording ? '1px solid oklch(0.65 0.2 30 / 0.3)' : undefined,
                  color: isRecording ? 'oklch(0.65 0.2 30)' : (isDark ? 'oklch(0.6 0.01 240)' : 'oklch(0.5 0.01 240)'),
                  boxShadow: isRecording ? '0 0 12px oklch(0.65 0.2 30 / 0.3)' : undefined,
                }}
              >
                {isRecording ? <MicOff className="size-4" /> : <Mic className="size-4" />}
              </button>

              {/* Send button */}
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() || isTyping}
                className="size-11 rounded-2xl flex items-center justify-center transition-all hover:scale-105 active:scale-95 shrink-0 disabled:opacity-50 disabled:cursor-not-allowed btn-premium shimmer-sweep"
                style={{
                  background: 'linear-gradient(135deg, oklch(0.5 0.22 255), oklch(0.55 0.2 290))',
                  boxShadow: input.trim() ? '0 4px 12px oklch(0.5 0.22 255 / 0.3)' : 'none',
                }}
              >
                <Send className="size-4 text-white" />
              </button>
            </div>

            <div className="flex items-center justify-between mt-2 px-1">
              <p className="text-[10px]" style={{ color: isDark ? 'oklch(0.45 0.01 240)' : 'oklch(0.55 0.01 240)' }}>
                Press Enter to send · Shift+Enter for new line
              </p>
              <div className="flex items-center gap-1">
                <Sparkles className="size-2.5" style={{ color: 'oklch(0.78 0.15 75)' }} />
                <p className="text-[10px]" style={{ color: isDark ? 'oklch(0.45 0.01 240)' : 'oklch(0.55 0.01 240)' }}>
                  Powered by AI
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
