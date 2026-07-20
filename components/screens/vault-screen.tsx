"use client"

import { useState } from "react"
import { Search, Upload, FileText, MoreVertical, FolderLock } from "lucide-react"
import { documents, docCategories } from "@/lib/app-data"
import { ScreenHeader } from "@/components/screen-header"
import { cn } from "@/lib/utils"

export function VaultScreen({ onMenu }: { onMenu: () => void }) {
  const [active, setActive] = useState("All")
  const [query, setQuery] = useState("")

  const filtered = documents.filter(
    (d) =>
      (active === "All" || d.category === active) &&
      d.name.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <div className="relative space-y-5 px-5">
      <ScreenHeader
        title="Document Vault"
        subtitle={`${documents.length} secure files`}
        onMenu={onMenu}
        action={
          <button
            aria-label="Vault"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-secondary/70 active:scale-90"
          >
            <FolderLock className="h-[18px] w-[18px]" />
          </button>
        }
      />

      {/* Search */}
      <div className="glass flex items-center gap-2 rounded-2xl px-4 py-3">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search documents"
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>

      {/* Categories */}
      <section>
        <h2 className="mb-3 text-sm font-semibold">Categories</h2>
        <div className="-mx-5 flex gap-3 overflow-x-auto no-scrollbar px-5">
          <button
            onClick={() => setActive("All")}
            className={cn(
              "flex shrink-0 flex-col items-start gap-3 rounded-3xl p-4 transition-all",
              active === "All" ? "bg-primary text-primary-foreground wine-glow" : "glass",
            )}
            style={{ width: 108 }}
          >
            <FileText className="h-5 w-5" />
            <div>
              <p className="text-xs font-semibold">All Files</p>
              <p className={cn("text-[11px]", active === "All" ? "text-primary-foreground/70" : "text-muted-foreground")}>
                {documents.length} items
              </p>
            </div>
          </button>
          {docCategories.map((c) => (
            <button
              key={c.name}
              onClick={() => setActive(c.name)}
              className={cn(
                "flex shrink-0 flex-col items-start gap-3 rounded-3xl p-4 transition-all",
                active === c.name ? "wine-glow" : "glass",
              )}
              style={{
                width: 108,
                backgroundColor: active === c.name ? `${c.color}22` : undefined,
              }}
            >
              <span
                className="flex h-8 w-8 items-center justify-center rounded-xl"
                style={{ backgroundColor: `${c.color}22`, color: c.color }}
              >
                <FileText className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold">{c.name}</p>
                <p className="text-[11px] text-muted-foreground">{c.count} items</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Files */}
      <section>
        <h2 className="mb-3 text-sm font-semibold">
          {active === "All" ? "All Documents" : active}
        </h2>
        <div className="space-y-3">
          {filtered.map((d) => (
            <article key={d.id} className="glass flex items-center gap-3 rounded-3xl p-3.5">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
                style={{ backgroundColor: `${d.color}22`, color: d.color }}
              >
                <FileText className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{d.name}</p>
                <p className="text-[11px] text-muted-foreground">
                  {d.category} · {d.size} · {d.date}
                </p>
              </div>
              <button aria-label="More" className="text-muted-foreground active:scale-90">
                <MoreVertical className="h-4 w-4" />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Upload FAB */}
      <button
        aria-label="Upload document"
        className="wine-glow absolute bottom-2 right-0 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground transition-transform active:scale-90"
      >
        <Upload className="h-5 w-5" />
      </button>
    </div>
  )
}
