
"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, FileText, Calendar, Newspaper } from "lucide-react"
import { teams } from "@/src/lib/team-data"
import type { TeamSection } from "@/src/lib/types"
import { cn } from "@/lib/utils"

interface AIMessageProps {
  content: string
  role: "user" | "assistant"
  metadata?: {
    type?: "navigation" | "info" | "action" | "results"
    targetTeam?: string
    targetSection?: TeamSection
    results?: Array<{
      id: string
      title: string
      type: "project" | "meeting" | "feed"
      teamId: string
      description?: string
    }>
  }
  onNavigate?: (teamId: string, section: TeamSection) => void
  onSelectResult?: (result: any) => void
}

export function AIMessage({ content, role, metadata, onNavigate, onSelectResult }: AIMessageProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case "project":
        return <FileText className="w-4 h-4" />
      case "meeting":
        return <Calendar className="w-4 h-4" />
      case "feed":
        return <Newspaper className="w-4 h-4" />
      default:
        return null
    }
  }

  const getTeamColor = (teamId: string) => {
    const team = teams.find((t) => t.id === teamId)
    return team?.color || "from-gray-500 to-gray-600"
  }

  if (role === "user") {
    return (
      <div className="flex gap-3 justify-end">
        <div className="max-w-xs px-4 py-2 rounded-lg text-sm bg-primary text-primary-foreground rounded-br-none">
          {content}
        </div>
      </div>
    )
  }

  return (
    <div className="flex gap-3 justify-start">
      <div className="max-w-md space-y-3">
        {/* Main message */}
        <div className="bg-muted text-foreground px-4 py-2 rounded-lg text-sm rounded-bl-none">{content}</div>

        {metadata?.type === "results" && metadata.results && (
          <div className="space-y-2">
            {metadata.results.map((result) => {
              const team = teams.find((t) => t.id === result.teamId)
              const sectionLabel =
                result.type === "project" ? "Projects" : result.type === "meeting" ? "Meetings" : "Feed"

              return (
                <Card
                  key={result.id}
                  className="p-3 hover:bg-accent/10 cursor-pointer transition-colors border-border hover:border-accent/50"
                  onClick={() => {
                    onSelectResult?.(result)
                    onNavigate?.(
                      result.teamId,
                      result.type === "project" ? "projects" : result.type === "meeting" ? "meetings" : "feed",
                    )
                  }}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center text-white flex-shrink-0 bg-gradient-to-br",
                        getTeamColor(result.teamId),
                      )}
                    >
                      {getIcon(result.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm text-foreground truncate">{result.title}</h4>
                      {result.description && (
                        <p className="text-xs text-muted-foreground truncate mt-1">{result.description}</p>
                      )}
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs font-medium text-muted-foreground">
                          {team?.name} • {sectionLabel}
                        </span>
                        <ArrowRight className="w-3 h-3 text-accent" />
                      </div>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        )}

        {metadata?.type === "navigation" && metadata.targetTeam && (
          <Button
            onClick={() => onNavigate?.(metadata.targetTeam!, metadata.targetSection || "projects")}
            size="sm"
            className="w-full justify-between bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            <span>Go to {teams.find((t) => t.id === metadata.targetTeam)?.name}</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  )
}
