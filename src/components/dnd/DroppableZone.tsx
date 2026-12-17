"use client";

/**
 * @fileoverview Droppable zone wrapper for ParaCode
 *
 * Generic wrapper that makes any area a valid drop target.
 * Shows visual feedback when a draggable is over it.
 */

import type { ReactNode } from "react";
import { useDroppable } from "@dnd-kit/core";
import { cn } from "@/lib/utils";

interface DroppableZoneProps {
  id: string;
  children: ReactNode;
  className?: string;
  activeClassName?: string;
  disabled?: boolean;
}

/**
 * Wraps children in a droppable region with visual over-state.
 */
export function DroppableZone({
  id,
  children,
  className,
  activeClassName = "ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-slate-950",
  disabled = false,
}: DroppableZoneProps) {
  const { isOver, setNodeRef } = useDroppable({
    id,
    disabled,
  });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        className,
        "transition-all duration-150",
        isOver && !disabled && activeClassName
      )}
      data-droppable-id={id}
    >
      {children}
    </div>
  );
}