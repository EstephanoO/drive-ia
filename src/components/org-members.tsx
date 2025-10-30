"use client";

import { trpc } from "@/src/utils/trpc";
import InviteUserForm from "./invite-user";

export default function OrganizationMembers({ organizationId }: { organizationId: string }) {
  const { data, isLoading, error } = trpc.org.members.useQuery({ organizationId });

  if (isLoading) return <p>Cargando miembros...</p>;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-3">Miembros de la organización</h3>
        {data?.length ? (
          <ul className="divide-y rounded-md border">
            {data.map((member) => (
              <li key={member.id} className="p-3 flex justify-between items-center">
                <div>
                  <p className="font-medium">{member.user.name || member.user.email}</p>
                  <p className="text-sm text-gray-500">{member.user.email}</p>
                </div>
                <span className="text-sm text-gray-700 bg-gray-100 px-3 py-1 rounded-md">
                  {member.role}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">Aún no hay miembros en esta organización.</p>
        )}
      </div>

      <InviteUserForm organizationId={organizationId} />
    </div>
  );
}
