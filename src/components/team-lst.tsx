"use client";

import { trpc } from "@/src/utils/trpc";
import { useState, useEffect } from "react";

export default function TeamList() {
  const orgsQuery = trpc.org.list.useQuery();
  const [selectedOrg, setSelectedOrg] = useState<string | null>(null);

  useEffect(() => {
    if (orgsQuery.data?.length && !selectedOrg) {
      setSelectedOrg(orgsQuery.data[0].id);
    }
  }, [orgsQuery.data, selectedOrg]);

  const teamsQuery = trpc.org.listTeams.useQuery(
    { organizationId: selectedOrg! },
    { enabled: !!selectedOrg }
  );

  const [teamName, setTeamName] = useState("");
  const utils = trpc.useUtils();
  const createTeam = trpc.org.createTeam.useMutation({
    onSuccess: () => {
      setTeamName("");
      utils.org.listTeams.invalidate({ organizationId: selectedOrg! });
    },
  });

  return (
    <div>
      <label className="block mb-2 font-medium">Selecciona organización:</label>
      <select
        value={selectedOrg || ""}
        onChange={(e) => setSelectedOrg(e.target.value)}
        className="border rounded-md p-2 mb-4 w-full"
      >
        {orgsQuery.data?.map((org) => (
          <option key={org.id} value={org.id}>
            {org.name}
          </option>
        ))}
      </select>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!selectedOrg) return;
          createTeam.mutate({ organizationId: selectedOrg, name: teamName });
        }}
        className="flex gap-2 mb-4"
      >
        <input
          type="text"
          placeholder="Nombre del equipo"
          value={teamName}
          onChange={(e) => setTeamName(e.target.value)}
          className="border rounded-md p-2 flex-1"
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-4 rounded hover:bg-green-700"
        >
          Crear
        </button>
      </form>

      {teamsQuery.isLoading && <p>Cargando equipos...</p>}
      {teamsQuery.data && (
        <ul className="divide-y border rounded-md">
          {teamsQuery.data.map((team) => (
            <li key={team.id} className="p-3">
              <div className="font-medium">{team.name}</div>
              <div className="text-sm text-gray-500">
                {team.members.length} miembros
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
