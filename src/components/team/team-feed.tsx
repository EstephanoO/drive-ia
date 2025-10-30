"use client";

import { Card, CardContent } from "@/components/ui/card";

export function TeamFeed({ messages, tasks }: any) {
  return (
    <Card className="lg:col-span-2 rounded-2xl border border-gray-200 shadow-md">
      <CardContent className="p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">📰 Actividad reciente</h2>
        <ul className="space-y-3">
          {[
            ...tasks.map((t: any) => `Tarea: ${t.title}`),
            ...messages.map((m: any) => `Mensaje: ${m.content}`),
          ].map((item: string, i: number) => (
            <li key={i} className="p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition">
              {item}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
