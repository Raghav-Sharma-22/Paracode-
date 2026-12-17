/**
 * @fileoverview Robot movement and state logic for ParaCode
 */

import type {
  RobotState,
  Block,
  StepResult,
  GridPosition,
  Level,
  SayParams,
  ChangeColorParams,
  PlayNoteParams,
  ListAddParams,
  ListGetParams,
  ListRemoveParams,
} from "@/types";
import {
  DIRECTION_DELTAS,
  turnLeft,
  turnRight,
  isWithinBounds,
} from "@/constants/directions";
import {
  EXECUTION_MESSAGES,
  ERROR_MESSAGES,
} from "@/constants/messages";
import { positionsEqual, positionToKey } from "@/lib/utils";

export function createInitialRobotState(level: Level): RobotState {
  return {
    position: { ...level.robotStart.position },
    direction: level.robotStart.direction,
    appearance: {
      color: "#6366f1",
      isCelebrating: false,
    },
    speechBubble: {
      text: "",
      visible: false,
      duration: 1500,
    },
    isMoving: false,
    hasReachedGoal: false,
    trail: [{ ...level.robotStart.position }],
    variables: {},
    lists: {},
  } as RobotState & {
    variables?: Record<string, number>;
    lists?: Record<string, (string | number)[]>;
  };
}

function buildWallSet(level: Level): Map<string, string> {
  const map = new Map<string, string>();
  if (level.cells) {
    for (const cell of level.cells) {
      map.set(positionToKey(cell.position), cell.type);
    }
  }
  return map;
}

function executeMoveForward(
  state: RobotState,
  level: Level,
  cellMap: Map<string, string>,
): StepResult {
  const delta = DIRECTION_DELTAS[state.direction];
  const nextPosition: GridPosition = {
    x: state.position.x + delta.x,
    y: state.position.y + delta.y,
  };

  if (!isWithinBounds(nextPosition, level.gridSize.width, level.gridSize.height)) {
    return { success: false, nextState: null, message: ERROR_MESSAGES.OFF_GRID, reachedGoal: false };
  }

  const cellType = cellMap.get(positionToKey(nextPosition));
  if (cellType === "wall") {
    return { success: false, nextState: null, message: ERROR_MESSAGES.HIT_WALL, reachedGoal: false };
  }
  if (cellType === "water") {
    return { success: false, nextState: null, message: "Splash! Robot fell into the water!", reachedGoal: false };
  }

  const reachedGoal = positionsEqual(nextPosition, level.goalPosition);

  const nextState: RobotState = {
    ...state,
    position: nextPosition,
    speechBubble: { ...state.speechBubble, visible: false },
    appearance: { ...state.appearance, isCelebrating: false },
    hasReachedGoal: reachedGoal,
    trail: [...state.trail, nextPosition],
  };

  return { success: true, nextState, message: EXECUTION_MESSAGES.STEP_MOVE_FORWARD(state.direction), reachedGoal };
}

function executeMoveBackward(
  state: RobotState,
  level: Level,
  cellMap: Map<string, string>,
): StepResult {
  const delta = DIRECTION_DELTAS[state.direction];
  const nextPosition: GridPosition = {
    x: state.position.x - delta.x,
    y: state.position.y - delta.y,
  };

  if (!isWithinBounds(nextPosition, level.gridSize.width, level.gridSize.height)) {
    return { success: false, nextState: null, message: ERROR_MESSAGES.OFF_GRID, reachedGoal: false };
  }

  const cellType = cellMap.get(positionToKey(nextPosition));
  if (cellType === "wall") {
    return { success: false, nextState: null, message: ERROR_MESSAGES.HIT_WALL, reachedGoal: false };
  }
  if (cellType === "water") {
    return { success: false, nextState: null, message: "Splash! Robot fell into the water!", reachedGoal: false };
  }

  const reachedGoal = positionsEqual(nextPosition, level.goalPosition);

  const nextState: RobotState = {
    ...state,
    position: nextPosition,
    speechBubble: { ...state.speechBubble, visible: false },
    appearance: { ...state.appearance, isCelebrating: false },
    hasReachedGoal: reachedGoal,
    trail: [...state.trail, nextPosition],
  };

  return { success: true, nextState, message: EXECUTION_MESSAGES.STEP_MOVE_BACKWARD(state.direction), reachedGoal };
}

function executeTurnLeft(state: RobotState): StepResult {
  const newDirection = turnLeft(state.direction);
  return {
    success: true,
    nextState: {
      ...state,
      direction: newDirection,
      speechBubble: { ...state.speechBubble, visible: false },
      appearance: { ...state.appearance, isCelebrating: false },
    },
    message: EXECUTION_MESSAGES.STEP_TURN_LEFT(newDirection),
    reachedGoal: false,
  };
}

function executeTurnRight(state: RobotState): StepResult {
  const newDirection = turnRight(state.direction);
  return {
    success: true,
    nextState: {
      ...state,
      direction: newDirection,
      speechBubble: { ...state.speechBubble, visible: false },
      appearance: { ...state.appearance, isCelebrating: false },
    },
    message: EXECUTION_MESSAGES.STEP_TURN_RIGHT(newDirection),
    reachedGoal: false,
  };
}

function executeWait(state: RobotState): StepResult {
  return {
    success: true,
    nextState: {
      ...state,
      speechBubble: { ...state.speechBubble, visible: false },
      appearance: { ...state.appearance, isCelebrating: false },
    },
    message: EXECUTION_MESSAGES.STEP_WAIT,
    reachedGoal: false,
  };
}

function executeSay(state: RobotState, block: Block): StepResult {
  const params = block.params as SayParams;
  const message = params.message || "Hello!";

  return {
    success: true,
    nextState: {
      ...state,
      speechBubble: { text: message, visible: true, duration: 1500 },
      appearance: { ...state.appearance, isCelebrating: false },
    },
    message: EXECUTION_MESSAGES.STEP_SAY(message),
    reachedGoal: false,
  };
}

function executeChangeColor(state: RobotState, block: Block): StepResult {
  const params = block.params as ChangeColorParams;
  const color = params.color || "#6366f1";

  return {
    success: true,
    nextState: {
      ...state,
      speechBubble: { ...state.speechBubble, visible: false },
      appearance: { ...state.appearance, color, isCelebrating: false },
    },
    message: EXECUTION_MESSAGES.STEP_CHANGE_COLOR(color),
    reachedGoal: false,
  };
}

function executePlayNote(state: RobotState, block: Block): StepResult {
  const params = block.params as PlayNoteParams;
  const note = params.note || "C4";

  return {
    success: true,
    nextState: {
      ...state,
      speechBubble: { ...state.speechBubble, visible: false },
      appearance: { ...state.appearance, isCelebrating: false },
    },
    message: EXECUTION_MESSAGES.STEP_PLAY_NOTE(note),
    reachedGoal: false,
  };
}

function executeCelebrate(state: RobotState): StepResult {
  return {
    success: true,
    nextState: {
      ...state,
      speechBubble: { ...state.speechBubble, visible: false },
      appearance: { ...state.appearance, isCelebrating: true },
    },
    message: EXECUTION_MESSAGES.STEP_CELEBRATE,
    reachedGoal: false,
  };
}

export function executeStep(block: Block, state: RobotState, level: Level): StepResult {
  const cellMap = buildWallSet(level);
  const extState = state as RobotState & {
    variables?: Record<string, number>;
    lists?: Record<string, (string | number)[]>;
  };

  switch (block.kind) {
    case "move_forward": return executeMoveForward(state, level, cellMap);
    case "move_backward": return executeMoveBackward(state, level, cellMap);
    case "turn_left": return executeTurnLeft(state);
    case "turn_right": return executeTurnRight(state);
    case "wait": return executeWait(state);
    case "say": return executeSay(state, block);
    case "change_color": return executeChangeColor(state, block);
    case "play_note": return executePlayNote(state, block);
    case "celebrate": return executeCelebrate(state);

    case "repeat":
    case "for_loop":
    case "if_else":
    case "while_loop":
    case "function_def":
    case "function_call":
      return { success: true, nextState: state, message: "Handled by engine", reachedGoal: false };

    case "sensor_wall_ahead":
    case "sensor_path_clear":
    case "sensor_on_star":
      return { success: true, nextState: state, message: "Sensor check", reachedGoal: false };

    case "set_variable": {
      const params = (block.params ?? {}) as { name?: string; value?: number };
      const varName = params.name || "score";
      const varValue = params.value ?? 0;
      const currentVars = extState.variables ?? {};

      return {
        success: true,
        nextState: {
          ...state,
          variables: { ...currentVars, [varName]: varValue },
          speechBubble: { text: `${varName} = ${varValue}`, visible: true, duration: 1500 },
        } as any,
        message: `Set ${varName} to ${varValue}`,
        reachedGoal: false,
      };
    }

    case "change_variable": {
      const params = (block.params ?? {}) as { name?: string; amount?: number };
      const varName = params.name || "score";
      const varAmount = params.amount ?? 1;
      const currentVars = extState.variables ?? {};
      const newVal = (currentVars[varName] ?? 0) + varAmount;

      return {
        success: true,
        nextState: {
          ...state,
          variables: { ...currentVars, [varName]: newVal },
          speechBubble: { text: `${varName} ${varAmount >= 0 ? "+" : ""}${varAmount}`, visible: true, duration: 1500 },
        } as any,
        message: `Changed ${varName} by ${varAmount}`,
        reachedGoal: false,
      };
    }

    case "show_variable": {
      const params = (block.params ?? {}) as { name?: string };
      const varName = params.name || "score";
      const currentVars = extState.variables ?? {};
      const val = currentVars[varName] ?? 0;

      return {
        success: true,
        nextState: {
          ...state,
          speechBubble: { text: `${varName}: ${val}`, visible: true, duration: 1500 },
        },
        message: `Showing ${varName}: ${val}`,
        reachedGoal: false,
      };
    }

    case "math_op": {
      const params = (block.params ?? {}) as Record<string, any>;
      const targetVar = params.targetVar || "score";
      const left = params.left ?? 5;
      const right = params.right ?? 3;
      const op = params.op || "+";
      let result = 0;

      if (op === "+") result = left + right;
      else if (op === "-") result = left - right;
      else if (op === "*") result = left * right;
      else if (op === "/") result = right !== 0 ? Math.floor(left / right) : 0;

      const currentVars = extState.variables ?? {};

      return {
        success: true,
        nextState: {
          ...state,
          variables: { ...currentVars, [targetVar]: result },
          speechBubble: { text: `${targetVar} = ${left} ${op} ${right} (${result})`, visible: true, duration: 1500 },
        } as any,
        message: `Set ${targetVar} = ${left} ${op} ${right} → ${result}`,
        reachedGoal: false,
      };
    }

    case "math_random": {
      const params = (block.params ?? {}) as Record<string, any>;
      const targetVar = params.targetVar || "score";
      const min = params.min ?? 1;
      const max = params.max ?? 10;
      const result = Math.floor(Math.random() * (max - min + 1)) + min;
      const currentVars = extState.variables ?? {};

      return {
        success: true,
        nextState: {
          ...state,
          variables: { ...currentVars, [targetVar]: result },
          speechBubble: { text: `${targetVar} = random(${min}..${max}) → ${result}`, visible: true, duration: 1500 },
        } as any,
        message: `Set ${targetVar} to random number: ${result}`,
        reachedGoal: false,
      };
    }

    // ─── Sprint B: List Blocks ───
    case "list_add": {
      const params = (block.params ?? {}) as ListAddParams;
      const listName = params.listName || "myList";
      const item = params.item ?? "star";
      const currentLists = extState.lists ?? {};
      const listItems = currentLists[listName] ? [...currentLists[listName]] : [];
      listItems.push(item);

      return {
        success: true,
        nextState: {
          ...state,
          lists: { ...currentLists, [listName]: listItems },
          speechBubble: { text: `Added ${item} to ${listName}`, visible: true, duration: 1500 },
        } as any,
        message: `Added "${item}" to list "${listName}"`,
        reachedGoal: false,
      };
    }

    case "list_get": {
      const params = (block.params ?? {}) as ListGetParams;
      const listName = params.listName || "myList";
      const index = Math.max(1, params.index ?? 1);
      const targetVar = params.targetVar || "item";
      const currentLists = extState.lists ?? {};
      const listItems = currentLists[listName] ?? [];
      const val = listItems[index - 1] ?? 0;
      const currentVars = extState.variables ?? {};

      const numVal = typeof val === "number" ? val : parseFloat(String(val)) || 0;

      return {
        success: true,
        nextState: {
          ...state,
          variables: { ...currentVars, [targetVar]: numVal },
          speechBubble: { text: `${targetVar} = ${listName}[${index}] (${val})`, visible: true, duration: 1500 },
        } as any,
        message: `Got item ${index} from "${listName}" → ${val}`,
        reachedGoal: false,
      };
    }

    case "list_remove": {
      const params = (block.params ?? {}) as ListRemoveParams;
      const listName = params.listName || "myList";
      const index = Math.max(1, params.index ?? 1);
      const currentLists = extState.lists ?? {};
      const listItems = currentLists[listName] ? [...currentLists[listName]] : [];

      if (index <= listItems.length) {
        listItems.splice(index - 1, 1);
      }

      return {
        success: true,
        nextState: {
          ...state,
          lists: { ...currentLists, [listName]: listItems },
          speechBubble: { text: `Removed item ${index} from ${listName}`, visible: true, duration: 1500 },
        } as any,
        message: `Removed item at index ${index} from list "${listName}"`,
        reachedGoal: false,
      };
    }

    default:
      return { success: false, nextState: null, message: ERROR_MESSAGES.EXECUTION_ERROR, reachedGoal: false };
  }
}

export function flattenBlocks(blocks: Block[], depth: number = 0): Block[] {
  const result: Block[] = [];
  for (const block of blocks) {
    if (block.kind === "repeat") {
      const params = (block.params ?? {}) as { count?: number };
      const count = Math.max(1, Math.min(params.count ?? 3, 20));
      for (let i = 0; i < count; i++) {
        result.push(...flattenBlocks(block.children, depth + 1));
      }
    } else {
      result.push(block);
    }
  }
  return result;
}

export interface ValidationResult {
  hardErrors: string[];
  hints: string[];
}

const BLOCK_NICE_NAMES: Record<string, string> = {
  move_forward: "Move Forward", move_backward: "Move Backward",
  turn_left: "Turn Left", turn_right: "Turn Right",
  wait: "Wait", say: "Say", change_color: "Change Color",
  play_note: "Play Note", celebrate: "Celebrate", repeat: "Repeat",
  for_loop: "For Loop", if_else: "If / Else", while_loop: "While",
  sensor_wall_ahead: "Wall Ahead", sensor_path_clear: "Path Clear",
  sensor_on_star: "On Star", set_variable: "Set Variable",
  change_variable: "Change Variable", show_variable: "Show Variable",
  math_op: "Math Op", math_random: "Random Number",
  function_def: "Define Function", function_call: "Call Function",
  list_add: "Add to List", list_get: "Get from List", list_remove: "Remove from List",
};

function niceName(kind: string): string {
  return BLOCK_NICE_NAMES[kind] ?? kind.replace(/_/g, " ");
}

export function validateBlocks(blocks: Block[], level: Level): ValidationResult {
  const hardErrors: string[] = [];
  const hints: string[] = [];

  if (blocks.length === 0) {
    hardErrors.push("Add some blocks first, then press Run!");
    return { hardErrors, hints };
  }

  const { constraints } = level;
  if (!constraints) return { hardErrors, hints };

  const totalCount = countBlocksRecursive(blocks);
  const usedKinds = collectBlockKinds(blocks);

  if (constraints.maxBlocks !== undefined && totalCount > constraints.maxBlocks) {
    hints.push(`This level works best with ${constraints.maxBlocks} blocks or fewer. Try a Repeat block!`);
  }
  if (constraints.forbiddenBlocks) {
    for (const forbidden of constraints.forbiddenBlocks) {
      if (usedKinds.has(forbidden)) {
        hints.push(`Hint: Try solving this without the "${niceName(forbidden)}" block.`);
      }
    }
  }
  if (constraints.requiredBlocks) {
    for (const required of constraints.requiredBlocks) {
      if (!usedKinds.has(required)) {
        hints.push(`This level wants you to practice the "${niceName(required)}" block!`);
      }
    }
  }
  return { hardErrors, hints };
}

export function validateBlocksLegacy(blocks: Block[], level: Level): string[] {
  const { hardErrors, hints } = validateBlocks(blocks, level);
  return [...hardErrors, ...hints];
}

function countBlocksRecursive(blocks: Block[]): number {
  return blocks.reduce((total, block) => total + 1 + countBlocksRecursive(block.children) + countBlocksRecursive(block.elseChildren ?? []), 0);
}

function collectBlockKinds(blocks: Block[]): Set<string> {
  const kinds = new Set<string>();
  for (const block of blocks) {
    kinds.add(block.kind);
    for (const kind of collectBlockKinds(block.children)) kinds.add(kind);
    if (block.elseChildren) {
      for (const kind of collectBlockKinds(block.elseChildren)) kinds.add(kind);
    }
  }
  return kinds;
}

export function buildPostRunHint(level: Level, blocks: Block[]): string {
  const { hints } = validateBlocks(blocks, level);
  if (hints.length > 0) return `💡 ${hints[0]}`;
  return "💡 Program finished — try different numbers, turns, or paths!";
}

export function evaluateSensorCondition(condition: string, state: RobotState, level: Level): boolean {
  const cellMap = buildWallSet(level);
  const delta = DIRECTION_DELTAS[state.direction];
  const nextPosition: GridPosition = { x: state.position.x + delta.x, y: state.position.y + delta.y };

  const isNextInBounds = isWithinBounds(nextPosition, level.gridSize.width, level.gridSize.height);
  const cellType = cellMap.get(positionToKey(nextPosition));
  const isNextBlocked = cellType === "wall" || cellType === "water";

  const currentVars = ((state as any).variables ?? {}) as Record<string, number>;
  const currentScore = currentVars["score"] ?? 0;

  switch (condition) {
    case "wall_ahead": return !isNextInBounds || isNextBlocked;
    case "path_clear": return isNextInBounds && !isNextBlocked;
    case "on_star": return positionsEqual(state.position, level.goalPosition);
    case "not_on_star": return !positionsEqual(state.position, level.goalPosition);
    case "score_gt_0": return currentScore > 0;
    case "score_gte_5": return currentScore >= 5;
    case "score_gte_10": return currentScore >= 10;
    default: return false;
  }
}