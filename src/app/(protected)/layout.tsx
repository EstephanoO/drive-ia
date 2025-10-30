"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { trpc } from "@/src/utils/trpc";
import { useWorkspaceStore } from "@/src/store/use-workspace-store";

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { setOrganization } = useWorkspaceStore();

  // 🔹 Obtener organización
  const { data: org, isLoading: orgLoading } = trpc.organization.getUserOrg.useQuery(undefined, {
    enabled: status === "authenticated",
  });

  // 🔹 Obtener equipos (solo cuando hay organización)
  const { data: teams, isLoading: teamsLoading } = trpc.organization.listTeams.useQuery(
    { organizationId: org?.id ?? "" },
    { enabled: !!org?.id }
  );

  useEffect(() => {
    // Esperar ambas queries antes de decidir
    if (status !== "authenticated" || orgLoading || teamsLoading) return;

    if (!org) {
      console.log("🚫 Usuario no tiene organización");
      router.replace("/onboarding");
      return;
    }

    if (org && teams && teams.length === 0) {
      console.log("⚠️ Usuario tiene organización pero no tiene equipos");
      router.replace("/onboarding");
      return;
    }

    if (org && teams && teams.length > 0) {
      console.log("✅ Usuario tiene todo: organización y equipos");
      setOrganization(org);
    }
  }, [org, orgLoading, teams, teamsLoading, status, router, setOrganization]);

  if (orgLoading || teamsLoading || status === "loading") {
    return <div className="flex justify-center items-center h-screen text-gray-500">Cargando tu espacio...</div>;
  }

  return <>{children}</>;
}
