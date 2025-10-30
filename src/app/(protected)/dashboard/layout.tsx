"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/src/components/layout/sidebar"
import { Topbar } from "@/src/components/layout/topbar"
import { AIChat } from "@/src/components/ai/ai-chat"
import type { TeamSection } from "@/src/lib/types"
import { TeamSidebarModern } from "@/src/components/layout/team-sidebar-modern"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [currentTeam, setCurrentTeam] = useState<string | null>(null)
  const [currentSection, setCurrentSection] = useState<TeamSection>("projects")

  const handleTeamChange = (teamId: string) => {
    setCurrentTeam(teamId)
    router.push(`/dashboard/team/${teamId}`)
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}

      <TeamSidebarModern />

      {/* Main layout area */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar teamId={currentTeam ?? ""} section={currentSection} />
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>

      {/* Floating AI Chat */}
      <AIChat
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        currentTeam={currentTeam ?? ""}
        onNavigate={(teamId, section) => {
          setCurrentTeam(teamId)
          setCurrentSection(section)
          router.push(`/dashboard/team/${teamId}`)
        }}
      />
    </div>
  )
}
