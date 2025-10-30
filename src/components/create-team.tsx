"use client";

import { useState } from "react";
import { trpc } from "@/src/utils/trpc";

export default function CreateTeamForm({ organizationId }: { organizationId: string }) {
  const [name, setName] = useState("");
  const utils = trpc.useUtils();

  const mutation = trpc.team.create.useMutation({
    onSuccess: () => {
      setName("");
      utils.team.list.invalidate({ organizationId });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({ name, organizationId });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-4 w-full max-w-md">
      <h2 className="text-lg font-semibold mb-3">Crear equipo</h2>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nombre del equipo"
        className="w-full border p-2 rounded mb-3"
      />
      <button
        type="submit"
        disabled={mutation.isLoading}
        className="bg-green-600 text-white w-full py-2 rounded hover:bg-green-700"
      >
        {mutation.isLoading ? "Creando..." : "Crear equipo"}
      </button>
      {mutation.error && <p className="text-red-500 mt-2">{mutation.error.message}</p>}
    </form>
  );
}
