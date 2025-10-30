// src/components/team/create-team-modal.tsx
"use client";

import { useState } from "react";
import { trpc } from "@/src/utils/trpc";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";

interface CreateTeamModalProps {
  organizationId: string;
  onCreated?: () => void;
}

export function CreateTeamModal({ organizationId, onCreated }: CreateTeamModalProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const utils = trpc.useUtils();

  const createTeam = trpc.team.create.useMutation({
    onSuccess: () => {
      utils.team.list.invalidate({ organizationId });
      setName("");
      setOpen(false);
      onCreated?.();
    },
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    createTeam.mutate({ name, organizationId });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="w-full justify-start gap-2 border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent/20"
        >
          <Plus className="w-4 h-4" />
          Nuevo Equipo
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Crear nuevo equipo</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            placeholder="Nombre del equipo"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <DialogFooter>
            <Button
              type="submit"
              disabled={createTeam.isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              {createTeam.isLoading ? "Creando..." : "Crear equipo"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
