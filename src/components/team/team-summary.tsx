"use client";

import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, FileText, Calendar, MessageSquare } from "lucide-react";

export function TeamSummary({ name, members, pendingFiles, activeTasks, upcomingMeetings, newMessages }: any) {
  const summary = [
    { icon: CheckCircle, label: "Tareas activas", value: activeTasks },
    { icon: FileText, label: "Archivos pendientes", value: pendingFiles },
    { icon: Calendar, label: "Reuniones próximas", value: upcomingMeetings },
    { icon: MessageSquare, label: "Nuevos mensajes", value: newMessages },
  ];

  return (
    <header className="flex flex-col sm:flex-row items-center justify-between mb-10">
      <div>
        <h1 className="text-3xl font-bold text-indigo-800">{name}</h1>
        <p className="text-gray-600">{members} miembros en el equipo</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mt-6 sm:mt-0">
        {summary.map(({ icon: Icon, label, value }) => (
          <Card key={label} className="p-5 rounded-2xl border border-gray-200 shadow-md">
            <CardContent className="flex items-center gap-4">
              <div className="p-3 bg-indigo-100 text-indigo-700 rounded-xl">
                <Icon size={24} />
              </div>
              <div>
                <p className="text-gray-600 text-sm">{label}</p>
                <p className="text-2xl font-bold text-gray-900">{value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </header>
  );
}
