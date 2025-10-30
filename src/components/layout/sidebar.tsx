// src/components/layout/sidebar.tsx
"use client";

import { useEffect, useState } from "react";
import { ChevronDown, MessageCircle, Calendar, Newspaper, FolderOpen, Home, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { TeamSection } from "@/src/lib/types";
import { trpc } from "@/src/utils/trpc";
import { CreateTeamModal } from "@/src/components/team/create-team-modal";
import { useWorkspaceStore } from "@/src/store/use-workspace-store";
import { useSession } from "next-auth/react";

interface SidebarProps {
  currentTeam: string | null;
  currentSection: TeamSection;
  onTeamChange: (teamId: string) => void;
  onSectionChange: (section: TeamSection) => void;
  onChatToggle: () => void;
}

export function Sidebar({
  currentTeam,
  currentSection,
  onTeamChange,
  onSectionChange,
  onChatToggle,
}: SidebarProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [expandedTeam, setExpandedTeam] = useState<string | null>(currentTeam);

  const { data: session, status } = useSession();
  const { organization, setOrganization } = useWorkspaceStore();

  // Obtener organización
  const { data: org, isLoading: orgLoading } = trpc.organization.getUserOrg.useQuery(undefined, {
    enabled: status === "authenticated",
  });

  // Guardar en store
  useEffect(() => {
    if (org) setOrganization(org);
  }, [org, setOrganization]);

  // Obtener equipos
  const { data: teams, isLoading: teamsLoading } = trpc.organization.listTeams.useQuery(
    { organizationId: organization?.id ?? "" },
    { enabled: !!organization?.id }
  );

  // Secciones para cada team
  const sections: { id: TeamSection; label: string; icon: any }[] = [
    { id: "projects", label: "Proyectos", icon: FolderOpen },
    { id: "meetings", label: "Reuniones", icon: Calendar },
    { id: "feed", label: "Actividad", icon: Newspaper },
  ];

  if (orgLoading) return <div className="p-4 text-gray-500">Cargando tu espacio...</div>;
  if (!organization) return <div className="p-4 text-gray-500">No tienes organización asignada.</div>;

  return (
    <aside
      className={cn(
        "flex flex-col h-screen bg-gray-50 border-r border-gray-200 shadow-md transition-all duration-300",
        isExpanded ? "w-72" : "w-20"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
        {isExpanded && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
              {organization.name.charAt(0).toUpperCase()}
            </div>
            <span className="text-lg font-semibold text-gray-800 truncate">{organization.name}</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-gray-600 hover:bg-gray-200"
        >
          <ChevronDown className={cn("w-4 h-4 transition-transform", !isExpanded && "-rotate-90")} />
        </Button>
      </div>

      {/* Teams List */}
      <nav className="flex-1 overflow-y-auto py-4 space-y-3">
        {teamsLoading && <p className="text-sm text-gray-400 px-4">Cargando equipos...</p>}

        {teams?.map((team) => {
          const isActive = currentTeam === team.id;
          const isTeamExpanded = expandedTeam === team.id && isActive;

          return (
            <div key={team.id} className="px-2">
              <button
                onClick={() => {
                  onTeamChange(team.id);
                  setExpandedTeam(isTeamExpanded ? null : team.id);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                  isActive ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100 text-gray-700"
                )}
              >
                <div
                  className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm",
                    isActive ? "bg-blue-600 text-white" : "bg-gray-300 text-gray-700"
                  )}
                >
                  {team.name.charAt(0).toUpperCase()}
                </div>
                {isExpanded && <span className="truncate">{team.name}</span>}
                {isExpanded && <ChevronDown className={cn("w-4 h-4 ml-auto", isTeamExpanded && "rotate-180")} />}
              </button>

              {/* Sections */}
              {isTeamExpanded && isExpanded && (
                <div className="ml-5 mt-2 space-y-1 border-l border-gray-200 pl-3">
                  {sections.map((section) => {
                    const Icon = section.icon;
                    const isSectionActive = currentSection === section.id;
                    return (
                      <button
                        key={section.id}
                        onClick={() => onSectionChange(section.id)}
                        className={cn(
                          "w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-sm transition-colors",
                          isSectionActive
                            ? "bg-blue-50 text-blue-600 font-medium"
                            : "text-gray-600 hover:bg-gray-100 hover:text-gray-800"
                        )}
                      >
                        <Icon className="w-4 h-4" />
                        {section.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="border-t border-gray-200 p-3 space-y-2">
        {organization.id && <CreateTeamModal organizationId={organization.id} />}
        <Button
          onClick={onChatToggle}
          size={isExpanded ? "default" : "icon"}
          className="w-full justify-start gap-2 bg-blue-600 hover:bg-blue-700 text-white"
        >
          <MessageCircle className="w-4 h-4" />
          {isExpanded && <span className="text-sm">Chat Global</span>}
        </Button>
      </div>
    </aside>
  );
}
