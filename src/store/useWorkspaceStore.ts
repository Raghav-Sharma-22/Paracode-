/**
 * @fileoverview Workspace state store for ParaCode
 *
 * Manages the block tree, robot state, execution status,
 * and generated code. All tree operations support elseChildren
 * for if/else blocks.
 *
 * Auto-clears workspace blocks whenever switching to a new level.
 */

import { create } from "zustand";
import type {
  Block,
  RobotState,
  ExecutionStatus,
  GeneratedCode,
  Level,
  CodeLanguage,
} from "@/types";
import { createInitialRobotState } from "@/lib/robotLogic";
import { generateCode } from "@/lib/codegen";
import {
  countBlocks,
  removeBlockById,
  updateBlockById,
  clearActiveBlocks,
  setActiveBlock,
  generateBlockId,
} from "@/lib/utils";
import {
  saveWorkspaceBlocks,
  loadWorkspaceBlocks,
} from "@/lib/persistence";
import { DEMO_LEVEL } from "@/data/demoLevel";

const MAX_HISTORY = 50;

interface WorkspaceState {
  blocks: Block[];
  activeBlockId: string | null;
  robotState: RobotState;
  executionStatus: ExecutionStatus;
  generatedCode: GeneratedCode;
  activeLevel: Level;
  history: Block[][];
  future: Block[][];

  addBlock: (block: Block, parentId?: string) => void;
  insertBlockAt: (block: Block, index: number, parentId?: string) => void;
  removeBlock: (id: string) => void;
  updateBlock: (id: string, updates: Partial<Block>) => void;
  updateBlockParam: (id: string, paramKey: string, value: any) => void;
  moveBlock: (id: string, newIndex: number, parentId?: string) => void;
  clearWorkspace: () => void;
  setRobotState: (state: RobotState) => void;
  resetRobot: () => void;
  setActiveBlockId: (id: string | null) => void;
  setExecutionStatus: (status: ExecutionStatus) => void;
  setGeneratedCode: (code: GeneratedCode) => void;
  regenerateCode: (language: CodeLanguage) => void;
  setActiveLevel: (level: Level) => void;
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
  hydrateFromStorage: () => void;
  getBlockCount: () => number;
}

function pushHistory(
  history: Block[][],
  currentBlocks: Block[],
): { history: Block[][]; future: Block[][] } {
  const newHistory = [...history, currentBlocks];
  if (newHistory.length > MAX_HISTORY) {
    newHistory.shift();
  }
  return { history: newHistory, future: [] };
}

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  blocks: [],
  activeBlockId: null,
  robotState: createInitialRobotState(DEMO_LEVEL),
  executionStatus: "idle",
  generatedCode: generateCode([], "python"),
  activeLevel: DEMO_LEVEL,
  history: [],
  future: [],

  addBlock: (block, parentId) => {
    set((state) => {
      const { history, future } = pushHistory(state.history, state.blocks);

      let newBlocks: Block[];
      if (parentId) {
        newBlocks = addToParent(state.blocks, parentId, block);
      } else {
        newBlocks = [...state.blocks, block];
      }

      saveWorkspaceBlocks(newBlocks);
      return {
        blocks: newBlocks,
        history,
        future,
        generatedCode: generateCode(newBlocks, state.generatedCode.language),
      };
    });
  },

  insertBlockAt: (block, index, parentId) => {
    set((state) => {
      const { history, future } = pushHistory(state.history, state.blocks);

      let newBlocks: Block[];
      if (parentId) {
        newBlocks = insertInParent(state.blocks, parentId, block, index);
      } else {
        newBlocks = [
          ...state.blocks.slice(0, index),
          block,
          ...state.blocks.slice(index),
        ];
      }

      saveWorkspaceBlocks(newBlocks);
      return {
        blocks: newBlocks,
        history,
        future,
        generatedCode: generateCode(newBlocks, state.generatedCode.language),
      };
    });
  },

  removeBlock: (id) => {
    set((state) => {
      const { history, future } = pushHistory(state.history, state.blocks);
      const newBlocks = removeBlockById(state.blocks, id);
      saveWorkspaceBlocks(newBlocks);
      return {
        blocks: newBlocks,
        history,
        future,
        generatedCode: generateCode(newBlocks, state.generatedCode.language),
      };
    });
  },

  updateBlock: (id, updates) => {
    set((state) => {
      const { history, future } = pushHistory(state.history, state.blocks);
      const newBlocks = updateBlockById(state.blocks, id, updates);
      saveWorkspaceBlocks(newBlocks);
      return {
        blocks: newBlocks,
        history,
        future,
        generatedCode: generateCode(newBlocks, state.generatedCode.language),
      };
    });
  },

  updateBlockParam: (id, paramKey, value) => {
    set((state) => {
      const block = findBlock(state.blocks, id);
      if (!block) return state;

      const { history, future } = pushHistory(state.history, state.blocks);

      const currentParams = (block.params ?? {}) as Record<string, any>;
      const newParams = { ...currentParams, [paramKey]: value } as unknown as Block["params"];

      const newBlocks = updateBlockById(state.blocks, id, { params: newParams });

      saveWorkspaceBlocks(newBlocks);
      return {
        blocks: newBlocks,
        history,
        future,
        generatedCode: generateCode(newBlocks, state.generatedCode.language),
      };
    });
  },

  moveBlock: (id, newIndex, parentId) => {
    set((state) => {
      const { history, future } = pushHistory(state.history, state.blocks);

      const blockToMove = findBlock(state.blocks, id);
      if (!blockToMove) return state;

      const withoutBlock = removeBlockById(state.blocks, id);

      let newBlocks: Block[];
      if (parentId) {
        newBlocks = insertInParent(
          withoutBlock,
          parentId,
          blockToMove,
          newIndex,
        );
      } else {
        newBlocks = [
          ...withoutBlock.slice(0, newIndex),
          blockToMove,
          ...withoutBlock.slice(newIndex),
        ];
      }

      saveWorkspaceBlocks(newBlocks);
      return {
        blocks: newBlocks,
        history,
        future,
        generatedCode: generateCode(newBlocks, state.generatedCode.language),
      };
    });
  },

  clearWorkspace: () => {
    set((state) => {
      const { history, future } = pushHistory(state.history, state.blocks);
      saveWorkspaceBlocks([]);
      return {
        blocks: [],
        history,
        future,
        activeBlockId: null,
        generatedCode: generateCode([], state.generatedCode.language),
      };
    });
  },

  setRobotState: (robotState) => set({ robotState }),

  resetRobot: () => {
    set((state) => ({
      robotState: createInitialRobotState(state.activeLevel),
      activeBlockId: null,
      executionStatus: "idle",
      blocks: clearActiveBlocks(state.blocks),
    }));
  },

  setActiveBlockId: (id) => {
    set((state) => ({
      activeBlockId: id,
      blocks: id
        ? setActiveBlock(state.blocks, id)
        : clearActiveBlocks(state.blocks),
    }));
  },

  setExecutionStatus: (executionStatus) => set({ executionStatus }),

  setGeneratedCode: (generatedCode) => set({ generatedCode }),

  regenerateCode: (language) => {
    set((state) => ({
      generatedCode: generateCode(state.blocks, language),
    }));
  },

  // 🌟 FIX: Clears workspace blocks & storage whenever entering a new level
  setActiveLevel: (level) => {
    set((state) => {
      const isDifferentLevel = state.activeLevel?.id !== level.id;
      const newBlocks = isDifferentLevel ? [] : state.blocks;

      if (isDifferentLevel) {
        saveWorkspaceBlocks([]);
      }

      return {
        activeLevel: level,
        blocks: newBlocks,
        robotState: createInitialRobotState(level),
        activeBlockId: null,
        executionStatus: "idle",
        history: isDifferentLevel ? [] : state.history,
        future: isDifferentLevel ? [] : state.future,
        generatedCode: generateCode(newBlocks, state.generatedCode.language),
      };
    });
  },

  undo: () => {
    set((state) => {
      if (state.history.length === 0) return state;
      const previous = state.history[state.history.length - 1];
      if (!previous) return state;

      const newHistory = state.history.slice(0, -1);
      const newFuture = [state.blocks, ...state.future];

      saveWorkspaceBlocks(previous);
      return {
        blocks: previous,
        history: newHistory,
        future: newFuture,
        generatedCode: generateCode(previous, state.generatedCode.language),
      };
    });
  },

  redo: () => {
    set((state) => {
      if (state.future.length === 0) return state;
      const next = state.future[0];
      if (!next) return state;

      const newFuture = state.future.slice(1);
      const newHistory = [...state.history, state.blocks];

      saveWorkspaceBlocks(next);
      return {
        blocks: next,
        history: newHistory,
        future: newFuture,
        generatedCode: generateCode(next, state.generatedCode.language),
      };
    });
  },

  canUndo: () => get().history.length > 0,
  canRedo: () => get().future.length > 0,

  hydrateFromStorage: () => {
    const savedBlocks = loadWorkspaceBlocks();
    if (savedBlocks.length > 0) {
      set((state) => ({
        blocks: savedBlocks,
        generatedCode: generateCode(
          savedBlocks,
          state.generatedCode.language,
        ),
      }));
    }
  },

  getBlockCount: () => countBlocks(get().blocks),
}));

// ─────────────────────────────────────────────
// Block Tree Helpers (Internal)
// ─────────────────────────────────────────────

function findBlock(blocks: Block[], id: string): Block | null {
  for (const block of blocks) {
    if (block.id === id) return block;
    const found = findBlock(block.children, id);
    if (found) return found;
    if (block.elseChildren) {
      const foundInElse = findBlock(block.elseChildren, id);
      if (foundInElse) return foundInElse;
    }
  }
  return null;
}

function addToParent(
  blocks: Block[],
  parentId: string,
  newBlock: Block,
): Block[] {
  return blocks.map((block) => {
    if (block.id === parentId) {
      return { ...block, children: [...block.children, newBlock] };
    }
    return {
      ...block,
      children: addToParent(block.children, parentId, newBlock),
      elseChildren: block.elseChildren
        ? addToParent(block.elseChildren, parentId, newBlock)
        : undefined,
    };
  });
}

function insertInParent(
  blocks: Block[],
  parentId: string,
  newBlock: Block,
  index: number,
): Block[] {
  return blocks.map((block) => {
    if (block.id === parentId) {
      const newChildren = [
        ...block.children.slice(0, index),
        newBlock,
        ...block.children.slice(index),
      ];
      return { ...block, children: newChildren };
    }
    return {
      ...block,
      children: insertInParent(block.children, parentId, newBlock, index),
      elseChildren: block.elseChildren
        ? insertInParent(block.elseChildren, parentId, newBlock, index)
        : undefined,
    };
  });
}

export function createBlockFromDefinition(definition: {
  kind: Block["kind"];
  label: string;
  category: Block["category"];
  defaultParams: Block["params"];
}): Block {
  return {
    id: generateBlockId(),
    kind: definition.kind,
    category: definition.category,
    label: definition.label,
    params: { ...definition.defaultParams },
    children: [],
    elseChildren: definition.kind === "if_else" ? [] : undefined,
    isDragging: false,
    isActive: false,
  };
}