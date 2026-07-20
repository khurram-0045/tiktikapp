"use client"

import { useRef, useState } from "react"
import { Check, Mic, Pencil, Trash2, Sparkles, Plus, Calendar, Bell } from "lucide-react"
import { tasks as seedTasks, priorityConfig, type Task } from "@/lib/app-data"
import { ScreenHeader } from "@/components/screen-header"
import { cn } from "@/lib/utils"

function SwipeableTask({
  task,
  done,
  onToggle,
  onDelete,
}: {
  task: Task
  done: boolean
  onToggle: () => void
  onDelete: () => void
}) {
  const [offset, setOffset] = useState(0)
  const startX = useRef(0)
  const dragging = useRef(false)
  const pr = priorityConfig[task.priority]

  const onStart = (x: number) => {
    dragging.current = true
    startX.current = x
  }
  const onMove = (x: number) => {
    if (!dragging.current) return
    const delta = x - startX.current
    setOffset(Math.max(-120, Math.min(120, delta)))
  }
  const onEnd = () => {
    dragging.current = false
    if (offset > 80) {
      onToggle()
      setOffset(0)
    } else if (offset < -80) {
      setOffset(-104)
    } else {
      setOffset(0)
    }
  }

  return (
    <div className="relative overflow-hidden rounded-3xl">
      {/* right action (complete) revealed on swipe right */}
      <div className="absolute inset-y-0 left-0 flex w-1/2 items-center justify-start bg-success/20 pl-5 text-success">
        <Check className="h-5 w-5" />
      </div>
      {/* left actions (edit/delete) revealed on swipe left */}
      <div className="absolute inset-y-0 right-0 flex items-center gap-2 pr-4">
        <button
          className="flex h-10 w-10 items-center justify-center rounded-2xl bg-secondary text-foreground active:scale-90"
          aria-label="Edit task"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          onClick={onDelete}
          className="flex h-10 w-10 items-center justify-center rounded-2xl bg-destructive/20 text-destructive active:scale-90"
          aria-label="Delete task"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div
        className="glass relative flex touch-pan-y items-center gap-3 rounded-3xl p-4"
        style={{
          transform: `translateX(${offset}px)`,
          transition: dragging.current ? "none" : "transform 0.3s cubic-bezier(0.22,1,0.36,1)",
        }}
        onTouchStart={(e) => onStart(e.touches[0].clientX)}
        onTouchMove={(e) => onMove(e.touches[0].clientX)}
        onTouchEnd={onEnd}
        onPointerDown={(e) => onStart(e.clientX)}
        onPointerMove={(e) => e.buttons === 1 && onMove(e.clientX)}
        onPointerUp={onEnd}
      >
        <button
          onClick={onToggle}
          className={cn(
            "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all",
            done ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/40",
          )}
          aria-label="Toggle complete"
        >
          {done && <Check className="h-3.5 w-3.5" />}
        </button>
        <div className="min-w-0 flex-1">
          <p className={cn("truncate text-sm font-medium", done && "text-muted-foreground line-through")}>
            {task.title}
          </p>
          <div className="mt-1 flex items-center gap-3 text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {task.time}
            </span>
            {task.reminder && (
              <span className="flex items-center gap-1 text-accent">
                <Bell className="h-3 w-3" />
                {task.reminder}
              </span>
            )}
          </div>
        </div>
        <span className={cn("h-2.5 w-2.5 shrink-0 rounded-full", pr.dot)} />
      </div>
    </div>
  )
}

export function TasksScreen({ onMenu }: { onMenu: () => void }) {
  const [list, setList] = useState(seedTasks)
  const [checked, setChecked] = useState<Record<string, boolean>>(
    Object.fromEntries(seedTasks.map((t) => [t.id, t.done])),
  )
  const [listening, setListening] = useState(false)

  const remaining = list.filter((t) => !checked[t.id]).length

  return (
    <div className="relative space-y-5 px-5">
      <ScreenHeader
        title="Tasks"
        subtitle={`${remaining} remaining today`}
        onMenu={onMenu}
        action={
          <button
            aria-label="Voice input"
            onClick={() => setListening((v) => !v)}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-2xl transition-transform active:scale-90",
              listening ? "bg-accent text-accent-foreground animate-pulse-glow" : "bg-secondary/70",
            )}
          >
            <Mic className="h-[18px] w-[18px]" />
          </button>
        }
      />

      {/* AI Breakdown */}
      <button className="ai-glow flex w-full items-center gap-3 rounded-3xl bg-gradient-to-r from-accent/20 to-primary/10 p-4 text-left transition-transform active:scale-[0.98]">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
          <Sparkles className="h-5 w-5" />
        </span>
        <div className="flex-1">
          <p className="text-sm font-semibold">AI Task Breakdown</p>
          <p className="text-[11px] text-muted-foreground">Split a big task into smaller steps</p>
        </div>
      </button>

      {listening && (
        <div className="glass flex items-center gap-3 rounded-2xl p-4 animate-scale-in">
          <span className="flex items-center gap-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className="w-1 rounded-full bg-accent"
                style={{
                  height: `${8 + (i % 3) * 8}px`,
                  animation: `pulse-glow 1s ease-in-out ${i * 0.12}s infinite`,
                }}
              />
            ))}
          </span>
          <p className="text-sm text-muted-foreground">Listening… &ldquo;Add task&rdquo;</p>
        </div>
      )}

      {/* hint */}
      <p className="text-center text-[11px] text-muted-foreground">
        Swipe right to complete · Swipe left to edit or delete
      </p>

      {/* Task list */}
      <div className="space-y-3">
        {list.map((t) => (
          <SwipeableTask
            key={t.id}
            task={t}
            done={!!checked[t.id]}
            onToggle={() => setChecked((c) => ({ ...c, [t.id]: !c[t.id] }))}
            onDelete={() => setList((l) => l.filter((x) => x.id !== t.id))}
          />
        ))}
      </div>

      {/* Add FAB */}
      <button
        aria-label="Add task"
        className="wine-glow absolute bottom-2 right-0 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground transition-transform active:scale-90"
      >
        <Plus className="h-6 w-6" />
      </button>
    </div>
  )
}
