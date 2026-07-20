"use client"

import { useState } from "react"
import { Flame, Check, Plus } from "lucide-react"
import { habits as seedHabits } from "@/lib/app-data"
import { ScreenHeader } from "@/components/screen-header"
import { LinearProgress } from "@/components/widgets"
import { cn } from "@/lib/utils"

const weekDays = ["M", "T", "W", "T", "F", "S", "S"]

// Monthly calendar: which days completed (1-30)
const completedDays = new Set([1, 2, 3, 5, 6, 7, 9, 10, 12, 13, 14, 15, 18, 19, 20, 22, 23, 25, 26, 27, 28])

export function HabitsScreen({ onMenu }: { onMenu: () => void }) {
  const [done, setDone] = useState<Record<string, boolean>>(
    Object.fromEntries(seedHabits.map((h) => [h.id, h.completedToday])),
  )

  const completedToday = Object.values(done).filter(Boolean).length
  const completionPct = Math.round((completedToday / seedHabits.length) * 100)
  const bestStreak = Math.max(...seedHabits.map((h) => h.streak))

  return (
    <div className="relative space-y-5 px-5">
      <ScreenHeader title="Habits" subtitle={`${completedToday}/${seedHabits.length} done today`} onMenu={onMenu} />

      {/* Daily streak hero */}
      <section className="glass relative overflow-hidden rounded-3xl p-5">
        <div className="pointer-events-none absolute -right-8 -top-10 h-40 w-40 rounded-full bg-primary/25 blur-3xl" />
        <div className="relative flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Current best streak</p>
            <div className="mt-1 flex items-end gap-2">
              <span className="text-4xl font-semibold tracking-tight">{bestStreak}</span>
              <span className="mb-1 text-sm text-muted-foreground">days</span>
            </div>
            <p className="mt-2 text-xs text-success">You&apos;re on fire — keep it going!</p>
          </div>
          <span className="animate-pulse-glow flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <Flame className="h-8 w-8" />
          </span>
        </div>
        <div className="relative mt-5">
          <div className="mb-1.5 flex items-center justify-between text-[11px]">
            <span className="text-muted-foreground">Today&apos;s completion</span>
            <span className="font-semibold text-accent">{completionPct}%</span>
          </div>
          <LinearProgress value={completionPct} color="var(--accent)" />
        </div>
      </section>

      {/* Habit cards */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold">Your Habits</h2>
        {seedHabits.map((h) => {
          const isDone = done[h.id]
          return (
            <article key={h.id} className="glass rounded-3xl p-4">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-2xl text-lg"
                  style={{ backgroundColor: `${h.color}22`, color: h.color }}
                >
                  {h.emoji}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{h.name}</p>
                  <p className="flex items-center gap-1 text-[11px]" style={{ color: h.color }}>
                    <Flame className="h-3 w-3" />
                    {h.streak} day streak
                  </p>
                </div>
                <button
                  onClick={() => setDone((d) => ({ ...d, [h.id]: !d[h.id] }))}
                  aria-label="Toggle habit"
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-2xl border-2 transition-all active:scale-90",
                    isDone ? "border-transparent text-background" : "border-muted-foreground/40 text-transparent",
                  )}
                  style={{ backgroundColor: isDone ? h.color : "transparent" }}
                >
                  <Check className="h-4 w-4" />
                </button>
              </div>
              {/* weekly dots */}
              <div className="mt-4 flex items-center justify-between">
                {weekDays.map((d, i) => {
                  const filled = i < h.done
                  return (
                    <div key={i} className="flex flex-col items-center gap-1.5">
                      <span
                        className={cn(
                          "flex h-7 w-7 items-center justify-center rounded-xl text-[10px] font-medium",
                          filled ? "text-background" : "bg-secondary/70 text-muted-foreground",
                        )}
                        style={{ backgroundColor: filled ? h.color : undefined }}
                      >
                        {filled ? <Check className="h-3 w-3" /> : ""}
                      </span>
                      <span className="text-[9px] text-muted-foreground">{d}</span>
                    </div>
                  )
                })}
              </div>
            </article>
          )
        })}
      </section>

      {/* Monthly calendar */}
      <section className="glass rounded-3xl p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold">August</h2>
          <span className="rounded-full bg-success/15 px-2 py-1 text-[10px] font-medium text-success">
            {completedDays.size}/30 days
          </span>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {weekDays.map((d, i) => (
            <span key={i} className="text-center text-[10px] font-medium text-muted-foreground">
              {d}
            </span>
          ))}
          {Array.from({ length: 30 }).map((_, i) => {
            const day = i + 1
            const isComplete = completedDays.has(day)
            return (
              <span
                key={day}
                className={cn(
                  "flex aspect-square items-center justify-center rounded-xl text-[11px] font-medium",
                  isComplete ? "bg-primary text-primary-foreground" : "bg-secondary/50 text-muted-foreground",
                )}
              >
                {day}
              </span>
            )
          })}
        </div>
      </section>

      {/* Add habit FAB */}
      <button
        aria-label="Add habit"
        className="wine-glow absolute bottom-2 right-0 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground transition-transform active:scale-90"
      >
        <Plus className="h-6 w-6" />
      </button>
    </div>
  )
}
