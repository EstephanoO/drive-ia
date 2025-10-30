"use client";

import { trpc } from "@/src/utils/trpc";
import { useState, useEffect } from "react";

export default function UserList() {
  const orgsQuery = trpc.org.list.useQuery();
  const [selectedOrg, setSelectedOrg] = useState<string | null>(null);

  useEffect(() => {
    if (orgsQuery.data?.length && !selectedOrg) {
      setSelectedOrg(orgsQuery.data[0].id);
    }
  }, [orgsQuery.data, selectedOrg]);

  const membersQuery = trpc.org.members.useQuery(
    { organizationId: selectedOrg! },
    { enabled: !!selectedOrg }
  );

  if (orgsQuery.isLoading) return <p>Cargando organizaciones...</p>;
  if (!orgsQuery.data?.length) return <p>No tienes organizaciones aún.</p>;

  return (
    <div>
      <label className="block mb-2 font-medium">
        Selecciona una organización:
      </label>
      <select
        value={selectedOrg || ""}
        onChange={(e) => setSelectedOrg(e.target.value)}
        className="border rounded-md p-2 mb-4 w-full"
      >
        {orgsQuery.data.map((org) => (
          <option key={org.id} value={org.id}>
            {org.name}
          </option>
        ))}
      </select>

      {membersQuery.isLoading && <p>Cargando miembros...</p>}
      {membersQuery.data && (
        <ul className="divide-y border rounded-md">
          {membersQuery.data.map((m) => (
            <li key={m.id} className="p-3 flex justify-between">
              <div>
                <p className="font-medium">{m.user.name || m.user.email}</p>
                <p className="text-sm text-gray-500">{m.role}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
