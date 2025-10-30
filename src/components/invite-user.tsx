"use client";

import { useState } from "react";
import { trpc } from "@/src/utils/trpc";

export default function InviteUserForm({ organizationId }: { organizationId: string }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("MEMBER");
  const utils = trpc.useUtils();

  const mutation = trpc.org.addMember.useMutation({
    onSuccess: () => {
      setEmail("");
      setRole("MEMBER");
      utils.org.members.invalidate({ organizationId });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({ organizationId, email, role });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-4 w-full max-w-md">
      <h2 className="text-lg font-semibold mb-3">Invitar usuario</h2>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Correo del usuario"
        className="w-full border p-2 rounded mb-3"
      />
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="w-full border p-2 rounded mb-3"
      >
        <option value="OWNER">Owner</option>
        <option value="ADMIN">Admin</option>
        <option value="MEMBER">Member</option>
      </select>
      <button
        type="submit"
        disabled={mutation.isLoading}
        className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
      >
        {mutation.isLoading ? "Enviando invitación..." : "Invitar"}
      </button>
      {mutation.error && <p className="text-red-500 mt-2">{mutation.error.message}</p>}
    </form>
  );
}
