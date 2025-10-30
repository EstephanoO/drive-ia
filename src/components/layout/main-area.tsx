"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { DetailView } from "./detail-view"
import { projects, meetings, feedItems, teams } from "@/src/lib/team-data"
import { Calendar, Users, TrendingUp, Clock } from "lucide-react"
import type { TeamSection } from "@/src/lib/types"
import { cn } from "@/lib/utils"

interface MainAreaProps {
  teamId: string
  section: TeamSection
  onSelectResult?: (result: any) => void
}

export function MainArea({ teamId, section, onSelectResult }: MainAreaProps) {
  const [selectedItem, setSelectedItem] = useState<any>(null)
  const team = teams.find((t) => t.id === teamId)

  const teamProjects = projects.filter((p) => p.teamId === teamId)
  const teamMeetings = meetings.filter((m) => m.teamId === teamId)
  const teamFeed = feedItems.filter((f) => f.teamId === teamId)

  const handleSelectItem = (item: any) => {
    setSelectedItem(item)
    onSelectResult?.(item)
  }

  if (selectedItem) {
    return (
      <main className="flex-1 overflow-auto p-8">
        <div className="max-w-4xl mx-auto">
          <DetailView item={selectedItem} onBack={() => setSelectedItem(null)} />
        </div>
      </main>
    )
  }

  return (
    <main className="flex-1 overflow-auto p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            {section === "projects" && "Projects"}
            {section === "meetings" && "Meetings"}
            {section === "feed" && "Team Feed"}
            {section === "settings" && "Team Settings"}
          </h2>
          <p className="text-muted-foreground">
            {section === "projects" && "Manage and track your team projects"}
            {section === "meetings" && "Upcoming and past team meetings"}
            {section === "feed" && "Latest updates and announcements"}
            {section === "settings" && "Configure your team settings and preferences"}
          </p>
        </div>

        {/* Projects Section */}
        {section === "projects" && (
          <div className="space-y-4">
            {teamProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {teamProjects.map((project) => (
                  <Card
                    key={project.id}
                    className="p-6 hover:shadow-lg transition-all cursor-pointer hover:border-accent/50 group"
                    onClick={() => handleSelectItem(project)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={cn(
                          "w-10 h-10 rounded-lg flex items-center justify-center text-white bg-gradient-to-br",
                          team?.color,
                        )}
                      >
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <span
                        className={cn(
                          "text-xs font-semibold px-2 py-1 rounded-full",
                          project.status === "active"
                            ? "bg-green-500/15 text-green-700"
                            : "bg-gray-500/15 text-gray-700",
                        )}
                      >
                        {project.status}
                      </span>
                    </div>
                    <h3 className="font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-semibold text-foreground">{project.progress}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className={cn("h-full rounded-full bg-gradient-to-r", team?.color)}
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">No projects yet. Create one to get started.</p>
              </Card>
            )}
          </div>
        )}

        {/* Meetings Section */}
        {section === "meetings" && (
          <div className="space-y-4">
            {teamMeetings.length > 0 ? (
              <div className="space-y-3">
                {teamMeetings.map((meeting) => (
                  <Card
                    key={meeting.id}
                    className="p-6 hover:shadow-lg transition-all cursor-pointer hover:border-accent/50 group"
                    onClick={() => handleSelectItem(meeting)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div
                          className={cn(
                            "w-12 h-12 rounded-lg flex items-center justify-center text-white bg-gradient-to-br flex-shrink-0",
                            team?.color,
                          )}
                        >
                          <Calendar className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground mb-1 group-hover:text-accent transition-colors">
                            {meeting.title}
                          </h3>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {meeting.date.toLocaleDateString()} at{" "}
                              {meeting.date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              {meeting.attendees.length} attendees
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">No meetings scheduled. Schedule one to get started.</p>
              </Card>
            )}
          </div>
        )}

        {/* Feed Section */}
        {section === "feed" && (
          <div className="space-y-4 max-w-2xl">
            {teamFeed.length > 0 ? (
              <div className="space-y-3">
                {teamFeed.map((item) => (
                  <Card
                    key={item.id}
                    className="p-6 hover:shadow-lg transition-all cursor-pointer hover:border-accent/50 group border-l-4"
                    style={{
                      borderLeftColor:
                        item.type === "milestone" ? "#10b981" : item.type === "announcement" ? "#3b82f6" : "#8b5cf6",
                    }}
                    onClick={() => handleSelectItem(item)}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={cn(
                          "w-10 h-10 rounded-lg flex items-center justify-center text-white text-sm font-bold flex-shrink-0",
                          item.type === "milestone"
                            ? "bg-green-500"
                            : item.type === "announcement"
                              ? "bg-blue-500"
                              : "bg-purple-500",
                        )}
                      >
                        {item.type === "milestone" ? "✓" : item.type === "announcement" ? "!" : "•"}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors">
                            {item.title}
                          </h3>
                          <span className="text-xs font-medium text-muted-foreground capitalize">{item.type}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{item.content}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.timestamp.toLocaleDateString()} at{" "}
                          {item.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">No feed items yet. Share updates with your team.</p>
              </Card>
            )}
          </div>
        )}

        {/* Settings Section */}
        {section === "settings" && (
          <div className="space-y-6 max-w-2xl">
            {/* Team Info */}
            <Card className="p-6">
              <h3 className="font-semibold text-foreground mb-4">Team Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Team Name</label>
                  <p className="text-foreground mt-1">{team?.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Description</label>
                  <p className="text-foreground mt-1">{team?.description}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Members</label>
                  <div className="flex gap-2 mt-2">
                    {team?.members.map((member) => (
                      <div
                        key={member.id}
                        className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-semibold text-foreground"
                        title={member.name}
                      >
                        {member.avatar}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {/* Preferences */}
            <Card className="p-6">
              <h3 className="font-semibold text-foreground mb-4">Preferences</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-foreground">Notifications</label>
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-foreground">Public Team</label>
                  <input type="checkbox" className="w-4 h-4" />
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </main>
  )
}
