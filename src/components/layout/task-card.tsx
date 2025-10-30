"use client"

import { MoreVertical, MessageCircle } from "lucide-react"

interface TaskCardProps {
  task: {
    id: number
    title: string
    description?: string
    tags: Array<{ label: string; color: string }>
    subtasks?: Array<{ label: string; completed: boolean }>
    checklist?: Array<{ label: string; completed: boolean }>
    avatars: string[]
    comments: number
    attachments?: number
    likes?: number
  }
}

export function TaskCard({ task }: TaskCardProps) {
  return (
    <div className="bg-card rounded-lg border border-border p-4 hover:shadow-md transition-shadow cursor-pointer group">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-semibold text-foreground text-sm leading-snug flex-1">{task.title}</h3>
        <button className="p-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreVertical className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      {/* Description */}
      {task.description && <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{task.description}</p>}

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-3">
        {task.tags.map((tag, idx) => (
          <span key={idx} className={`text-xs px-2 py-1 rounded ${tag.color}`}>
            {tag.label}
          </span>
        ))}
      </div>

      {/* Subtasks */}
      {task.subtasks && (
        <div className="space-y-1 mb-3">
          {task.subtasks.map((subtask, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs text-muted-foreground">
              <input type="radio" className="w-3 h-3" />
              <span>{subtask.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Checklist */}
      {task.checklist && (
        <div className="space-y-1 mb-3">
          {task.checklist.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs text-muted-foreground">
              <input type="checkbox" checked={item.completed} className="w-3 h-3" readOnly />
              <span className={item.completed ? "line-through" : ""}>{item.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Attachments */}
      {task.attachments && (
        <div className="flex gap-1 mb-3">
          {Array.from({ length: Math.min(task.attachments, 4) }).map((_, idx) => (
            <div key={idx} className="w-6 h-6 rounded bg-muted flex items-center justify-center text-xs">
              📎
            </div>
          ))}
          {task.attachments > 4 && (
            <div className="w-6 h-6 rounded bg-muted flex items-center justify-center text-xs font-semibold">
              +{task.attachments - 4}
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className="flex items-center gap-1">
          {task.avatars.map((avatar, idx) => (
            <div key={idx} className="w-5 h-5 rounded-full bg-muted flex items-center justify-center text-xs">
              {avatar}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          {task.comments > 0 && (
            <div className="flex items-center gap-1">
              <MessageCircle className="w-3 h-3" />
              <span>{task.comments}</span>
            </div>
          )}
          {task.likes && task.likes > 0 && (
            <div className="flex items-center gap-1">
              <span>❤️</span>
              <span>{task.likes}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
