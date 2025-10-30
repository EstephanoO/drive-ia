// src/store/useWorkspaceStore.ts
import { create } from "zustand";

interface WorkspaceState {
  organization: any | null;
  team: any | null;
  setOrganization: (org: any) => void;
  setTeam: (team: any) => void;
  reset: () => void;
}

export const useWorkspaceStore = create<WorkspaceState>((set) => ({
  organization: null,
  team: null,
  setOrganization: (org) => set({ organization: org }),
  setTeam: (team) => set({ team }),
  reset: () => set({ organization: null, team: null }),
}));
