"use client";

import { TeamSummary } from "./team-summary";
import { TeamFeed } from "./team-feed";
import { TeamSidebar } from "./team-sidebar";

export function TeamHome({ team }: { team: any }) {
  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-indigo-100 p-10">
      {/* Encabezado de métricas */}
      <TeamSummary
        name={team.name}
        members={team.members.length}
        pendingFiles={team.files.length}
        activeTasks={team.tasks.length}
        upcomingMeetings={team.meetings.length}
        newMessages={team.messages.length}
      />

      {/* Cuerpo dividido en feed (izquierda) y sidebar (derecha) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <TeamFeed messages={team.messages} tasks={team.tasks} />
        <TeamSidebar
          meetings={team.meetings}
          files={team.files}
          notifications={team.notifications}
        />
      </div>
    </main>
  );
}
