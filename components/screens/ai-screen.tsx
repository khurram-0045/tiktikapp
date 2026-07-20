"use client"

import { useState } from "react"
import { Sparkles, Send, Scissors, CalendarDays, ListOrdered, FileBarChart, Plus } from "lucide-react"
import { cn } from "@/lib/utils"

type Msg = { id: number; role: "ai" | "user"; text: string }

const quickActions = [
  { label: "Break big task", icon: Scissors },
  { label: "Today's plan", icon: CalendarDays },
  { label: "Prioritize work", icon: ListOrdered },
  { label: "Weekly summary", icon: FileBarChart },
]

const initial: Msg[] = [
  {
    id: 1,
    role: "ai",
    text: "Hi Maya. I've reviewed your day — you have 6 tasks and 3 are high priority. Want me to build an optimized plan?",
  },
  {
    id: 2,
    role: "user",
    text: "Yes, plan my day around deep work in the morning.",
  },
  {
    id: 3,
    role: "ai",
    text: "Done. I blocked 9–11 AM for the onboarding flow, moved the investor email to tomorrow, and scheduled a 15-min review before lunch. You'll hit your daily goal by 3 PM.",
  },
]

export function AiScreen() {
  const [messages, setMessages] = useState<Msg[]>(initial)
  const [input, setInput] = useState("")

  const send = (text: string) => {
    const value = text.trim()
    if (!value) return
    const userMsg: Msg = { id: Date.now(), role: "user", text: value }
    setMessages((m) => [...m, userMsg])
    setInput("")
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          id: Date.now() + 1,
          role: "ai",
          text: "On it — I've analyzed your workspace and updated your schedule accordingly. Anything else you'd like me to optimize?",
        },
      ])
    }, 600)
  }

  return (
    <div className="flex min-h-[calc(100dvh-120px)] flex-col px-5 sm:min-h-[724px]">
      {/* Header */}
      <header className="flex items-center gap-3 pb-4 pt-1">
        <span className="animate-pulse-glow flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
          <Sparkles className="h-5 w-5" />
        </span>
        <div className="flex-1">
          <h1 className="text-lg font-semibold tracking-tight">AI Assistant</h1>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-success" /> Online · Powered by TaskPilot
          </p>
        </div>
      </header>

      {/* Quick actions */}
      <div className="-mx-5 flex gap-2 overflow-x-auto no-scrollbar px-5 pb-4">
        {quickActions.map((q) => {
          const Icon = q.icon
          return (
            <button
              key={q.label}
              onClick={() => send(q.label)}
              className="glass flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium transition-transform active:scale-95"
            >
              <Icon className="h-3.5 w-3.5 text-accent" />
              {q.label}
            </button>
          )
        })}
      </div>

      {/* Chat */}
      <div className="flex-1 space-y-4 overflow-y-auto no-scrollbar pb-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={cn("flex animate-float-up", m.role === "user" ? "justify-end" : "justify-start")}
          >
            {m.role === "ai" && (
              <span className="mr-2 mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-accent/20 text-accent">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
            )}
            <div
              className={cn(
                "max-w-[76%] rounded-3xl px-4 py-3 text-sm leading-relaxed",
                m.role === "user"
                  ? "rounded-br-lg bg-primary text-primary-foreground"
                  : "glass rounded-bl-lg text-foreground",
              )}
            >
              {m.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="glass-strong mb-2 flex items-center gap-2 rounded-3xl p-2">
        <button
          aria-label="Attach"
          className="flex h-10 w-10 items-center justify-center rounded-2xl bg-secondary/70 text-muted-foreground active:scale-90"
        >
          <Plus className="h-5 w-5" />
        </button>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.nativeEvent.isComposing && e.keyCode !== 229) send(input)
          }}
          placeholder="Ask TaskPilot anything…"
          className="min-w-0 flex-1 bg-transparent px-1 text-sm outline-none placeholder:text-muted-foreground"
        />
        <button
          onClick={() => send(input)}
          aria-label="Send"
          className="wine-glow flex h-10 w-10 items-center justify-center rounded-2xl bg-accent text-accent-foreground transition-transform active:scale-90"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
