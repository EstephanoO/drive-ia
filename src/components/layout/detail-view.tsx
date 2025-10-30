
"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Share2, Download, Trash2 } from "lucide-react"

interface DetailViewProps {
  item: {
    id: string
    title: string
    type: "document" | "project" | "metric"
    workspace: string
    description?: string
  }
  onBack: () => void
}

export function DetailView({ item, onBack }: DetailViewProps) {
  const getDetailContent = () => {
    switch (item.type) {
      case "document":
        return {
          icon: "📄",
          stats: [
            { label: "Pages", value: "12" },
            { label: "Last Modified", value: "2 hours ago" },
            { label: "Size", value: "2.4 MB" },
          ],
        }
      case "project":
        return {
          icon: "📁",
          stats: [
            { label: "Tasks", value: "24" },
            { label: "Team Members", value: "8" },
            { label: "Progress", value: "65%" },
          ],
        }
      case "metric":
        return {
          icon: "📊",
          stats: [
            { label: "Current Value", value: "12,450" },
            { label: "Change", value: "+15%" },
            { label: "Period", value: "Last 30 days" },
          ],
        }
      default:
        return { icon: "📌", stats: [] }
    }
  }

  const details = getDetailContent()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack} className="text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">{details.icon}</span>
            <h1 className="text-3xl font-bold text-foreground">{item.title}</h1>
          </div>
          <p className="text-muted-foreground">{item.description || "No description available"}</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {details.stats.map((stat, idx) => (
          <Card key={idx} className="p-4 border-border">
            <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
          </Card>
        ))}
      </div>

      {/* Content Preview */}
      <Card className="p-6 border-border bg-muted/30">
        <h3 className="font-semibold text-foreground mb-4">Preview</h3>
        <div className="space-y-3 text-sm text-muted-foreground">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua.
          </p>
          <p>
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex gap-3">
        <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
          <Share2 className="w-4 h-4 mr-2" />
          Share
        </Button>
        <Button variant="outline" className="flex-1 border-border text-foreground hover:bg-muted bg-transparent">
          <Download className="w-4 h-4 mr-2" />
          Download
        </Button>
        <Button variant="outline" className="border-border text-destructive hover:bg-destructive/10 bg-transparent">
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
