"use client"

import { cn } from "@/lib/utils"
import { Search, Bell, Upload, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { signOut } from "next-auth/react"
import type { TeamSection } from "@/src/lib/types"
import { teams } from "@/src/lib/team-data"
import { useState } from "react"

interface TopbarProps {
  teamId: string
  section: TeamSection
}

export function Topbar({ teamId, section }: TopbarProps) {
  const team = teams.find((t) => t.id === teamId)
  const sectionNames: Record<TeamSection, string> = {
    projects: "Projects",
    meetings: "Meetings",
    feed: "Feed",
    settings: "Settings",
  }

  // 🔔 Simulamos notificaciones
  const notifications = [
    {
      id: 1,
      title: "Nuevo miembro agregado",
      description: "Juan Pérez se unió al equipo Product.",
      time: "Hace 2h",
    },
    {
      id: 2,
      title: "Reunión programada",
      description: "Sprint Review - mañana a las 10:00 AM",
      time: "Hace 5h",
    },
    {
      id: 3,
      title: "Tarea completada",
      description: "API Optimization llegó al 100%.",
      time: "Hace 1d",
    },
  ]

  const [file, setFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)

  const handleFileUpload = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) return alert("Selecciona un archivo antes de subirlo.")
    setIsUploading(true)
    // 🔧 Aquí puedes integrar tu lógica TRPC / S3 / backend real
    await new Promise((r) => setTimeout(r, 1500))
    alert(`Archivo "${file.name}" subido correctamente ✅`)
    setFile(null)
    setIsUploading(false)
  }

  return (
    <div className="flex items-center justify-between h-16 px-6 border-b border-border bg-card">
      {/* Left: Team & Section Title */}
      <div className="flex items-center gap-4">
        {team && (
          <>
            <div
              className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold text-white bg-gradient-to-br",
                team.color,
              )}
            >
              {team.avatar}
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{team.name}</p>
              <h1 className="text-lg font-semibold text-foreground">{sectionNames[section]}</h1>
            </div>
          </>
        )}
      </div>

      {/* Center: Search */}
      <div className="flex-1 max-w-md mx-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search in team..."
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-muted border border-border text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* 🔔 Dropdown de notificaciones */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
              <Bell className="w-5 h-5" />
              {notifications.length > 0 && (
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500" />
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notificaciones</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {notifications.length === 0 ? (
              <div className="p-4 text-sm text-muted-foreground text-center">No hay notificaciones</div>
            ) : (
              <div className="max-h-72 overflow-y-auto">
                {notifications.map((n) => (
                  <DropdownMenuItem key={n.id} className="flex flex-col items-start gap-1 py-2 px-3">
                    <p className="text-sm font-medium">{n.title}</p>
                    <p className="text-xs text-muted-foreground">{n.description}</p>
                    <span className="text-[10px] text-muted-foreground mt-1">{n.time}</span>
                  </DropdownMenuItem>
                ))}
              </div>
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* ⬆️ Subir archivo */}
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
              <Upload className="w-5 h-5" />
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Subir archivo</DialogTitle>
              <DialogDescription>
                Selecciona un archivo desde tu computadora para subirlo al sistema.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleFileUpload} className="flex flex-col gap-4 mt-4">
              <input
                type="file"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="border p-2 rounded text-sm"
              />
              <Button type="submit" disabled={isUploading}>
                {isUploading ? "Subiendo..." : "Subir archivo"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>

        {/* 👤 Usuario */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
              <User className="w-5 h-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuLabel>Mi cuenta</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => (window.location.href = "/profile")}>Ver perfil</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => signOut({ callbackUrl: "/" })}
              className="text-red-600 focus:text-red-600"
            >
              Cerrar sesión
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
