export interface TeamMember {
  id: string
  name: string
  avatar: string
  role: "owner" | "admin" | "member"
}

export interface Team {
  id: string
  name: string
  description: string
  avatar: string
  color: string
  members: TeamMember[]
  createdAt: Date
}

export interface Project {
  id: string
  teamId: string
  name: string
  description: string
  status: "active" | "archived"
  progress: number
}

export interface Meeting {
  id: string
  teamId: string
  title: string
  date: Date
  attendees: string[]
  notes?: string
}

export interface FeedItem {
  id: string
  teamId: string
  type: "update" | "announcement" | "milestone"
  title: string
  content: string
  author: string
  timestamp: Date
}

export type TeamSection = "projects" | "meetings" | "feed" | "settings"
