// app/onboarding/page.tsx
"use client";

import { useState, useEffect } from "react";
import { trpc } from "@/src/utils/trpc";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function OnboardingPage() {
  const { data: session } = useSession();
  const { data: org, refetch: refetchOrg, isLoading: orgLoading } = trpc.organization.getUserOrg.useQuery(undefined, {
    enabled: !!session?.user?.id,
  });

  const [step, setStep] = useState<1 | 2>(1);
  const [workspaceName, setWorkspaceName] = useState("");
  const [creating, setCreating] = useState(false);

  const createOrg = trpc.organization.createOrganization.useMutation();
  // 🔹 Obtener equipos si ya existe organización
  const { data: teams, refetch: refetchTeams, isLoading: teamsLoading } = trpc.organization.listTeams.useQuery(
    { organizationId: org?.id ?? "" },
    { enabled: !!org?.id }
  );

  useEffect(() => {
    if (org && teams && teams.length === 0) {
      setStep(2); // Si no tiene equipo, pasar al paso 2
    } else if (!org) {
      setStep(1); // Si no tiene organización, paso 1
    }
  }, [org, teams]);

  const handleCreateOrg = async () => {
    if (!session?.user || !workspaceName.trim()) return;
    setCreating(true);
    try {
      await createOrg.mutateAsync({
        name: workspaceName.trim(),
      });
      await refetchOrg();
      setWorkspaceName("");
      setStep(2); // Ir al paso 2 para crear el espacio privado
    } catch (err) {
      console.error(err);
      alert("Error creando la organización");
    } finally {
      setCreating(false);
    }
  };

  const handleCreateTeam = async () => {
    if (!org?.id || !workspaceName.trim()) return;
    setCreating(true);
    try {
      await createOrg.mutateAsync({
        organizationId: org.id,
        name: workspaceName.trim(),
      });
      await refetchTeams();
      alert("¡Tu espacio privado ha sido creado! Ahora puedes empezar a trabajar.");
      setWorkspaceName("");
    } catch (err) {
      console.error(err);
      alert("Error creando tu espacio privado");
    } finally {
      setCreating(false);
    }
  };

  if (orgLoading) return <p className="p-8 text-center">Cargando tu espacio...</p>;

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-indigo-50 via-white to-indigo-100 p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg bg-white rounded-3xl shadow-xl p-10 border border-gray-100 text-center"
      >
        {step === 1 && (
          <>
            <h1 className="text-3xl font-extrabold mb-4 text-indigo-700">
              ¡Crea tu primera organización!
            </h1>
            <p className="text-gray-600 mb-6">
              Este será tu primer workspace privado, donde podrás organizar archivos, reuniones, tareas y potenciar tu productividad con IA.
            </p>
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <input
                value={workspaceName}
                onChange={(e) => setWorkspaceName(e.target.value)}
                placeholder="Nombre de tu organización"
                className="w-full px-5 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition placeholder-gray-400 text-gray-900"
              />
            </motion.div>
            <Button
              onClick={handleCreateOrg}
              disabled={creating || !workspaceName.trim()}
              className="w-full py-3 text-lg font-medium rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition"
            >
              {creating ? "Creando organización..." : "Crear Organización"}
            </Button>
          </>
        )}

        {step === 2 && org && (
          <>
            <h1 className="text-3xl font-extrabold mb-4 text-green-600">
              ¡Crea tu primer espacio privado!
            </h1>
            <p className="text-gray-600 mb-6">
              Este será tu espacio personal dentro de <strong>{org.name}</strong>, donde podrás almacenar archivos, organizar reuniones, tareas y aprovechar la IA para mejorar tu flujo de trabajo.
            </p>
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <input
                value={workspaceName}
                onChange={(e) => setWorkspaceName(e.target.value)}
                placeholder="Nombre de tu espacio privado"
                className="w-full px-5 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition placeholder-gray-400 text-gray-900"
              />
            </motion.div>
            <Button
              onClick={handleCreateTeam}
              disabled={creating || !workspaceName.trim()}
              className="w-full py-3 text-lg font-medium rounded-xl bg-green-600 hover:bg-green-700 text-white transition"
            >
              {creating ? "Creando espacio..." : "Crear mi espacio privado"}
            </Button>
          </>
        )}
      </motion.div>
    </main>
  );
}
