"use client";

/**
 * @fileoverview Workspace panel for ParaCode
 *
 * Fixed scrolling with proper flex layout and generous
 * bottom padding for easy drag-and-drop at the end.
 */

import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { WorkspaceHeader } from "./WorkspaceHeader";
import { BlockItem } from "./BlockItem";
import { Placeholder } from "./Placeholder";
import { DroppableZone } from "@/components/dnd/DroppableZone";

/**
 * The workspace — where users build their block programs.
 * Uses native scrolling with plenty of bottom padding.
 */
export function Workspace() {
  const blocks = useWorkspaceStore((s) => s.blocks);

  return (
    <section
      className="flex flex-col h-full bg-slate-50 dark:bg-slate-950 overflow-hidden"
      aria-label="Block workspace"
    >
      <WorkspaceHeader />

      <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar">
        <DroppableZone
          id="workspace-root"
          className="min-h-full"
          activeClassName="bg-indigo-50/50 dark:bg-indigo-950/20"
        >
          <div className="p-4 space-y-2 pb-40">
            {blocks.length === 0 ? (
              <Placeholder />
            ) : (
              blocks.map((block, i) => (
                <BlockItem key={block.id} block={block} index={i} />
              ))
            )}
          </div>
        </DroppableZone>
      </div>
    </section>
  );
}