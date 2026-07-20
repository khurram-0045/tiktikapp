"use client"

import { useState } from "react"
import {
  Menu,
  Bell,
  Plus,
  FolderPlus,
  Upload,
  Sparkles,
  Check,
  Flame,
  ChevronRight,
  ArrowUpRight,
  CircleCheck,
  FileText,
  FolderKanban,
} from "lucide-react"
import type { Screen } from "@/lib/app-data"
import { projects, tasks, habits, activity, heatmap, priorityConfig } from "@/lib/app-data"
import { ProgressRing, LinearProgress, Heatmap } from "@/components/widgets"
import { cn } from "@/lib/utils"

const quickActions = [
  { label: "Add Task", icon: Plus, color: "#7c2d4f" },
  { label: "Add Project", icon: FolderPlus, color: "#a855f7" },
  { label: "Upload Doc", icon: Upload, color: "#34d399" },
  { label: "Ask AI", icon: Sparkles, color: "#f472b6" },
]

export function DashboardScreen({
  onNavigate,
  onMenu,
}: {
  onNavigate: (s: Screen) => void
  onMenu: () => void
}) {
  const [worked, setWorked] = useState<Record<string, boolean>>(
    Object.fromEntries(projects.map((p) => [p.id, p.workedToday])),
  )
  const [checked, setChecked] = useState<Record<string, boolean>>(
    Object.fromEntries(tasks.map((t) => [t.id, t.done])),
  )

  const activityIcon = {
    done: CircleCheck,
    ai: Sparkles,
    upload: FileText,
    project: FolderKanban,
  }

  return (
    <div className="space-y-6 px-5">
      {/* Header */}
      <header className="flex items-center justify-between pt-1">
        <button
          onClick={onMenu}
          aria-label="Open menu"
          className="flex h-10 w-10 items-center justify-center rounded-2xl bg-secondary/70 transition-transform active:scale-90"
        >
          <Menu className="h-[18px] w-[18px]" />
        </button>
        <div className="flex items-center gap-3">
          <button
            aria-label="Notifications"
            className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-secondary/70 transition-transform active:scale-90"
          >
            <Bell className="h-[18px] w-[18px]" />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-accent ring-2 ring-background" />
          </button>
          <button
            onClick={() => onNavigate("profile")}
            aria-label="Profile"
            className="transition-transform active:scale-90"
          >
            <img
              src="/avatar-woman.png"
              alt="Your profile"
              className="h-10 w-10 rounded-2xl object-cover ring-2 ring-primary/40"
            />
          </button>
        </div>
      </header>

      {/* Greeting */}
      <div>
        <p className="text-sm text-muted-foreground">Good morning,</p>
        <h1 className="text-2xl font-semibold tracking-tight">Maya Chen</h1>
      </div>

      {/* Productivity score */}
      <section className="glass relative overflow-hidden rounded-3xl p-5">
        <div className="pointer-events-none absolute -right-8 -top-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative flex items-center gap-5">
          <ProgressRing value={82} size={84} stroke={8} color="var(--accent)">
            <span className="text-lg font-semibold">82</span>
            <span className="text-[9px] text-muted-foreground">score</span>
          </ProgressRing>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="text-sm font-semibold">Productivity Score</p>
              <span className="flex items-center gap-0.5 rounded-full bg-success/15 px-1.5 py-0.5 text-[10px] font-medium text-success">
                <ArrowUpRight className="h-3 w-3" /> 12%
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              You&apos;re outperforming last week. 6 tasks left to hit your daily goal.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section>
        <div className="grid grid-cols-4 gap-3">
          {quickActions.map((a) => {
            const Icon = a.icon
            return (
              <button
                key={a.label}
                onClick={() => {
                  if (a.label === "Ask AI") onNavigate("ai")
                  if (a.label === "Add Project") onNavigate("projects")
                  if (a.label === "Add Task") onNavigate("tasks")
                  if (a.label === "Upload Doc") onNavigate("vault")
                }}
                className="flex flex-col items-center gap-2 transition-transform active:scale-90"
              >
                <span
                  className="flex h-14 w-full items-center justify-center rounded-2xl"
                  style={{ backgroundColor: `${a.color}22`, color: a.color }}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-[10px] font-medium text-muted-foreground">{a.label}</span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Projects — horizontal swipe */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-semibold">Projects</h2>
          <button
            onClick={() => onNavigate("projects")}
            className="flex items-center gap-0.5 text-xs font-medium text-muted-foreground"
          >
            See all <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="-mx-5 flex gap-3 overflow-x-auto no-scrollbar px-5 pb-1">
          {projects.slice(0, 4).map((p) => {
            const pr = priorityConfig[p.priority]
            const isWorked = worked[p.id]
            return (
              <article
                key={p.id}
                className="glass w-[230px] shrink-0 rounded-3xl p-4"
              >
                <div className="flex items-start justify-between">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-2xl text-lg"
                    style={{ backgroundColor: `${p.color}22`, color: p.color }}
                  >
                    {p.emoji}
                  </span>
                  <span
                    className={cn(
                      "flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium",
                      pr.className,
                    )}
                  >
                    <span className={cn("h-1.5 w-1.5 rounded-full", pr.dot)} />
                    {pr.label}
                  </span>
                </div>
                <h3 className="mt-3 line-clamp-1 text-sm font-semibold">{p.name}</h3>
                <p className="text-[11px] text-muted-foreground">Due {p.dueDate}</p>
                <div className="mt-3 flex items-center justify-between text-[11px]">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-semibold" style={{ color: p.color }}>
                    {p.progress}%
                  </span>
                </div>
                <LinearProgress value={p.progress} color={p.color} className="mt-1.5" />
                <button
                  onClick={() => setWorked((w) => ({ ...w, [p.id]: !w[p.id] }))}
                  className={cn(
                    "mt-4 flex w-full items-center justify-center gap-2 rounded-2xl py-2 text-xs font-medium transition-all active:scale-95",
                    isWorked
                      ? "bg-success/15 text-success"
                      : "bg-secondary/70 text-muted-foreground",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-4 w-4 items-center justify-center rounded-full border",
                      isWorked ? "border-success bg-success text-background" : "border-muted-foreground/50",
                    )}
                  >
                    {isWorked && <Check className="h-3 w-3" />}
                  </span>
                  Worked Today
                </button>
              </article>
            )
          })}

          {/* Add project card */}
          <button
            onClick={() => onNavigate("projects")}
            className="flex w-[150px] shrink-0 flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-white/15 bg-secondary/30 text-muted-foreground transition-transform active:scale-95"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/20 text-primary">
              <Plus className="h-5 w-5" />
            </span>
            <span className="text-xs font-medium">Add Project</span>
          </button>
        </div>
      </section>

      {/* Today's Tasks */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-semibold">Today&apos;s Tasks</h2>
          <button
            onClick={() => onNavigate("tasks")}
            className="flex items-center gap-0.5 text-xs font-medium text-muted-foreground"
          >
            See all <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="glass space-y-1 rounded-3xl p-2">
          {tasks.slice(0, 3).map((t) => {
            const pr = priorityConfig[t.priority]
            const isDone = checked[t.id]
            return (
              <button
                key={t.id}
                onClick={() => setChecked((c) => ({ ...c, [t.id]: !c[t.id] }))}
                className="flex w-full items-center gap-3 rounded-2xl p-3 text-left transition-colors active:bg-secondary/50"
              >
                <span
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all",
                    isDone
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-muted-foreground/40",
                  )}
                >
                  {isDone && <Check className="h-3.5 w-3.5" />}
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "truncate text-sm font-medium",
                      isDone && "text-muted-foreground line-through",
                    )}
                  >
                    {t.title}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {t.time} · {t.project}
                  </p>
                </div>
                <span className={cn("h-2 w-2 shrink-0 rounded-full", pr.dot)} />
              </button>
            )
          })}
        </div>
      </section>

      {/* Today's Mission */}
      <section className="glass relative overflow-hidden rounded-3xl p-5">
        <div className="pointer-events-none absolute -left-6 -bottom-8 h-32 w-32 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/20 text-primary">
              <CircleCheck className="h-4 w-4" />
            </span>
            <p className="text-sm font-semibold">Today&apos;s Mission</p>
          </div>
          <p className="mt-3 text-sm leading-relaxed">
            Complete the onboarding flow and ship the landing page update before 3 PM.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <LinearProgress value={65} color="var(--primary)" />
            <span className="text-xs font-semibold text-primary">65%</span>
          </div>
        </div>
      </section>

      {/* AI Suggestion Card */}
      <section className="ai-glow relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent/20 to-primary/10 p-5">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <Sparkles className="h-4 w-4" />
          </span>
          <p className="text-sm font-semibold">AI Suggestion</p>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-foreground/90">
          You have 3 high-priority tasks bunched this afternoon. Want me to reschedule the
          investor email to tomorrow morning?
        </p>
        <div className="mt-4 flex gap-2">
          <button
            onClick={() => onNavigate("ai")}
            className="rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground transition-transform active:scale-95"
          >
            Apply
          </button>
          <button className="rounded-xl bg-white/10 px-4 py-2 text-xs font-medium text-foreground transition-transform active:scale-95">
            Dismiss
          </button>
        </div>
      </section>

      {/* Habit Streak Widget */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-semibold">Habit Streaks</h2>
          <button
            onClick={() => onNavigate("habits")}
            className="flex items-center gap-0.5 text-xs font-medium text-muted-foreground"
          >
            View <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {habits.slice(0, 2).map((h) => (
            <div key={h.id} className="glass rounded-3xl p-4">
              <div className="flex items-center justify-between">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-base"
                  style={{ backgroundColor: `${h.color}22`, color: h.color }}
                >
                  {h.emoji}
                </span>
                <span className="flex items-center gap-1 text-xs font-semibold" style={{ color: h.color }}>
                  <Flame className="h-3.5 w-3.5" />
                  {h.streak}
                </span>
              </div>
              <p className="mt-3 text-sm font-medium">{h.name}</p>
              <p className="text-[11px] text-muted-foreground">{h.streak} day streak</p>
            </div>
          ))}
        </div>
      </section>

      {/* Weekly Heatmap */}
      <section className="glass rounded-3xl p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold">Activity Heatmap</h2>
            <p className="text-[11px] text-muted-foreground">Last 7 weeks</p>
          </div>
          <span className="rounded-full bg-accent/15 px-2 py-1 text-[10px] font-medium text-accent">
            248 contributions
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex flex-col justify-between py-0.5 text-[9px] text-muted-foreground">
            <span>Mon</span>
            <span>Wed</span>
            <span>Fri</span>
            <span>Sun</span>
          </div>
          <Heatmap data={heatmap} />
        </div>
        <div className="mt-4 flex items-center justify-end gap-1.5 text-[9px] text-muted-foreground">
          Less
          <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: "rgba(255,255,255,0.05)" }} />
          <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: "rgba(124,45,79,0.5)" }} />
          <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: "rgba(168,85,247,0.7)" }} />
          <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: "rgba(168,85,247,1)" }} />
          More
        </div>
      </section>

      {/* Recent Activity */}
      <section>
        <h2 className="mb-3 text-base font-semibold">Recent Activity</h2>
        <div className="glass rounded-3xl p-2">
          {activity.map((a, i) => {
            const Icon = activityIcon[a.type as keyof typeof activityIcon]
            return (
              <div key={a.id} className="flex items-center gap-3 p-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary/80 text-muted-foreground">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm">
                    <span className="text-muted-foreground">{a.text} </span>
                    <span className="font-medium">{a.target}</span>
                  </p>
                  <p className="text-[11px] text-muted-foreground">{a.time}</p>
                </div>
                {i === 0 && <span className="h-2 w-2 rounded-full bg-accent" />}
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
