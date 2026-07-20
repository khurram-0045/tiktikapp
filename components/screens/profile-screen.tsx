"use client"

import {
  Settings,
  Trophy,
  Target,
  Moon,
  CloudUpload,
  Download,
  ChevronRight,
  Flame,
  Zap,
  Award,
  Crown,
  Bell,
  Shield,
} from "lucide-react"
import { ScreenHeader } from "@/components/screen-header"
import { LinearProgress } from "@/components/widgets"
import { useState } from "react"
import { cn } from "@/lib/utils"

const achievements = [
  { icon: Flame, label: "30-Day Streak", color: "#f472b6" },
  { icon: Zap, label: "500 Tasks", color: "#a855f7" },
  { icon: Award, label: "Early Bird", color: "#fbbf24" },
  { icon: Crown, label: "Pro Member", color: "#7c2d4f" },
]

const goals = [
  { label: "Complete 60 tasks", value: 46, target: 60, color: "#a855f7" },
  { label: "Read 12 books", value: 8, target: 12, color: "#7c2d4f" },
  { label: "50h deep work", value: 28, target: 50, color: "#34d399" },
]

export function ProfileScreen({ onMenu }: { onMenu: () => void }) {
  const [darkMode, setDarkMode] = useState(true)

  const settings = [
    { icon: Moon, label: "Dark Theme", toggle: true },
    { icon: Bell, label: "Notifications", chevron: true },
    { icon: CloudUpload, label: "Backup & Sync", chevron: true, badge: "On" },
    { icon: Download, label: "Export Data", chevron: true },
    { icon: Shield, label: "Privacy & Security", chevron: true },
  ]

  return (
    <div className="space-y-5 px-5">
      <ScreenHeader
        title="Profile"
        onMenu={onMenu}
        action={
          <button
            aria-label="Settings"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-secondary/70 active:scale-90"
          >
            <Settings className="h-[18px] w-[18px]" />
          </button>
        }
      />

      {/* Profile header */}
      <section className="glass relative overflow-hidden rounded-3xl p-5 text-center">
        <div className="pointer-events-none absolute -top-10 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative flex flex-col items-center">
          <img
            src="/avatar-woman.png"
            alt="Maya Chen"
            className="h-20 w-20 rounded-3xl object-cover ring-2 ring-primary/50"
          />
          <h2 className="mt-3 text-lg font-semibold">Maya Chen</h2>
          <p className="text-xs text-muted-foreground">Product Designer · Pro Member</p>
          <div className="mt-4 flex w-full justify-around">
            {[
              { v: "5", l: "Projects" },
              { v: "46", l: "Tasks" },
              { v: "24", l: "Streak" },
            ].map((s) => (
              <div key={s.l}>
                <p className="text-lg font-semibold">{s.v}</p>
                <p className="text-[11px] text-muted-foreground">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section>
        <div className="mb-3 flex items-center gap-2">
          <Trophy className="h-4 w-4 text-warning" />
          <h2 className="text-sm font-semibold">Achievements</h2>
        </div>
        <div className="-mx-5 flex gap-3 overflow-x-auto no-scrollbar px-5">
          {achievements.map((a) => {
            const Icon = a.icon
            return (
              <div
                key={a.label}
                className="glass flex w-[92px] shrink-0 flex-col items-center gap-2 rounded-3xl p-4"
              >
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: `${a.color}22`, color: a.color }}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <span className="text-center text-[10px] font-medium leading-tight">{a.label}</span>
              </div>
            )
          })}
        </div>
      </section>

      {/* Goals */}
      <section className="glass rounded-3xl p-5">
        <div className="mb-4 flex items-center gap-2">
          <Target className="h-4 w-4 text-accent" />
          <h2 className="text-sm font-semibold">Monthly Goals</h2>
        </div>
        <div className="space-y-4">
          {goals.map((g) => (
            <div key={g.label}>
              <div className="mb-1.5 flex items-center justify-between text-[11px]">
                <span className="font-medium">{g.label}</span>
                <span className="text-muted-foreground">
                  {g.value}/{g.target}
                </span>
              </div>
              <LinearProgress value={(g.value / g.target) * 100} color={g.color} />
            </div>
          ))}
        </div>
      </section>

      {/* Settings */}
      <section>
        <h2 className="mb-3 text-sm font-semibold">Settings</h2>
        <div className="glass rounded-3xl p-2">
          {settings.map((s, i) => {
            const Icon = s.icon
            return (
              <div
                key={s.label}
                className={cn(
                  "flex items-center gap-3 p-3",
                  i !== settings.length - 1 && "border-b border-white/5",
                )}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary/80 text-muted-foreground">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="flex-1 text-sm font-medium">{s.label}</span>
                {s.badge && (
                  <span className="rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-medium text-success">
                    {s.badge}
                  </span>
                )}
                {s.toggle && (
                  <button
                    onClick={() => setDarkMode((v) => !v)}
                    aria-label="Toggle dark theme"
                    className={cn(
                      "relative h-6 w-11 rounded-full transition-colors",
                      darkMode ? "bg-primary" : "bg-secondary",
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform",
                        darkMode ? "translate-x-[22px]" : "translate-x-0.5",
                      )}
                    />
                  </button>
                )}
                {s.chevron && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
              </div>
            )
          })}
        </div>
      </section>

      <button className="w-full rounded-2xl bg-secondary/70 py-3.5 text-sm font-medium text-destructive transition-transform active:scale-[0.98]">
        Log Out
      </button>
    </div>
  )
}
