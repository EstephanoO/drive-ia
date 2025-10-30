"use client"

import { useState, useRef, useEffect } from "react"
import { X, Send, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AIMessage } from "./ai-message"
import { teams } from "@/src/lib/team-data"
import type { TeamSection } from "@/src/lib/types"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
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
}

interface AIChatProps {
  isOpen: boolean
  onClose: () => void
  currentTeam: string
  onNavigate?: (teamId: string, section: TeamSection) => void
  onSelectResult?: (result: any) => void
}

export function AIChat({ isOpen, onClose, currentTeam, onNavigate, onSelectResult }: AIChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hola! Soy tu asistente IA global. Puedo ayudarte a navegar entre tus equipos, buscar proyectos, reuniones y actualizaciones. ¿En qué puedo ayudarte?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const parseAIResponse = (content: string) => {
    try {
      const parsed = JSON.parse(content)
      return parsed
    } catch {
      return { type: "info", content }
    }
  }

  const handleSend = async () => {
    if (!input.trim()) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: messages.map((m) => ({ role: m.role, content: m.content })),
          context: {
            currentTeam,
            availableTeams: teams.map((t) => ({ id: t.id, name: t.name })),
          },
        }),
      })

      const data = await response.json()
      const parsed = parseAIResponse(data.content)

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: parsed.content || data.content,
        timestamp: new Date(),
      }

      if (parsed.type === "navigation" && parsed.targetTeam) {
        assistantMessage.metadata = {
          type: "navigation",
          targetTeam: parsed.targetTeam,
          targetSection: parsed.targetSection || "projects",
        }
        if (onNavigate) {
          setTimeout(() => onNavigate(parsed.targetTeam, parsed.targetSection || "projects"), 500)
        }
      } else if (parsed.type === "results" && parsed.results) {
        assistantMessage.metadata = {
          type: "results",
          results: parsed.results,
        }
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("Chat error:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Disculpa, hubo un error. Por favor intenta de nuevo.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/50 z-40 transition-opacity" onClick={onClose} />

      {/* Chat Panel */}
      <Card className="fixed bottom-0 right-0 w-96 h-[600px] rounded-none rounded-tl-lg shadow-2xl z-50 flex flex-col border-l border-t border-border bg-card">
        {/* Header */}
        <div className="flex items-center justify-between h-14 px-4 border-b border-border">
          <div>
            <h3 className="font-semibold text-foreground">Global AI Chat</h3>
            <p className="text-xs text-muted-foreground">Interact across teams</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <AIMessage
              key={message.id}
              content={message.content}
              role={message.role}
              metadata={message.metadata}
              onNavigate={onNavigate}
              onSelectResult={onSelectResult}
            />
          ))}
          {isLoading && (
            <div className="flex gap-3">
              <div className="bg-muted text-foreground px-4 py-2 rounded-lg text-sm rounded-bl-none">
                <Loader2 className="w-4 h-4 animate-spin" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t border-border p-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask about teams..."
              className="flex-1 px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <Button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              size="icon"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>
    </>
  )
}
