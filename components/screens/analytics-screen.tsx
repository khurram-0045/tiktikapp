"use client"

import { useState } from "react"
import { ArrowUpRight, ArrowDownRight, Clock, Flame, Target, Zap } from "lucide-react"
import { weeklyFocus } from "@/lib/app-data"
import { ScreenHeader } from "@/components/screen-header"
import { ProgressRing } from "@/components/widgets"
import { cn } from "@/lib/utils"

const ranges = ["Weekly", "Monthly"]

const stats = [
  { label: "Focus Time", value: "28.3h", delta: "+8%", up: true, icon: Clock, color: "#a855f7" },
  { label: "Tasks Done", value: "46", delta: "+12%", up: true, icon: Zap, color: "#7c2d4f" },
  { label: "Best Streak", value: "24d", delta: "+3d", up: true, icon: Flame, color: "#f472b6" },
  { label: "Goal Rate", value: "82%", delta: "-4%", up: false, icon: Target, color: "#34d399" },
]

export function AnalyticsScreen({ onMenu }: { onMenu: () => void }) {
  const [range, setRange] = useState("Weekly")
  const maxHours = Math.max(...weeklyFocus.map((d) => d.hours))

  return (
    <div className="space-y-5 px-5">
      <ScreenHeader title="Analytics" subtitle="Your productivity insights" onMenu={onMenu} />

      {/* Range toggle */}
      <div className="glass flex gap-1 rounded-2xl p-1">
        {ranges.map((r) => (
          <button
            key={r}
            onClick={() => setRange(r)}
            className={cn(
              "flex-1 rounded-xl py-2.5 text-xs font-medium transition-colors",
              range === r ? "bg-primary text-primary-foreground" : "text-muted-foreground",
            )}
          >
            {r} Report
          </button>
        ))}
      </div>

      {/* Productivity score hero */}
      <section className="glass relative overflow-hidden rounded-3xl p-5">
        <div className="pointer-events-none absolute -right-6 -top-8 h-40 w-40 rounded-full bg-accent/15 blur-3xl" />
        <div className="relative flex items-center gap-5">
          <ProgressRing value={82} size={92} stroke={9} color="var(--accent)">
            <span className="text-2xl font-semibold">82</span>
            <span className="text-[9px] text-muted-foreground">/ 100</span>
          </ProgressRing>
          <div className="flex-1">
            <p className="text-sm font-semibold">Productivity Score</p>
            <span className="mt-1 flex w-fit items-center gap-0.5 rounded-full bg-success/15 px-2 py-0.5 text-[11px] font-medium text-success">
              <ArrowUpRight className="h-3 w-3" /> 12% vs last week
            </span>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Great momentum. Your focus peaks on Thursdays.
            </p>
          </div>
        </div>
      </section>

      {/* Stat grid */}
      <section className="grid grid-cols-2 gap-3">
        {stats.map((s) => {
          const Icon = s.icon
          return (
            <div key={s.label} className="glass rounded-3xl p-4">
              <div className="flex items-center justify-between">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${s.color}22`, color: s.color }}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span
                  className={cn(
                    "flex items-center gap-0.5 text-[11px] font-medium",
                    s.up ? "text-success" : "text-destructive",
                  )}
                >
                  {s.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {s.delta}
                </span>
              </div>
              <p className="mt-3 text-2xl font-semibold tracking-tight">{s.value}</p>
              <p className="text-[11px] text-muted-foreground">{s.label}</p>
            </div>
          )
        })}
      </section>

      {/* Focus time bar chart */}
      <section className="glass rounded-3xl p-5">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold">Focus Time</h2>
            <p className="text-[11px] text-muted-foreground">Hours per day this week</p>
          </div>
          <span className="text-xs font-semibold text-accent">28.3h total</span>
        </div>
        <div className="flex h-40 items-end justify-between gap-2">
          {weeklyFocus.map((d, i) => {
            const height = (d.hours / maxHours) * 100
            const isPeak = d.hours === maxHours
            return (
              <div key={i} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex w-full flex-1 items-end">
                  <div
                    className="w-full rounded-t-lg rounded-b-sm transition-all duration-700"
                    style={{
                      height: `${height}%`,
                      background: isPeak
                        ? "linear-gradient(to top, #7c2d4f, #a855f7)"
                        : "rgba(124,45,79,0.5)",
                    }}
                  />
                </div>
                <span className={cn("text-[10px]", isPeak ? "font-semibold text-accent" : "text-muted-foreground")}>
                  {d.day}
                </span>
              </div>
            )
          })}
        </div>
      </section>

      {/* Weekly report card */}
      <section className="glass rounded-3xl p-5">
        <h2 className="mb-4 text-sm font-semibold">Weekly Report</h2>
        <div className="space-y-4">
          {[
            { label: "Completion rate", value: 82, color: "#a855f7" },
            { label: "On-time delivery", value: 74, color: "#7c2d4f" },
            { label: "Deep work ratio", value: 61, color: "#34d399" },
          ].map((row) => (
            <div key={row.label}>
              <div className="mb-1.5 flex items-center justify-between text-[11px]">
                <span className="text-muted-foreground">{row.label}</span>
                <span className="font-semibold" style={{ color: row.color }}>
                  {row.value}%
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/8">
                <div
                  className="h-full rounded-full transition-[width] duration-700"
                  style={{ width: `${row.value}%`, backgroundColor: row.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Streak stats */}
      <section className="ai-glow relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 to-accent/10 p-5">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <Flame className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold">Streak Statistics</p>
            <p className="text-[11px] text-muted-foreground">Consistency is your superpower</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3 text-center">
          {[
            { v: "24", l: "Current" },
            { v: "41", l: "Longest" },
            { v: "89%", l: "Perfect days" },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl bg-white/5 py-3">
              <p className="text-xl font-semibold">{s.v}</p>
              <p className="text-[10px] text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
