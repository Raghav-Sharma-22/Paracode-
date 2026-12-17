"use client";

/**
 * @fileoverview A single block in the workspace
 *
 * Renders one block with its label, icon, param editor, and delete button.
 * Supports repeat, if/else, while, for_loop, and function_def containers with nested children.
 */

import { useDraggable } from "@dnd-kit/core";
import { GripVertical } from "lucide-react";
import type {
  Block,
  SayParams,
  ChangeColorParams,
  PlayNoteParams,
  RepeatParams,
  MusicalNote,
  WorkspaceDragData,
  SensorCondition,
} from "@/types";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { BlockTools } from "./BlockTools";
import { DroppableZone } from "@/components/dnd/DroppableZone";
import { AccessibleNumberInput } from "./AccessibleNumberInput";
import { BLOCK_COLOR_CLASSES } from "@/constants/colors";
import { ROBOT_COLOR_OPTIONS } from "@/constants/colors";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface BlockItemProps {
  block: Block;
  index?: number;
  depth?: number;
}

export function BlockItem({ block, index = 0, depth = 0 }: BlockItemProps) {
  const colorClass =
    BLOCK_COLOR_CLASSES[block.kind] ?? "bg-slate-700 dark:bg-slate-800";

  const dragData: WorkspaceDragData = {
    type: "workspace",
    blockId: block.id,
    sourceIndex: index,
  };

  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `block-${block.id}`,
    data: dragData,
  });

  const kind = block.kind as string;

  return (
    <div className="space-y-1.5 min-w-0">
      <div
        ref={setNodeRef}
        className={cn(
          "flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-white shadow-sm min-h-[44px] min-w-0",
          "transition-all duration-200 touch-none select-none",
          block.isActive &&
            "ring-2 ring-yellow-400 ring-offset-2 dark:ring-offset-slate-950 scale-[1.01]",
          isDragging && "opacity-40 scale-95",
          colorClass,
        )}
        data-block-id={block.id}
      >
        <button
          type="button"
          aria-label={`Drag ${block.label} block`}
          suppressHydrationWarning
          className="flex-shrink-0 cursor-grab active:cursor-grabbing p-1 text-white/70 hover:text-white transition-colors rounded hover:bg-white/10"
          {...listeners}
          {...attributes}
        >
          <GripVertical className="h-4 w-4" />
        </button>

        <span className="text-lg flex-shrink-0 leading-none" aria-hidden="true">
          {getBlockIcon(block)}
        </span>

        <span className="font-bold text-xs sm:text-sm flex-shrink-0 leading-snug tracking-wide">
          {block.label}
        </span>

        <div className="flex-1 min-w-0 flex items-center gap-2">
          <BlockParamsEditor block={block} />
        </div>

        <div className="shrink-0 ml-auto">
          <BlockTools blockId={block.id} blockLabel={block.label} />
        </div>
      </div>

      {/* Container Renderers */}
      {kind === "repeat" && (
        <ContainerChildren
          block={block}
          depth={depth}
          label="↻ end repeat"
          borderColor="border-amber-400 dark:border-amber-600"
          activeColor="ring-amber-500 bg-amber-50 dark:bg-amber-950/40"
        />
      )}

      {kind === "if_else" && (
        <IfElseChildren block={block} depth={depth} />
      )}

      {kind === "while_loop" && (
        <ContainerChildren
          block={block}
          depth={depth}
          label={`↻ end while (max ${((block.params ?? {}) as Record<string, any>).maxIterations ?? 20} loops)`}
          borderColor="border-orange-400 dark:border-orange-600"
          activeColor="ring-orange-500 bg-orange-50 dark:bg-orange-950/40"
        />
      )}

      {kind === "for_loop" && (
        <ContainerChildren
          block={block}
          depth={depth}
          label={`↻ end for loop`}
          borderColor="border-teal-400 dark:border-teal-600"
          activeColor="ring-teal-500 bg-teal-50 dark:bg-teal-950/40"
        />
      )}

      {kind === "function_def" && (
        <ContainerChildren
          block={block}
          depth={depth}
          label={`ƒ end function ${((block.params ?? {}) as Record<string, any>).name ?? "myFunction"}`}
          borderColor="border-purple-400 dark:border-purple-600"
          activeColor="ring-purple-500 bg-purple-50 dark:bg-purple-950/40"
        />
      )}
    </div>
  );
}

function ContainerChildren({
  block,
  depth,
  label,
  borderColor,
  activeColor,
}: {
  block: Block;
  depth: number;
  label: string;
  borderColor: string;
  activeColor: string;
}) {
  const hasChildren = block.children.length > 0;

  return (
    <div className={`ml-4 sm:ml-6 border-l-4 ${borderColor} pl-2.5 py-1 space-y-1.5`}>
      <DroppableZone
        id={`repeat-${block.id}`}
        className={cn(
          "min-h-[44px] rounded-xl transition-all",
          !hasChildren &&
            "p-3 border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50",
        )}
        activeClassName={`ring-2 ring-offset-2 dark:ring-offset-slate-950 ${activeColor}`}
      >
        {hasChildren ? (
          <div className="space-y-1.5">
            {block.children.map((child, i) => (
              <BlockItem
                key={child.id}
                block={child}
                index={i}
                depth={depth + 1}
              />
            ))}
          </div>
        ) : (
          <div className="text-xs font-medium text-slate-400 dark:text-slate-500 italic text-center py-1">
            Drop blocks here
          </div>
        )}
      </DroppableZone>
      <div
        className={`text-xs font-bold pl-1 pt-0.5 ${borderColor.replace("border-", "text-")}`}
      >
        {label}
      </div>
    </div>
  );
}

function IfElseChildren({ block, depth }: { block: Block; depth: number }) {
  const hasIfChildren = block.children.length > 0;
  const hasElseChildren = (block.elseChildren?.length ?? 0) > 0;

  return (
    <div className="ml-4 sm:ml-6 space-y-2">
      <div
        className="border-l-4 border-green-400 dark:border-green-600 pl-2.5 py-1 space-y-1.5"
        role="region"
        aria-label="If true branch"
      >
        <div className="text-xs font-extrabold text-green-600 dark:text-green-400 uppercase tracking-wider pl-1">
          ✓ If true
        </div>
        <DroppableZone
          id={`repeat-${block.id}`}
          className={cn(
            "min-h-[44px] rounded-xl transition-all",
            !hasIfChildren &&
              "p-3 border-2 border-dashed border-green-300 dark:border-green-800 bg-green-50/30 dark:bg-green-950/20",
          )}
          activeClassName="ring-2 ring-green-500 ring-offset-2 dark:ring-offset-slate-950 bg-green-50 dark:bg-green-950/40"
        >
          {hasIfChildren ? (
            <div className="space-y-1.5">
              {block.children.map((child, i) => (
                <BlockItem
                  key={child.id}
                  block={child}
                  index={i}
                  depth={depth + 1}
                />
              ))}
            </div>
          ) : (
            <div className="text-xs font-medium text-green-500 dark:text-green-400 italic text-center py-1">
              Drop blocks for IF true
            </div>
          )}
        </DroppableZone>
      </div>

      <div
        className="border-l-4 border-red-400 dark:border-red-600 pl-2.5 py-1 space-y-1.5"
        role="region"
        aria-label="Else branch"
      >
        <div className="text-xs font-extrabold text-red-600 dark:text-red-400 uppercase tracking-wider pl-1">
          ✗ Else
        </div>
        <DroppableZone
          id={`else-${block.id}`}
          className={cn(
            "min-h-[44px] rounded-xl transition-all",
            !hasElseChildren &&
              "p-3 border-2 border-dashed border-red-300 dark:border-red-800 bg-red-50/30 dark:bg-red-950/20",
          )}
          activeClassName="ring-2 ring-red-500 ring-offset-2 dark:ring-offset-slate-950 bg-red-50 dark:bg-red-950/40"
        >
          {hasElseChildren ? (
            <div className="space-y-1.5">
              {(block.elseChildren ?? []).map((child, i) => (
                <BlockItem
                  key={child.id}
                  block={child}
                  index={i}
                  depth={depth + 1}
                />
              ))}
            </div>
          ) : (
            <div className="text-xs font-medium text-red-400 dark:text-red-500 italic text-center py-1">
              Drop blocks for ELSE
            </div>
          )}
        </DroppableZone>
        <div className="text-xs text-orange-600 dark:text-orange-400 font-bold pl-1 pt-0.5">
          ↻ end if/else
        </div>
      </div>
    </div>
  );
}

function BlockParamsEditor({ block }: { block: Block }) {
  const kind = block.kind as string;

  switch (kind) {
    case "say": return <SayEditor block={block} />;
    case "change_color": return <ColorEditor block={block} />;
    case "play_note": return <NoteEditor block={block} />;
    case "repeat": return <RepeatEditor block={block} />;
    case "wait": return <WaitEditor block={block} />;
    case "if_else": return <ConditionEditor block={block} />;
    case "while_loop": return <WhileEditor block={block} />;
    case "set_variable": return <SetVariableEditor block={block} />;
    case "change_variable": return <ChangeVariableEditor block={block} />;
    case "show_variable": return <ShowVariableEditor block={block} />;
    case "math_op": return <MathOpEditor block={block} />;
    case "math_random": return <MathRandomEditor block={block} />;

    case "function_def": return <FunctionDefEditor block={block} />;
    case "function_call": return <FunctionCallEditor block={block} />;
    case "for_loop": return <ForLoopEditor block={block} />;
    case "list_add": return <ListAddEditor block={block} />;
    case "list_get": return <ListGetEditor block={block} />;
    case "list_remove": return <ListRemoveEditor block={block} />;

    default: return null;
  }
}

function SayEditor({ block }: { block: Block }) {
  const updateBlock = useWorkspaceStore((s) => s.updateBlock);
  const params = block.params as SayParams;
  return (
    <Input
      value={params.message}
      onChange={(e) => updateBlock(block.id, { params: { message: e.target.value } })}
      placeholder="Type a message..."
      maxLength={50}
      onClick={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      className="h-8 bg-white/95 text-slate-900 dark:bg-slate-100 border-white/30 placeholder:text-slate-400 text-xs sm:text-sm font-medium rounded-lg"
    />
  );
}

function ColorEditor({ block }: { block: Block }) {
  const updateBlock = useWorkspaceStore((s) => s.updateBlock);
  const params = block.params as ChangeColorParams;
  return (
    <div className="flex items-center gap-1.5 flex-wrap" onPointerDown={(e) => e.stopPropagation()}>
      {ROBOT_COLOR_OPTIONS.slice(0, 8).map((color) => (
        <button
          key={color.hex}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            updateBlock(block.id, { params: { color: color.hex } });
          }}
          className={cn(
            "h-5 w-5 rounded-full border-2 transition-transform hover:scale-110 shrink-0",
            params.color === color.hex ? "border-white ring-2 ring-white" : "border-white/40",
          )}
          style={{ backgroundColor: color.hex }}
        />
      ))}
    </div>
  );
}

function NoteEditor({ block }: { block: Block }) {
  const updateBlock = useWorkspaceStore((s) => s.updateBlock);
  const params = block.params as PlayNoteParams;
  const notes: MusicalNote[] = ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"];
  return (
    <div onPointerDown={(e) => e.stopPropagation()}>
      <Select
        value={params.note}
        onValueChange={(value) =>
          updateBlock(block.id, { params: { note: value as MusicalNote, duration: params.duration } })
        }
      >
        <SelectTrigger className="h-8 w-24 bg-white/95 text-slate-900 border-white/30 text-xs sm:text-sm font-semibold rounded-lg">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {notes.map((note) => (
            <SelectItem key={note} value={note}>{note}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function RepeatEditor({ block }: { block: Block }) {
  const updateBlock = useWorkspaceStore((s) => s.updateBlock);
  const params = block.params as RepeatParams;
  const count = params.count ?? 3;
  return (
    <div className="flex items-center gap-2 min-w-0" onClick={(e) => e.stopPropagation()} onPointerDown={(e) => e.stopPropagation()}>
      <span className="text-xs sm:text-sm font-bold opacity-90">×</span>
      <AccessibleNumberInput
        value={count}
        min={1}
        max={20}
        label="times to repeat"
        onChange={(value) => updateBlock(block.id, { params: { count: value } })}
      />
      <span className="text-xs sm:text-sm font-bold opacity-90">times</span>
    </div>
  );
}

function WaitEditor({ block }: { block: Block }) {
  const updateBlock = useWorkspaceStore((s) => s.updateBlock);
  const params = (block.params ?? {}) as Record<string, any>;
  const seconds = (params.seconds as number) ?? 1;
  return (
    <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()} onPointerDown={(e) => e.stopPropagation()}>
      <AccessibleNumberInput
        value={seconds}
        min={1}
        max={10}
        label="seconds to wait"
        onChange={(value) => updateBlock(block.id, { params: { ...params, seconds: value } as any })}
      />
      <span className="text-xs sm:text-sm font-bold opacity-90">sec</span>
    </div>
  );
}

function SetVariableEditor({ block }: { block: Block }) {
  const updateBlock = useWorkspaceStore((s) => s.updateBlock);
  const params = (block.params ?? {}) as Record<string, any>;
  const name = (params.name as string) ?? "score";
  const value = (params.value as number) ?? 0;
  return (
    <div className="flex items-center gap-2 flex-wrap" onPointerDown={(e) => e.stopPropagation()}>
      <Input
        value={name}
        onChange={(e) => updateBlock(block.id, { params: { name: e.target.value, value } as any })}
        className="h-8 w-24 bg-white/95 text-slate-900 text-xs sm:text-sm font-medium rounded-lg"
      />
      <span className="text-xs sm:text-sm font-bold">=</span>
      <AccessibleNumberInput
        value={value}
        min={0}
        max={999}
        label={`value for ${name}`}
        onChange={(newValue) => updateBlock(block.id, { params: { name, value: newValue } as any })}
      />
    </div>
  );
}

function ChangeVariableEditor({ block }: { block: Block }) {
  const updateBlock = useWorkspaceStore((s) => s.updateBlock);
  const params = (block.params ?? {}) as Record<string, any>;
  const name = (params.name as string) ?? "score";
  const amount = (params.amount as number) ?? 1;
  return (
    <div className="flex items-center gap-2 flex-wrap" onPointerDown={(e) => e.stopPropagation()}>
      <Input
        value={name}
        onChange={(e) => updateBlock(block.id, { params: { name: e.target.value, amount } as any })}
        className="h-8 w-24 bg-white/95 text-slate-900 text-xs sm:text-sm font-medium rounded-lg"
      />
      <span className="text-xs sm:text-sm font-bold">by</span>
      <AccessibleNumberInput
        value={amount}
        min={-99}
        max={99}
        label={`amount to change ${name}`}
        onChange={(newAmount) => updateBlock(block.id, { params: { name, amount: newAmount } as any })}
      />
    </div>
  );
}

function ShowVariableEditor({ block }: { block: Block }) {
  const updateBlock = useWorkspaceStore((s) => s.updateBlock);
  const params = (block.params ?? {}) as Record<string, any>;
  const name = (params.name as string) ?? "score";
  return (
    <div onPointerDown={(e) => e.stopPropagation()}>
      <Input
        value={name}
        onChange={(e) => updateBlock(block.id, { params: { name: e.target.value } as any })}
        className="h-8 w-28 bg-white/95 text-slate-900 text-xs sm:text-sm font-medium rounded-lg"
      />
    </div>
  );
}

function MathOpEditor({ block }: { block: Block }) {
  const updateBlock = useWorkspaceStore((s) => s.updateBlock);
  const params = (block.params ?? {}) as Record<string, any>;
  const targetVar = (params.targetVar as string) ?? "score";
  const left = (params.left as number) ?? 5;
  const op = (params.op as string) ?? "+";
  const right = (params.right as number) ?? 3;
  return (
    <div className="flex items-center gap-1.5 flex-wrap" onPointerDown={(e) => e.stopPropagation()}>
      <span className="text-xs font-bold">Set</span>
      <Input
        value={targetVar}
        onChange={(e) => updateBlock(block.id, { params: { ...params, targetVar: e.target.value } as any })}
        className="h-8 w-20 bg-white/95 text-slate-900 text-xs sm:text-sm font-medium rounded-lg"
      />
      <span className="text-xs font-bold">=</span>
      <AccessibleNumberInput
        value={left}
        min={0}
        max={99}
        label="Left number"
        onChange={(val) => updateBlock(block.id, { params: { ...params, left: val } as any })}
      />
      <Select
        value={op}
        onValueChange={(val) => updateBlock(block.id, { params: { ...params, op: val } as any })}
      >
        <SelectTrigger className="h-8 w-14 bg-white/95 text-slate-900 text-xs sm:text-sm font-bold rounded-lg">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="+">+</SelectItem>
          <SelectItem value="-">−</SelectItem>
          <SelectItem value="*">×</SelectItem>
          <SelectItem value="/">÷</SelectItem>
        </SelectContent>
      </Select>
      <AccessibleNumberInput
        value={right}
        min={0}
        max={99}
        label="Right number"
        onChange={(val) => updateBlock(block.id, { params: { ...params, right: val } as any })}
      />
    </div>
  );
}

function MathRandomEditor({ block }: { block: Block }) {
  const updateBlock = useWorkspaceStore((s) => s.updateBlock);
  const params = (block.params ?? {}) as Record<string, any>;
  const targetVar = (params.targetVar as string) ?? "score";
  const min = (params.min as number) ?? 1;
  const max = (params.max as number) ?? 10;
  return (
    <div className="flex items-center gap-1.5 flex-wrap" onPointerDown={(e) => e.stopPropagation()}>
      <span className="text-xs font-bold">Set</span>
      <Input
        value={targetVar}
        onChange={(e) => updateBlock(block.id, { params: { ...params, targetVar: e.target.value } as any })}
        className="h-8 w-20 bg-white/95 text-slate-900 text-xs sm:text-sm font-medium rounded-lg"
      />
      <span className="text-xs font-bold">= Random</span>
      <AccessibleNumberInput
        value={min}
        min={0}
        max={99}
        label="Min number"
        onChange={(val) => updateBlock(block.id, { params: { ...params, min: val } as any })}
      />
      <span className="text-xs font-bold">to</span>
      <AccessibleNumberInput
        value={max}
        min={1}
        max={100}
        label="Max number"
        onChange={(val) => updateBlock(block.id, { params: { ...params, max: val } as any })}
      />
    </div>
  );
}

function FunctionDefEditor({ block }: { block: Block }) {
  const updateBlock = useWorkspaceStore((s) => s.updateBlock);
  const params = (block.params ?? {}) as Record<string, any>;
  const name = (params.name as string) ?? "myFunction";

  return (
    <div className="flex items-center gap-2" onPointerDown={(e) => e.stopPropagation()}>
      <span className="text-xs font-bold">Function</span>
      <Input
        value={name}
        onChange={(e) => updateBlock(block.id, { params: { ...params, name: e.target.value } as any })}
        placeholder="function name..."
        className="h-8 w-28 sm:w-36 bg-white/95 text-slate-900 text-xs sm:text-sm font-bold rounded-lg"
      />
    </div>
  );
}

function FunctionCallEditor({ block }: { block: Block }) {
  const updateBlock = useWorkspaceStore((s) => s.updateBlock);
  const params = (block.params ?? {}) as Record<string, any>;
  const name = (params.name as string) ?? "myFunction";

  return (
    <div className="flex items-center gap-2" onPointerDown={(e) => e.stopPropagation()}>
      <span className="text-xs font-bold">Call</span>
      <Input
        value={name}
        onChange={(e) => updateBlock(block.id, { params: { ...params, name: e.target.value } as any })}
        placeholder="function name..."
        className="h-8 w-28 sm:w-36 bg-white/95 text-slate-900 text-xs sm:text-sm font-bold rounded-lg"
      />
    </div>
  );
}

function ForLoopEditor({ block }: { block: Block }) {
  const updateBlock = useWorkspaceStore((s) => s.updateBlock);
  const params = (block.params ?? {}) as Record<string, any>;
  const varName = (params.variable as string) ?? "i";
  const count = (params.count as number) ?? 5;

  return (
    <div className="flex items-center gap-2 flex-wrap" onPointerDown={(e) => e.stopPropagation()}>
      <span className="text-xs font-bold">var</span>
      <Input
        value={varName}
        onChange={(e) => updateBlock(block.id, { params: { ...params, variable: e.target.value } as any })}
        className="h-8 w-12 bg-white/95 text-slate-900 text-xs sm:text-sm font-bold rounded-lg text-center"
      />
      <span className="text-xs font-bold">1 to</span>
      <AccessibleNumberInput
        value={count}
        min={1}
        max={20}
        label="loop count"
        onChange={(val) => updateBlock(block.id, { params: { ...params, count: val } as any })}
      />
    </div>
  );
}

function ListAddEditor({ block }: { block: Block }) {
  const updateBlock = useWorkspaceStore((s) => s.updateBlock);
  const params = (block.params ?? {}) as Record<string, any>;
  const listName = (params.listName as string) ?? "items";
  const value = (params.value as string) ?? "apple";

  return (
    <div className="flex items-center gap-2 flex-wrap" onPointerDown={(e) => e.stopPropagation()}>
      <Input
        value={value}
        onChange={(e) => updateBlock(block.id, { params: { ...params, value: e.target.value } as any })}
        placeholder="item value..."
        className="h-8 w-24 bg-white/95 text-slate-900 text-xs sm:text-sm font-medium rounded-lg"
      />
      <span className="text-xs font-bold">to list</span>
      <Input
        value={listName}
        onChange={(e) => updateBlock(block.id, { params: { ...params, listName: e.target.value } as any })}
        className="h-8 w-24 bg-white/95 text-slate-900 text-xs sm:text-sm font-bold rounded-lg"
      />
    </div>
  );
}

function ListGetEditor({ block }: { block: Block }) {
  const updateBlock = useWorkspaceStore((s) => s.updateBlock);
  const params = (block.params ?? {}) as Record<string, any>;
  const listName = (params.listName as string) ?? "items";
  const index = (params.index as number) ?? 0;
  const targetVar = (params.targetVar as string) ?? "item";

  return (
    <div className="flex items-center gap-1.5 flex-wrap" onPointerDown={(e) => e.stopPropagation()}>
      <span className="text-xs font-bold">Set</span>
      <Input
        value={targetVar}
        onChange={(e) => updateBlock(block.id, { params: { ...params, targetVar: e.target.value } as any })}
        className="h-8 w-16 bg-white/95 text-slate-900 text-xs sm:text-sm font-medium rounded-lg"
      />
      <span className="text-xs font-bold">= item</span>
      <AccessibleNumberInput
        value={index}
        min={0}
        max={99}
        label="list index"
        onChange={(val) => updateBlock(block.id, { params: { ...params, index: val } as any })}
      />
      <span className="text-xs font-bold">of</span>
      <Input
        value={listName}
        onChange={(e) => updateBlock(block.id, { params: { ...params, listName: e.target.value } as any })}
        className="h-8 w-20 bg-white/95 text-slate-900 text-xs sm:text-sm font-bold rounded-lg"
      />
    </div>
  );
}

function ListRemoveEditor({ block }: { block: Block }) {
  const updateBlock = useWorkspaceStore((s) => s.updateBlock);
  const params = (block.params ?? {}) as Record<string, any>;
  const listName = (params.listName as string) ?? "items";
  const index = (params.index as number) ?? 0;

  return (
    <div className="flex items-center gap-1.5 flex-wrap" onPointerDown={(e) => e.stopPropagation()}>
      <span className="text-xs font-bold">item</span>
      <AccessibleNumberInput
        value={index}
        min={0}
        max={99}
        label="list index"
        onChange={(val) => updateBlock(block.id, { params: { ...params, index: val } as any })}
      />
      <span className="text-xs font-bold">from</span>
      <Input
        value={listName}
        onChange={(e) => updateBlock(block.id, { params: { ...params, listName: e.target.value } as any })}
        className="h-8 w-24 bg-white/95 text-slate-900 text-xs sm:text-sm font-bold rounded-lg"
      />
    </div>
  );
}

const SENSOR_CONDITIONS: Array<{ value: SensorCondition; label: string }> = [
  { value: "wall_ahead", label: "🧱 Wall ahead" },
  { value: "path_clear", label: "🛤️ Path clear" },
  { value: "on_star", label: "⭐ On star" },
  { value: "not_on_star", label: "❌ Not on star" },
  { value: "score_gt_0", label: "📊 score > 0" },
  { value: "score_gte_5", label: "📊 score ≥ 5" },
  { value: "score_gte_10", label: "📊 score ≥ 10" },
];

function ConditionEditor({ block }: { block: Block }) {
  const updateBlock = useWorkspaceStore((s) => s.updateBlock);
  const params = (block.params ?? {}) as Record<string, any>;
  const condition = (params.condition as string) ?? "wall_ahead";
  return (
    <div onPointerDown={(e) => e.stopPropagation()}>
      <Select
        value={condition}
        onValueChange={(value) => updateBlock(block.id, { params: { ...params, condition: value } as any })}
      >
        <SelectTrigger className="h-8 w-36 sm:w-40 bg-white/95 text-slate-900 border-white/30 text-xs sm:text-sm font-semibold rounded-lg">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {SENSOR_CONDITIONS.map((cond) => (
            <SelectItem key={cond.value} value={cond.value}>{cond.label}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function WhileEditor({ block }: { block: Block }) {
  const updateBlock = useWorkspaceStore((s) => s.updateBlock);
  const params = (block.params ?? {}) as Record<string, any>;
  const condition = (params.condition as string) ?? "wall_ahead";
  const maxIterations = (params.maxIterations as number) ?? 20;
  return (
    <div className="flex items-center gap-2 flex-wrap" onPointerDown={(e) => e.stopPropagation()}>
      <Select
        value={condition}
        onValueChange={(value) => updateBlock(block.id, { params: { ...params, condition: value, maxIterations } as any })}
      >
        <SelectTrigger className="h-8 w-32 sm:w-36 bg-white/95 text-slate-900 border-white/30 text-xs sm:text-sm font-semibold rounded-lg">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {SENSOR_CONDITIONS.map((cond) => (
            <SelectItem key={cond.value} value={cond.value}>{cond.label}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      <span className="text-xs font-bold opacity-80">max</span>
      <AccessibleNumberInput
        value={maxIterations}
        min={1}
        max={50}
        label="maximum loop repeats"
        onChange={(value: number) => updateBlock(block.id, { params: { ...params, condition, maxIterations: value } as any })}
      />
    </div>
  );
}

function getBlockIcon(block: Block): string {
  const icons: Record<string, string> = {
    move_forward: "⬆️", move_backward: "⬇️", turn_left: "↩️", turn_right: "↪️",
    wait: "⏸️", say: "💬", change_color: "🎨", play_note: "🎵", celebrate: "🎉",
    repeat: "🔄", if_else: "🤔", sensor_wall_ahead: "👀", sensor_path_clear: "🛤️",
    sensor_on_star: "⭐", while_loop: "🔁", set_variable: "📊", change_variable: "➕",
    show_variable: "💬", math_op: "🔢", math_random: "🎲",
    function_def: "ƒ", function_call: "⚡", for_loop: "🔂",
    list_add: "➕", list_get: "📌", list_remove: "❌",
  };
  return icons[block.kind as string] ?? "🧩";
}