/**
 * @fileoverview Program execution engine for ParaCode
 *
 * Handles step-by-step execution, multi-step movement, repeat loops,
 * for-loops, function calls with stack-depth checks, lists, conditionals,
 * sensors, and variable tracking.
 */

import type {
  Block,
  RobotState,
  Level,
  ExecutionStatus,
  PlayNoteParams,
  EarnedBadge,
  ForLoopParams,
  FunctionDefParams,
  FunctionCallParams,
} from "@/types";
import {
  executeStep,
  validateBlocks,
  evaluateSensorCondition,
  buildPostRunHint,
} from "@/lib/robotLogic";
import { setActiveCodeLine, generateCode } from "@/lib/codegen";
import { sleep } from "@/lib/utils";
import { BADGES } from "@/data/badges";
import type { GeneratedCode } from "@/types";

export const DEFAULT_STEP_DELAY_MS = 700;
export const MIN_STEP_DELAY_MS = 200;
export const MAX_STEP_DELAY_MS = 2000;
const MAX_CALL_STACK_DEPTH = 10;

export interface ExecutionCallbacks {
  onStateUpdate: (state: RobotState) => void;
  onActiveBlockChange: (blockId: string | null) => void;
  onCodeUpdate: (code: GeneratedCode) => void;
  onStatusChange: (status: ExecutionStatus) => void;
  onMessage: (message: string) => void;
  onPlayNote: (note: string, duration: number) => void;
  onComplete: (finalState: RobotState, stepsUsed: number) => void;
  onError: (message: string) => void;
  onBadgeEarned: (badge: EarnedBadge) => void;
  onHint?: (message: string) => void;
}

export interface ExecutionSession {
  cancel: () => void;
  pause: () => void;
  resume: () => void;
  isPaused: () => boolean;
}

export function checkBadges(
  levelId: string,
  blocksUsed: number,
  usedBlockKinds: Set<string>,
  completedLevelIds: Set<string>,
  alreadyEarnedIds: Set<string>,
): EarnedBadge[] {
  const now = new Date().toISOString();
  const newBadges: EarnedBadge[] = [];

  for (const badge of BADGES) {
    if (alreadyEarnedIds.has(badge.id)) continue;

    let earned = false;
    const { trigger } = badge;

    switch (trigger.type) {
      case "level_complete":
        earned = trigger.levelId === levelId;
        break;
      case "levels_complete_count":
        earned = completedLevelIds.size >= trigger.count;
        break;
      case "block_used":
        earned = usedBlockKinds.has(trigger.blockKind);
        break;
      case "block_count_under":
        earned = blocksUsed <= trigger.maxBlocks;
        break;
      case "no_mistakes":
        earned = trigger.levelId === levelId;
        break;
      default:
        earned = false;
        break;
    }

    if (earned) {
      newBadges.push({ badgeId: badge.id, earnedAt: now, seen: false });
    }
  }

  return newBadges;
}

/**
 * Traverses blocks to build a map of function definitions: name -> Block
 */
function buildFunctionsMap(blocks: Block[], map: Map<string, Block> = new Map()): Map<string, Block> {
  for (const b of blocks) {
    if (b.kind === "function_def") {
      const params = (b.params ?? {}) as FunctionDefParams;
      const fnName = params.name || "myFunction";
      map.set(fnName, b);
    }
    if (b.children?.length) buildFunctionsMap(b.children, map);
    if (b.elseChildren?.length) buildFunctionsMap(b.elseChildren, map);
  }
  return map;
}

async function executeBlockWithContext(
  block: Block,
  state: { current: RobotState },
  level: Level,
  callbacks: ExecutionCallbacks,
  stepDelayMs: number,
  cancelledRef: { value: boolean },
  stepCounter: { value: number },
  functionsMap: Map<string, Block>,
  callStackDepth: number = 0,
): Promise<"continue" | "error"> {
  if (cancelledRef.value) return "continue";

  // ─── Function Definition Block (declaration skipped during linear execution) ───
  if (block.kind === "function_def") {
    callbacks.onActiveBlockChange(block.id);
    const params = (block.params ?? {}) as FunctionDefParams;
    callbacks.onMessage(`Defined function: ${params.name || "myFunction"}`);
    await sleep(stepDelayMs);
    stepCounter.value++;
    return "continue";
  }

  // ─── Function Call Block ───
  if (block.kind === "function_call") {
    if (callStackDepth >= MAX_CALL_STACK_DEPTH) {
      callbacks.onError("Function recursion limit reached!");
      callbacks.onStatusChange("error");
      return "error";
    }

    const params = (block.params ?? {}) as FunctionCallParams;
    const fnName = params.name || "myFunction";
    const targetFnDef = functionsMap.get(fnName);

    callbacks.onActiveBlockChange(block.id);

    if (!targetFnDef) {
      callbacks.onMessage(`💡 Tip: Function "${fnName}" is not defined! Add a Define Function block.`);
      await sleep(stepDelayMs);
      stepCounter.value++;
      return "continue";
    }

    callbacks.onMessage(`Calling function: ${fnName}()`);
    await sleep(stepDelayMs);

    for (const childBlock of targetFnDef.children) {
      if (cancelledRef.value) return "continue";
      const childResult = await executeBlockWithContext(
        childBlock, state, level, callbacks, stepDelayMs, cancelledRef, stepCounter, functionsMap, callStackDepth + 1
      );
      if (childResult === "error") return childResult;
    }

    stepCounter.value++;
    return "continue";
  }

  // ─── For Loop ───
  if (block.kind === "for_loop") {
    const params = (block.params ?? {}) as ForLoopParams;
    const varName = params.varName || "i";
    const from = params.from ?? 1;
    const to = params.to ?? 5;
    const step = Math.max(1, params.step ?? 1);

    callbacks.onActiveBlockChange(block.id);

    for (let val = from; val <= to; val += step) {
      if (cancelledRef.value) return "continue";

      // Update for-loop variable on state
      const currentVars = ((state.current as any).variables ?? {}) as Record<string, number>;
      state.current = {
        ...state.current,
        variables: { ...currentVars, [varName]: val },
      } as any;
      callbacks.onStateUpdate(state.current);
      callbacks.onMessage(`For ${varName} = ${val} (to ${to})`);

      for (const childBlock of block.children) {
        if (cancelledRef.value) return "continue";
        const childResult = await executeBlockWithContext(
          childBlock, state, level, callbacks, stepDelayMs, cancelledRef, stepCounter, functionsMap, callStackDepth
        );
        if (childResult === "error") return childResult;
      }
    }

    stepCounter.value++;
    return "continue";
  }

  // ─── Handle Movement Blocks with Step Parameter ───
  if (block.kind === "move_forward" || block.kind === "move_backward") {
    const params = (block.params ?? {}) as { steps?: number };
    const stepCount = Math.max(1, Math.min(params.steps ?? 1, 20));

    for (let s = 0; s < stepCount; s++) {
      if (cancelledRef.value) return "continue";

      callbacks.onActiveBlockChange(block.id);
      const result = executeStep(block, state.current, level);

      if (!result.success || result.nextState === null) {
        callbacks.onError(result.message);
        callbacks.onStatusChange("error");
        callbacks.onActiveBlockChange(null);
        const hint = buildPostRunHint(level, [block]);
        callbacks.onHint?.(hint);
        callbacks.onMessage(hint);
        return "error";
      }

      state.current = result.nextState;
      callbacks.onStateUpdate(state.current);
      callbacks.onMessage(
        stepCount > 1
          ? `${result.message} (${s + 1}/${stepCount})`
          : result.message
      );
      stepCounter.value++;

      await sleep(stepDelayMs);
    }
    return "continue";
  }

  // ─── Handle If / Else ───
  if (block.kind === "if_else") {
    const params = (block.params ?? {}) as Record<string, any>;
    const condition = params.condition ?? "wall_ahead";
    const conditionMet = evaluateSensorCondition(condition, state.current, level);

    callbacks.onActiveBlockChange(block.id);
    callbacks.onMessage(`Checking: ${condition} → ${conditionMet ? "TRUE" : "FALSE"}`);
    await sleep(stepDelayMs);

    const branchBlocks = conditionMet ? block.children : block.elseChildren ?? [];
    for (const childBlock of branchBlocks) {
      if (cancelledRef.value) return "continue";
      const childResult = await executeBlockWithContext(
        childBlock, state, level, callbacks, stepDelayMs, cancelledRef, stepCounter, functionsMap, callStackDepth
      );
      if (childResult === "error") return childResult;
    }
    stepCounter.value++;
    return "continue";
  }

  // ─── Handle While Loops ───
  if (block.kind === "while_loop") {
    const params = (block.params ?? {}) as Record<string, any>;
    const condition = params.condition ?? "path_clear";
    const maxIter = Math.min(params.maxIterations ?? 20, 50);

    let iteration = 0;
    while (iteration < maxIter) {
      if (cancelledRef.value) return "continue";
      if (!evaluateSensorCondition(condition, state.current, level)) break;

      callbacks.onActiveBlockChange(block.id);
      callbacks.onMessage(`While ${condition}: iteration ${iteration + 1}`);

      for (const childBlock of block.children) {
        if (cancelledRef.value) return "continue";
        const childResult = await executeBlockWithContext(
          childBlock, state, level, callbacks, stepDelayMs, cancelledRef, stepCounter, functionsMap, callStackDepth
        );
        if (childResult === "error") return childResult;
      }
      iteration++;
    }
    stepCounter.value++;
    return "continue";
  }

  // ─── Handle Repeat Loops ───
  if (block.kind === "repeat") {
    const params = (block.params ?? {}) as Record<string, any>;
    const count = Math.max(1, Math.min(params.count ?? 3, 20));

    for (let i = 0; i < count; i++) {
      if (cancelledRef.value) return "continue";

      callbacks.onActiveBlockChange(block.id);
      callbacks.onMessage(`Repeat: iteration ${i + 1} of ${count}`);

      for (const childBlock of block.children) {
        if (cancelledRef.value) return "continue";
        const childResult = await executeBlockWithContext(
          childBlock, state, level, callbacks, stepDelayMs, cancelledRef, stepCounter, functionsMap, callStackDepth
        );
        if (childResult === "error") return childResult;
      }
    }
    stepCounter.value++;
    return "continue";
  }

  // ─── Handle Play Note ───
  if (block.kind === "play_note") {
    const params = (block.params ?? {}) as PlayNoteParams;
    callbacks.onPlayNote(params.note || "C4", params.duration ?? 500);
  }

  // ─── Handle Sensor Blocks ───
  if (block.kind.startsWith("sensor_")) {
    callbacks.onActiveBlockChange(block.id);
    const result = evaluateSensorCondition(block.kind.replace("sensor_", ""), state.current, level);
    callbacks.onMessage(`Sensor: ${block.label} → ${result ? "TRUE" : "FALSE"}`);
    await sleep(stepDelayMs);
    stepCounter.value++;
    return "continue";
  }

  // ─── Handle Standard Blocks ───
  callbacks.onActiveBlockChange(block.id);
  const result = executeStep(block, state.current, level);

  if (!result.success || result.nextState === null) {
    callbacks.onError(result.message);
    callbacks.onStatusChange("error");
    callbacks.onActiveBlockChange(null);
    const hint = buildPostRunHint(level, [block]);
    callbacks.onHint?.(hint);
    callbacks.onMessage(hint);
    return "error";
  }

  state.current = result.nextState;
  callbacks.onStateUpdate(state.current);
  callbacks.onMessage(result.message);
  stepCounter.value++;

  await sleep(stepDelayMs);
  return "continue";
}

export function startExecution(
  blocks: Block[],
  initialState: RobotState,
  level: Level,
  callbacks: ExecutionCallbacks,
  language: "python" | "javascript" = "python",
  stepDelayMs: number = DEFAULT_STEP_DELAY_MS,
): ExecutionSession {
  const { hardErrors, hints } = validateBlocks(blocks, level);

  if (hardErrors.length > 0) {
    callbacks.onMessage(hardErrors[0] ?? "Cannot run this program.");
    return { cancel: () => {}, pause: () => {}, resume: () => {}, isPaused: () => false };
  }

  if (hints.length > 0) {
    const tip = `💡 Tip: ${hints[0]}`;
    callbacks.onHint?.(tip);
    callbacks.onMessage(tip);
  }

  const initialCode = generateCode(blocks, language);
  callbacks.onCodeUpdate(initialCode);
  callbacks.onStatusChange("running");

  const cancelledRef = { value: false };
  let paused = false;
  let pauseResolve: (() => void) | null = null;

  (async () => {
    const state = { current: { ...initialState } };
    const stepCounter = { value: 0 };
    const functionsMap = buildFunctionsMap(blocks);

    for (const block of blocks) {
      if (cancelledRef.value) break;

      if (paused) {
        await new Promise<void>((resolve) => { pauseResolve = resolve; });
      }

      if (cancelledRef.value) break;

      const updatedCode = setActiveCodeLine(initialCode, block.id);
      callbacks.onCodeUpdate(updatedCode);

      const result = await executeBlockWithContext(
        block, state, level, callbacks, stepDelayMs, cancelledRef, stepCounter, functionsMap, 0
      );

      if (result === "error") return;
    }

    if (!cancelledRef.value) {
      callbacks.onActiveBlockChange(null);
      callbacks.onCodeUpdate(setActiveCodeLine(initialCode, null));

      // Win condition: robot is standing on the goal star at the end
      const isOnStar =
        state.current.position.x === level.goalPosition.x &&
        state.current.position.y === level.goalPosition.y;

      if (isOnStar) {
        callbacks.onStatusChange("complete");
        callbacks.onComplete(state.current, stepCounter.value);
      } else {
        callbacks.onStatusChange("idle");
        const hint = buildPostRunHint(level, blocks);
        callbacks.onHint?.(hint);
        callbacks.onMessage(hint);
      }
    }
  })();

  return {
    cancel: () => {
      cancelledRef.value = true;
      if (pauseResolve) { pauseResolve(); pauseResolve = null; }
    },
    pause: () => { paused = true; },
    resume: () => {
      paused = false;
      if (pauseResolve) { pauseResolve(); pauseResolve = null; }
    },
    isPaused: () => paused,
  };
}

export function calculateStars(
  level: Level,
  blocksUsed: number,
  usedBlockKinds: Set<string>,
): number {
  let stars = 1;
  const { constraints } = level;
  if (!constraints) return stars;

  if (constraints.maxBlocks === undefined || blocksUsed <= constraints.maxBlocks) {
    stars++;
  }
  if (!constraints.requiredBlocks || constraints.requiredBlocks.every((k) => usedBlockKinds.has(k))) {
    stars++;
  }
  return Math.min(stars, 3);
}