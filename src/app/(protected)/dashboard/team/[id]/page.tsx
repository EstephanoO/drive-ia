"use client";

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { TeamHome } from "@/src/components/team/team-home";
import { trpc } from "@/src/utils/trpc";
import { TeamMainContent } from "@/src/components/layout/team-main-content";

export default function TeamPage() {
  const { id } = useParams();
  const [team, setTeam] = useState<any>(null);

  const teamQuery = trpc.team.getTeamSummary.useQuery({ teamId: id! });

  useEffect(() => {
    if (teamQuery.data) setTeam(teamQuery.data);
  }, [teamQuery.data]);

  if (teamQuery.isLoading) return <p className="p-10">Cargando equipo...</p>;
  if (!team) return <p className="p-10">No se encontró el equipo.</p>;

  return <TeamMainContent />;
}
