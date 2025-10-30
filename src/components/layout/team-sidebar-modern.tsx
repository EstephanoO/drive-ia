"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { ChevronDown, MessageCircle, Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { trpc } from "@/src/utils/trpc";
import { CreateTeamModal } from "@/src/components/team/create-team-modal";
import { useWorkspaceStore } from "@/src/store/use-workspace-store";

export function TeamSidebarModern() {
  const [expandedSections, setExpandedSections] = useState({
    favorites: true,
    teams: true,
    spaces: true,
  });

  const [search, setSearch] = useState("");
  const router = useRouter();

  const { data: session, status } = useSession();
  const { organization, setOrganization } = useWorkspaceStore();

  // Obtener organización del usuario
  const { data: org } = trpc.organization.getUserOrg.useQuery(undefined, {
    enabled: status === "authenticated",
  });

  // Guardar organización en store global
  useEffect(() => {
    if (org) setOrganization(org);
  }, [org, setOrganization]);

  // Obtener equipos de la organización
  const { data: teams, isLoading: teamsLoading } = trpc.organization.listTeams.useQuery(
    { organizationId: organization?.id ?? "" },
    { enabled: !!organization?.id }
  );

  // Mock inicial para favoritos y espacios
  const favorites = [
    { id: "fav1", name: "Dashboard General", icon: "✨" },
    { id: "fav2", name: "Design Sprint", icon: "🎨" },
  ];

  const spaces = [
    { id: "space1", name: "Brainstorm", icon: "💡" },
    { id: "space2", name: "Templates", icon: "📋" },
  ];

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleTeamClick = (teamId: string) => {
    router.push(`/team/${teamId}`);
  };

  if (status === "loading") return <div className="p-4 text-gray-500">Cargando...</div>;
  if (!organization)
    return <div className="p-4 text-gray-500">No tienes organización asignada.</div>;

  return (
    <aside className="w-64 h-screen bg-gray-50 border-r border-gray-200 flex flex-col">
      {/* 🔍 Header con búsqueda */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-2 text-gray-700">
          <div className="w-8 h-8 rounded-md bg-blue-600 text-white flex items-center justify-center font-semibold">
            {organization.name.charAt(0).toUpperCase()}
          </div>
          <span className="text-sm font-medium truncate">{organization.name}</span>
        </div>
      </div>

      {/* 🧭 Contenido scrollable */}
      <div className="flex-1 overflow-y-auto py-3">
        {/* ⭐ Favoritos */}
        <SidebarSection
          title="Favoritos"
          section="favorites"
          expanded={expandedSections.favorites}
          onToggle={toggleSection}
        >
          {favorites.map((fav) => (
            <SidebarItem
              key={fav.id}
              label={fav.name}
              icon={fav.icon}
              onClick={() => console.log("Abrir favorito:", fav.name)}
            />
          ))}
        </SidebarSection>

        {/* 👥 Equipos */}
        <SidebarSection
          title="Equipos"
          section="teams"
          expanded={expandedSections.teams}
          onToggle={toggleSection}
        >
          {teamsLoading ? (
            <p className="text-xs text-gray-400 px-3 py-1">Cargando equipos...</p>
          ) : (
            teams?.map((team) => (
              <SidebarItem
                key={team.id}
                label={team.name}
                icon="👥"
                badge={team.members?.length || 0}
                onClick={() => handleTeamClick(team.id)}
              />
            ))
          )}
        </SidebarSection>

        {/* 💼 Espacios */}
        <SidebarSection
          title="Espacios"
          section="spaces"
          expanded={expandedSections.spaces}
          onToggle={toggleSection}
        >
          {spaces.map((space) => (
            <SidebarItem
              key={space.id}
              label={space.name}
              icon={space.icon}
              onClick={() => console.log("Abrir espacio:", space.name)}
            />
          ))}
        </SidebarSection>
      </div>

      {/* ⚙️ Acciones inferiores */}
      <div className="border-t border-gray-200 p-3 space-y-2">
        {organization.id && <CreateTeamModal organizationId={organization.id} />}
        <Button
          onClick={() => console.log("Chat global")}
          className="w-full justify-start gap-2 bg-blue-600 hover:bg-blue-700 text-white"
        >
          <MessageCircle className="w-4 h-4" />
          Chat Global
        </Button>
      </div>
    </aside>
  );
}

/* ---------------------------------------------- */
/* 🔹 Subcomponentes auxiliares */
/* ---------------------------------------------- */

function SidebarSection({
  title,
  section,
  expanded,
  onToggle,
  children,
}: {
  title: string;
  section: keyof any;
  expanded: boolean;
  onToggle: (s: any) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-gray-200 px-3 py-3">
      <button
        onClick={() => onToggle(section)}
        className="w-full flex items-center justify-between text-xs font-semibold text-gray-500 uppercase tracking-wider"
      >
        <span>{title}</span>
        <ChevronDown
          className={cn(
            "w-4 h-4 transition-transform text-gray-500",
            expanded ? "rotate-0" : "-rotate-90"
          )}
        />
      </button>
      {expanded && <div className="mt-2 space-y-1">{children}</div>}
    </div>
  );
}

function SidebarItem({
  label,
  icon,
  badge,
  onClick,
}: {
  label: string;
  icon: string;
  badge?: number;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors"
    >
      <div className="flex items-center gap-3">
        <span className="text-lg">{icon}</span>
        <span>{label}</span>
      </div>
      {badge ? (
        <span className="text-xs bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center">
          {badge}
        </span>
      ) : null}
    </button>
  );
}
