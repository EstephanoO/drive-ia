"use client";

import { trpc } from "@/src/utils/trpc";

export default function OrganizationList() {
  const orgs = trpc.org.list.useQuery();

  if (orgs.isLoading) return <p>Cargando organizaciones...</p>;
  if (!orgs.data?.length) return <p>No tienes organizaciones aún.</p>;

  return (
    <ul className="divide-y border rounded-md">
      {orgs.data.map((org) => (
        <li key={org.id} className="p-3">
          <div className="font-medium">{org.name}</div>
          <div className="text-sm text-gray-500">
            {org.users.length} miembros
          </div>
        </li>
      ))}
    </ul>
  );
}
