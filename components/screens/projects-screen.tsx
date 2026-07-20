"use client"

import { useState } from "react"
import { Search, SlidersHorizontal, Plus, Check, MoreVertical } from "lucide-react"
import { projects, priorityConfig } from "@/lib/app-data"
import { ScreenHeader } from "@/components/screen-header"
import { LinearProgress, ProgressRing } from "@/components/widgets"
import { cn } from "@/lib/utils"

const filters = ["All", "Active", "High", "Done"]

export function ProjectsScreen({ onMenu }: { onMenu: () => void }) {
  const [filter, setFilter] = useState("All")
  const [query, setQuery] = useState("")

  const totalProgress = Math.round(
    projects.reduce((s, p) => s + p.progress, 0) / projects.length,
  )

  const filtered = projects.filter((p) => {
    const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase())
    const matchesFilter =
      filter === "All" ||
      (filter === "High" && p.priority === "high") ||
      (filter === "Active" && p.progress < 100) ||
      (filter === "Done" && p.progress >= 88)
    return matchesQuery && matchesFilter
  })

  return (
    <div className="relative space-y-5 px-5">
      <ScreenHeader title="Projects" subtitle={`${projects.length} active projects`} onMenu={onMenu} />

      {/* Weekly progress */}
      <section className="glass relative overflow-hidden rounded-3xl p-5">
        <div className="pointer-events-none absolute -right-6 -top-8 h-36 w-36 rounded-full bg-accent/15 blur-3xl" />
        <div className="relative flex items-center gap-5">
          <ProgressRing value={totalProgress} size={78} stroke={8}>
            <span className="text-base font-semibold">{totalProgress}%</span>
          </ProgressRing>
          <div className="flex-1">
            <p className="text-sm font-semibold">Weekly Progress</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Across all projects. You&apos;ve advanced 3 milestones this week.
            </p>
          </div>
        </div>
      </section>

      {/* Search + filter */}
      <div className="flex items-center gap-3">
        <div className="glass flex flex-1 items-center gap-2 rounded-2xl px-4 py-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects"
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <button
          aria-label="Filter"
          className="glass flex h-[46px] w-[46px] items-center justify-center rounded-2xl text-foreground transition-transform active:scale-90"
        >
          <SlidersHorizontal className="h-4 w-4" />
        </button>
      </div>

      {/* Filter chips */}
      <div className="-mx-5 flex gap-2 overflow-x-auto no-scrollbar px-5">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors",
              filter === f
                ? "bg-primary text-primary-foreground"
                : "bg-secondary/70 text-muted-foreground",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Project cards */}
      <div className="space-y-3">
        {filtered.map((p) => {
          const pr = priorityConfig[p.priority]
          return (
            <article key={p.id} className="glass rounded-3xl p-4">
              <div className="flex items-start gap-3">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xl"
                  style={{ backgroundColor: `${p.color}22`, color: p.color }}
                >
                  {p.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate text-sm font-semibold">{p.name}</h3>
                    <button aria-label="More" className="text-muted-foreground active:scale-90">
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <span
                      className={cn(
                        "flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium",
                        pr.className,
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full", pr.dot)} />
                      {pr.label}
                    </span>
                    <span className="text-[11px] text-muted-foreground">Due {p.dueDate}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-[11px]">
                <span className="text-muted-foreground">
                  {p.done}/{p.tasks} tasks
                </span>
                <span className="font-semibold" style={{ color: p.color }}>
                  {p.progress}%
                </span>
              </div>
              <LinearProgress value={p.progress} color={p.color} className="mt-1.5" />

              {p.workedToday && (
                <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-success">
                  <Check className="h-3.5 w-3.5" /> Worked on today
                </div>
              )}
            </article>
          )
        })}
      </div>

      {/* Add Project FAB */}
      <button
        aria-label="Add project"
        className="wine-glow absolute bottom-2 right-0 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground transition-transform active:scale-90"
      >
        <Plus className="h-6 w-6" />
      </button>
    </div>
  )
}
