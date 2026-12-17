"use client";

/**
 * @fileoverview Drag and drop provider for ParaCode
 *
 * Wraps the play page in a DndContext with configured sensors.
 * Handles palette drops, workspace reordering, repeat/while nesting,
 * and if/else branch drops (both IF and ELSE sections).
 */

import { useState, type ReactNode } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent,
  type DragOverEvent,
  type CollisionDetection,
  rectIntersection,
  pointerWithin,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import type { Block, DragData } from "@/types";
import {
  useWorkspaceStore,
  createBlockFromDefinition,
} from "@/store/useWorkspaceStore";
import { useUIStore } from "@/store/useUIStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import { playBlockDropSound } from "@/lib/audio";
import { speak } from "@/lib/speech";
import { findBlockById } from "@/lib/utils";
import { WORKSPACE_MESSAGES, A11Y_MESSAGES } from "@/constants/messages";
import { DragPreview } from "./DragOverlay";

interface DndProviderProps {
  children: ReactNode;
}

/**
 * Provides drag-and-drop context for the entire play page.
 *
 * Drop target IDs use these conventions:
 * - "workspace-root"      — the main workspace area
 * - "repeat-{blockId}"    — a repeat/while/if container's inner drop zone
 * - "else-{blockId}"      — an if/else block's else branch drop zone
 * - "block-{blockId}"     — a workspace block (for sortable reordering)
 */
export function DndProvider({ children }: DndProviderProps) {
  const [activeDragData, setActiveDragData] = useState<DragData | null>(null);
  const [activeBlock, setActiveBlock] = useState<Block | null>(null);

  const blocks = useWorkspaceStore((s) => s.blocks);
  const addBlock = useWorkspaceStore((s) => s.addBlock);
  const moveBlock = useWorkspaceStore((s) => s.moveBlock);
  const removeBlock = useWorkspaceStore((s) => s.removeBlock);
  const updateBlock = useWorkspaceStore((s) => s.updateBlock);
  const setDragging = useUIStore((s) => s.setDragging);
  const showFeedback = useUIStore((s) => s.showFeedback);
  const ttsEnabled = useSettingsStore((s) => s.ttsEnabled);

  // Sensors — pointer for mouse/touch, keyboard for accessibility
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  /**
   * Custom collision detection: prefer pointer-within for containers,
   * fallback to rectangle intersection for edges.
   */
  const collisionDetection: CollisionDetection = (args) => {
    const pointerCollisions = pointerWithin(args);
    if (pointerCollisions.length > 0) return pointerCollisions;
    return rectIntersection(args);
  };

  /**
   * Adds a block to the else branch of an if/else block.
   */
  function addToElseBranch(parentId: string, newBlock: Block): void {
    const parent = findBlockById(blocks, parentId);
    if (!parent || parent.kind !== "if_else") return;

    const currentElse = parent.elseChildren ?? [];
    updateBlock(parentId, {
      elseChildren: [...currentElse, newBlock],
    });
  }

  function handleDragStart(event: DragStartEvent): void {
    const data = event.active.data.current as DragData | undefined;
    if (!data) return;

    setActiveDragData(data);

    if (data.type === "palette") {
      const previewBlock = createBlockFromDefinition(data.definition);
      setActiveBlock(previewBlock);
      setDragging(true);
      if (ttsEnabled) {
        speak(A11Y_MESSAGES.DRAG_START(data.definition.label));
      }
    } else if (data.type === "workspace") {
      const block = findBlockById(blocks, data.blockId);
      if (block) {
        setActiveBlock(block);
        setDragging(true, data.blockId);
        if (ttsEnabled) {
          speak(A11Y_MESSAGES.DRAG_START(block.label));
        }
      }
    }
  }

  function handleDragOver(_event: DragOverEvent): void {
    // Visual state handled by useDroppable
  }

  function handleDragEnd(event: DragEndEvent): void {
    const { active, over } = event;
    const activeData = active.data.current as DragData | undefined;

    // Clean up state regardless of drop outcome
    setActiveDragData(null);
    setActiveBlock(null);
    setDragging(false);

    if (!over || !activeData) {
      if (ttsEnabled) speak(A11Y_MESSAGES.DRAG_CANCELLED);
      return;
    }

    const overId = String(over.id);

    // ─── Palette Drop → Add New Block ───
    if (activeData.type === "palette") {
      const newBlock = createBlockFromDefinition(activeData.definition);
      const targetInfo = parseDropTarget(overId);

      if (targetInfo.type === "workspace") {
        addBlock(newBlock);
      } else if (targetInfo.type === "repeat") {
        addBlock(newBlock, targetInfo.parentId);
      } else if (targetInfo.type === "else") {
        // Add to the else branch of an if/else block
        addToElseBranch(targetInfo.parentId, newBlock);
      } else if (targetInfo.type === "block") {
        // Dropped on an existing block
        const targetBlock = findBlockById(blocks, targetInfo.blockId);
        if (
          targetBlock?.kind === "repeat" ||
          targetBlock?.kind === "while_loop" ||
          targetBlock?.kind === "if_else"
        ) {
          // Dropped ON a container block — nest inside it
          addBlock(newBlock, targetBlock.id);
        } else {
          // Otherwise add at end of workspace
          addBlock(newBlock);
        }
      }

      playBlockDropSound();
      showFeedback(
        WORKSPACE_MESSAGES.BLOCK_ADDED(activeData.definition.label),
        "success",
        1500,
      );
      if (ttsEnabled) {
        speak(A11Y_MESSAGES.DRAG_DROPPED(activeData.definition.label));
      }
      return;
    }

    // ─── Workspace Drop → Reorder ───
    if (activeData.type === "workspace") {
      const draggedBlock = findBlockById(blocks, activeData.blockId);
      if (!draggedBlock) return;

      const targetInfo = parseDropTarget(overId);

      if (targetInfo.type === "workspace") {
        // Move to end of root
        moveBlock(activeData.blockId, blocks.length);
      } else if (targetInfo.type === "repeat") {
        // Prevent dropping a block into itself or its descendants
        if (isDescendantOrSelf(draggedBlock, targetInfo.parentId)) {
          showFeedback("Cannot drop a block into itself", "error");
          return;
        }
        const parent = findBlockById(blocks, targetInfo.parentId);
        const targetIndex = parent?.children.length ?? 0;
        moveBlock(activeData.blockId, targetIndex, targetInfo.parentId);
      } else if (targetInfo.type === "else") {
        // Drop into else branch
        if (isDescendantOrSelf(draggedBlock, targetInfo.parentId)) {
          showFeedback("Cannot drop a block into itself", "error");
          return;
        }
        // First remove from old location, then add to else
        removeBlock(activeData.blockId);
        // Need to re-find the block since we removed it
        addToElseBranch(targetInfo.parentId, draggedBlock);
      } else if (targetInfo.type === "block") {
        if (targetInfo.blockId === activeData.blockId) return;
        // Insert at target block's position
        const rootIndex = blocks.findIndex(
          (b) => b.id === targetInfo.blockId,
        );
        if (rootIndex !== -1) {
          moveBlock(activeData.blockId, rootIndex);
        }
      }

      playBlockDropSound();
      if (ttsEnabled) {
        speak(A11Y_MESSAGES.DRAG_DROPPED(draggedBlock.label));
      }
    }
  }

  function handleDragCancel(): void {
    setActiveDragData(null);
    setActiveBlock(null);
    setDragging(false);
    if (ttsEnabled) speak(A11Y_MESSAGES.DRAG_CANCELLED);
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={collisionDetection}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      {children}

      <DragOverlay dropAnimation={null}>
        {activeBlock && <DragPreview block={activeBlock} />}
      </DragOverlay>
    </DndContext>
  );
}

// ─────────────────────────────────────────────
// Drop Target Parsing
// ─────────────────────────────────────────────

type DropTarget =
  | { type: "workspace" }
  | { type: "repeat"; parentId: string }
  | { type: "else"; parentId: string }
  | { type: "block"; blockId: string };

/**
 * Parses a droppable ID string into structured drop target information.
 */
function parseDropTarget(id: string): DropTarget {
  if (id === "workspace-root") return { type: "workspace" };
  if (id.startsWith("repeat-")) {
    return { type: "repeat", parentId: id.slice("repeat-".length) };
  }
  if (id.startsWith("else-")) {
    return { type: "else", parentId: id.slice("else-".length) };
  }
  if (id.startsWith("block-")) {
    return { type: "block", blockId: id.slice("block-".length) };
  }
  return { type: "workspace" };
}

/**
 * Checks if a target ID belongs to a block that is a descendant
 * (or the same as) the dragged block.
 */
function isDescendantOrSelf(draggedBlock: Block, targetId: string): boolean {
  if (draggedBlock.id === targetId) return true;
  for (const child of draggedBlock.children) {
    if (isDescendantOrSelf(child, targetId)) return true;
  }
  if (draggedBlock.elseChildren) {
    for (const child of draggedBlock.elseChildren) {
      if (isDescendantOrSelf(child, targetId)) return true;
    }
  }
  return false;
}