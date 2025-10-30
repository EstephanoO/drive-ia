"use client";

import { trpc } from "@/src/utils/trpc";
import { useState } from "react";

export default function CreateOrganizationForm() {
  const [name, setName] = useState("");
  const utils = trpc.useUtils();
  const mutation = trpc.org.create.useMutation({
    onSuccess: () => {
      setName("");
      utils.org.list.invalidate();
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        mutation.mutate({ name });
      }}
      className="flex gap-3"
    >
      <input
        type="text"
        placeholder="Nombre de la organización"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="flex-1 border p-2 rounded"
      />
      <button
        type="submit"
        disabled={mutation.isLoading}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        {mutation.isLoading ? "Creando..." : "Crear"}
      </button>
    </form>
  );
}
