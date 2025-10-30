"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Search, MoreVertical, Filter, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trpc } from "@/src/utils/trpc";
import { KanbanBoard } from "./kanban-board";
import { Skeleton } from "@/components/ui/skeleton";

export function TeamMainContent() {
  const { id } = useParams();
  const [selectedView, setSelectedView] = useState("overview");
  const [selectedMode, setSelectedMode] = useState("Kanban");

  const views = ["Overview", "Tasks", "Timeline", "Files", "Activity"];
  const viewModes = ["Kanban", "Table", "List View"];

  // 🔹 Obtener datos del equipo
  const teamQuery = trpc.team.getTeamSummary.useQuery({ teamId: id as string });

  const team = teamQuery.data;

  if (teamQuery.isLoading)
    return (
      <div className="flex-1 p-10">
        <Skeleton className="h-8 w-64 mb-6" />
        <Skeleton className="h-6 w-32 mb-4" />
        <Skeleton className="h-96 w-full" />
      </div>
    );

  if (!team) return <div className="p-10">No se encontró el equipo.</div>;

  return (
    <div className="flex-1 flex flex-col bg-background border-l border-border">
      {/* 🔹 Header principal */}
      <div className="border-b border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white text-sm font-bold">
              {team.name.charAt(0).toUpperCase()}
            </div>
            <h1 className="text-2xl font-bold text-foreground">{team.name}</h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => alert("AI Assistant coming soon ✨")}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
              title="Open AI Assistant"
            >
              <Sparkles className="w-5 h-5 text-blue-500" />
            </button>
            <button className="p-2 hover:bg-muted rounded-lg transition-colors">
              <Search className="w-5 h-5 text-foreground" />
            </button>
            <button className="p-2 hover:bg-muted rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>

        {/* 🔸 Breadcrumb (ejemplo) */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <span>🏢 {team.organization.name}</span>
          <span>/</span>
          <span>👥 {team.name}</span>
        </div>

        {/* 🔸 Tabs de vista */}
        <div className="flex gap-6 border-b border-border -mx-6 px-6">
          {views.map((view) => (
            <button
              key={view}
              onClick={() => setSelectedView(view.toLowerCase())}
              className={`py-3 px-1 text-sm font-medium transition-colors border-b-2 ${selectedView === view.toLowerCase()
                  ? "border-blue-500 text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
            >
              {view}
            </button>
          ))}
        </div>
      </div>

      {/* 🔹 Selector de modo de vista */}
      {selectedView === "tasks" && (
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div className="flex gap-2">
            {viewModes.map((mode) => (
              <button
                key={mode}
                onClick={() => setSelectedMode(mode)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${selectedMode === mode
                    ? "bg-blue-500 text-white"
                    : "bg-muted text-foreground hover:bg-muted/80"
                  }`}
              >
                {mode === "Kanban" && "📊"} {mode === "Table" && "📋"}{" "}
                {mode === "List View" && "📝"} {mode}
              </button>
            ))}
          </div>
          <Button variant="ghost" className="flex items-center gap-2 text-sm">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
        </div>
      )}

      {/* 🔹 Contenido dinámico */}
      <div className="flex-1 overflow-auto p-6">
        {selectedView === "overview" && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold">Resumen general</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <StatCard title="Miembros" value={team.members.length} />
              <StatCard title="Tareas activas" value={team.tasks.length} />
              <StatCard title="Archivos" value={team.files.length} />
              <StatCard title="Reuniones" value={team.meetings.length} />
              <StatCard title="Mensajes" value={team.messages.length} />
            </div>
          </div>
        )}

        {selectedView === "tasks" && (
          <>
            {selectedMode === "Kanban" && <KanbanBoard teamId={team.id} />}
            {selectedMode === "Table" && (
              <div className="text-center text-muted-foreground py-12">
                Table view coming soon
              </div>
            )}
            {selectedMode === "List View" && (
              <div className="text-center text-muted-foreground py-12">
                List view coming soon
              </div>
            )}
          </>
        )}

        {selectedView === "files" && (
          <div className="text-center text-muted-foreground py-12">
            Files view coming soon
          </div>
        )}

        {selectedView === "timeline" && (
          <div className="text-center text-muted-foreground py-12">
            Timeline view coming soon
          </div>
        )}

        {selectedView === "activity" && (
          <div className="text-center text-muted-foreground py-12">
            Activity feed coming soon
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------------------- */
/* 🔹 Tarjeta de estadística simple */
/* ---------------------------- */
function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <div className="p-4 rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition">
      <h3 className="text-sm text-gray-500">{title}</h3>
      <p className="text-xl font-semibold text-gray-800 mt-1">{value}</p>
    </div>
  );
}
