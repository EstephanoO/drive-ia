"use client";

import { Card, CardContent } from "@/components/ui/card";

export function TeamSidebar({ meetings, files, notifications }: any) {
  return (
    <div className="space-y-6">
      <Card className="rounded-2xl border border-gray-200 shadow-md">
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-3 text-gray-800">📅 Próximas reuniones</h2>
          <ul className="space-y-2">
            {meetings.map((m: any) => (
              <li key={m.id} className="p-2 rounded-lg bg-gray-50 hover:bg-gray-100">
                {new Date(m.date).toLocaleDateString()} - {m.title}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border border-gray-200 shadow-md">
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-3 text-gray-800">📂 Archivos pendientes</h2>
          <ul className="space-y-2">
            {files.map((f: any) => (
              <li key={f.id} className="p-2 rounded-lg bg-gray-50 hover:bg-gray-100">
                {f.name}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border border-gray-200 shadow-md">
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-3 text-gray-800">🔔 Notificaciones</h2>
          <ul className="space-y-2">
            {notifications.map((n: any) => (
              <li
                key={n.id}
                className={`p-2 rounded-lg ${n.read ? "bg-gray-100" : "bg-yellow-100"} hover:bg-gray-200`}
              >
                {n.message}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
