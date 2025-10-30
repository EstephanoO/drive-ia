
"use client"

import { Plus, MoreVertical } from "lucide-react"
import { TaskCard } from "./task-card"

export function KanbanBoard() {
  const columns = [
    {
      id: "new-request",
      title: "New Request",
      count: 6,
      color: "bg-red-500",
      tasks: [
        {
          id: 1,
          title: 'Pages "About" and "Careers"',
          description: "All the details are in the file. I'm sure it will turn out cool!",
          tags: [
            { label: "Website", color: "bg-blue-100 text-blue-700" },
            { label: "Design", color: "bg-green-100 text-green-700" },
          ],
          subtasks: [
            { label: "About", completed: false },
            { label: "Careers", completed: false },
          ],
          avatars: ["👤", "👥"],
          comments: 0,
        },
        {
          id: 2,
          title: "Presentation for Dribble",
          description: "Approved the design of the iOS app, let's make a presentation.",
          tags: [
            { label: "Dribble", color: "bg-pink-100 text-pink-700" },
            { label: "Design", color: "bg-green-100 text-green-700" },
          ],
          avatars: ["👤", "👥"],
          comments: 2,
          attachments: 8,
        },
        {
          id: 3,
          title: "Home page bugs fixes",
          description: "I found several mistakes. Made a list, attached it below",
          tags: [
            { label: "Website", color: "bg-blue-100 text-blue-700" },
            { label: "Frontend", color: "bg-purple-100 text-purple-700" },
          ],
          avatars: ["👤", "👥"],
          comments: 0,
        },
      ],
    },
    {
      id: "in-progress",
      title: "In Progress",
      count: 2,
      color: "bg-orange-500",
      tasks: [
        {
          id: 4,
          title: "Planning meeting for the second version of the app",
          description: "We need to make a page for a special offer for the most loyal customers",
          tags: [
            { label: "App", color: "bg-orange-100 text-orange-700" },
            { label: "Planning", color: "bg-gray-100 text-gray-700" },
          ],
          avatars: ["👤"],
          comments: 1,
          checklist: [
            { label: "Approved budget", completed: true },
            { label: "Initial design review", completed: false },
            { label: "First design concept", completed: false },
            { label: "Second design concept", completed: false },
          ],
        },
        {
          id: 5,
          title: "Secret Marketing Page",
          description: "We need to make a page for a special offer for the most loyal customers",
          tags: [
            { label: "Website", color: "bg-blue-100 text-blue-700" },
            { label: "Design", color: "bg-green-100 text-green-700" },
          ],
          avatars: ["👤", "👥"],
          comments: 0,
        },
      ],
    },
    {
      id: "complete",
      title: "Complete",
      count: 7,
      color: "bg-green-500",
      tasks: [
        {
          id: 6,
          title: "Second design concept",
          description: "Let's do the exact opposite of the first concept. Light theme, minimalism and lightness.",
          tags: [
            { label: "Website", color: "bg-blue-100 text-blue-700" },
            { label: "Design", color: "bg-green-100 text-green-700" },
          ],
          avatars: ["👤", "👥"],
          comments: 18,
          likes: 2,
        },
        {
          id: 7,
          title: "Do competitor research",
          description: "You need to research competitors and identify weaknesses each of them",
          tags: [
            { label: "Website", color: "bg-blue-100 text-blue-700" },
            { label: "Research", color: "bg-orange-100 text-orange-700" },
          ],
          avatars: ["👤", "👥"],
          comments: 3,
          likes: 2,
        },
        {
          id: 8,
          title: "First design concept",
          description: "Let's try a dark theme and bright colors for accents.",
          tags: [
            { label: "Website", color: "bg-blue-100 text-blue-700" },
            { label: "Design", color: "bg-green-100 text-green-700" },
          ],
          avatars: ["👤", "👥"],
          comments: 18,
          likes: 2,
        },
        {
          id: 9,
          title: "Let's discuss the tasks and plan the timeline",
          description: "",
          tags: [
            { label: "Website", color: "bg-blue-100 text-blue-700" },
            { label: "Planning", color: "bg-gray-100 text-gray-700" },
          ],
          avatars: ["👤", "👥"],
          comments: 0,
        },
      ],
    },
  ]

  return (
    <div className="flex gap-6 overflow-x-auto pb-4">
      {columns.map((column) => (
        <div key={column.id} className="flex-shrink-0 w-96">
          {/* Column Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${column.color}`} />
              <h2 className="font-semibold text-foreground">
                {column.title} <span className="text-muted-foreground">{column.count}</span>
              </h2>
            </div>
            <button className="p-1 hover:bg-muted rounded transition-colors">
              <MoreVertical className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>

          {/* Tasks */}
          <div className="space-y-3">
            {column.tasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>

          {/* Add Task Button */}
          <button className="w-full mt-4 py-3 rounded-lg border-2 border-dashed border-border hover:border-muted-foreground transition-colors flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground">
            <Plus className="w-5 h-5" />
            <span>Add Task</span>
          </button>
        </div>
      ))}
    </div>
  )
}
