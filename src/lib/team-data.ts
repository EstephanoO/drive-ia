import type { Team, Project, Meeting, FeedItem } from "./types"

export const teams: Team[] = [
  {
    id: "team-1",
    name: "Product",
    description: "Main product development",
    avatar: "P",
    color: "from-blue-500 to-cyan-500",
    members: [
      { id: "m1", name: "Alice Johnson", avatar: "AJ", role: "owner" },
      { id: "m2", name: "Bob Smith", avatar: "BS", role: "admin" },
      { id: "m3", name: "Carol White", avatar: "CW", role: "member" },
    ],
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "team-2",
    name: "Design",
    description: "Design and UX team",
    avatar: "D",
    color: "from-purple-500 to-pink-500",
    members: [
      { id: "m4", name: "Diana Prince", avatar: "DP", role: "owner" },
      { id: "m5", name: "Eve Martinez", avatar: "EM", role: "member" },
    ],
    createdAt: new Date("2024-02-01"),
  },
  {
    id: "team-3",
    name: "Engineering",
    description: "Backend and infrastructure",
    avatar: "E",
    color: "from-green-500 to-emerald-500",
    members: [
      { id: "m6", name: "Frank Chen", avatar: "FC", role: "owner" },
      { id: "m7", name: "Grace Lee", avatar: "GL", role: "admin" },
      { id: "m8", name: "Henry Brown", avatar: "HB", role: "member" },
    ],
    createdAt: new Date("2024-01-20"),
  },
]

export const projects: Project[] = [
  {
    id: "proj-1",
    teamId: "team-1",
    name: "Mobile App v2",
    description: "Complete redesign of mobile experience",
    status: "active",
    progress: 65,
  },
  {
    id: "proj-2",
    teamId: "team-1",
    name: "API Optimization",
    description: "Performance improvements",
    status: "active",
    progress: 40,
  },
  {
    id: "proj-3",
    teamId: "team-2",
    name: "Design System",
    description: "Unified design language",
    status: "active",
    progress: 85,
  },
  {
    id: "proj-4",
    teamId: "team-3",
    name: "Database Migration",
    description: "Move to new infrastructure",
    status: "active",
    progress: 30,
  },
]

export const meetings: Meeting[] = [
  {
    id: "meet-1",
    teamId: "team-1",
    title: "Sprint Planning",
    date: new Date("2024-10-25T10:00:00"),
    attendees: ["m1", "m2", "m3"],
    notes: "Discussed Q4 roadmap",
  },
  {
    id: "meet-2",
    teamId: "team-2",
    title: "Design Review",
    date: new Date("2024-10-26T14:00:00"),
    attendees: ["m4", "m5"],
    notes: "Reviewed new components",
  },
]

export const feedItems: FeedItem[] = [
  {
    id: "feed-1",
    teamId: "team-1",
    type: "milestone",
    title: "Mobile App v2 Beta Released",
    content: "The new mobile app is now available for beta testing",
    author: "m1",
    timestamp: new Date("2024-10-24T15:30:00"),
  },
  {
    id: "feed-2",
    teamId: "team-1",
    type: "update",
    title: "API Performance Improved by 40%",
    content: "Latest optimization round completed successfully",
    author: "m2",
    timestamp: new Date("2024-10-23T10:15:00"),
  },
  {
    id: "feed-3",
    teamId: "team-2",
    type: "announcement",
    title: "New Design System Components Available",
    content: "Check out the latest additions to our design system",
    author: "m4",
    timestamp: new Date("2024-10-22T09:00:00"),
  },
]
