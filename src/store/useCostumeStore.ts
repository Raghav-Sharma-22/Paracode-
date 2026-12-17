/**
 * @fileoverview Costume state store for ParaCode
 *
 * Tracks which costume the user has selected for their robot.
 * Persists selection to localStorage.
 */

import { create } from "zustand";
import type { CostumeId } from "@/data/costumes";
import { readStorage, writeStorage, STORAGE_KEYS } from "@/lib/persistence";

interface CostumeState {
  selectedCostume: CostumeId;
  isHydrated: boolean;
  setCostume: (id: CostumeId) => void;
  hydrateFromStorage: () => void;
}

export const useCostumeStore = create<CostumeState>((set) => ({
  selectedCostume: "default",
  isHydrated: false,

  setCostume: (id) => {
    writeStorage(STORAGE_KEYS.SELECTED_COSTUME, id);
    set({ selectedCostume: id });
  },

  hydrateFromStorage: () => {
    const saved = readStorage<CostumeId>(
      STORAGE_KEYS.SELECTED_COSTUME,
      "default",
    );
    set({ selectedCostume: saved, isHydrated: true });
  },
}));