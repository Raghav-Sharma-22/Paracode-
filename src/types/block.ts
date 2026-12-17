/**
 * @fileoverview Programming block type definitions for ParaCode
 */

export type BlockKind =
  | "move_forward"
  | "move_backward"
  | "turn_left"
  | "turn_right"
  | "wait"
  | "say"
  | "change_color"
  | "play_note"
  | "celebrate"
  | "repeat"
  | "if_else"
  | "sensor_wall_ahead"
  | "sensor_path_clear"
  | "sensor_on_star"
  | "while_loop"
  | "set_variable"
  | "change_variable"
  | "show_variable"
  // 🟢 Sprint A: Operators
  | "math_op"
  | "math_random"
  // 🟢 Sprint B: Functions, Lists & For Loops
  | "function_def"
  | "function_call"
  | "for_loop"
  | "list_add"
  | "list_get"
  | "list_remove";

export type BlockCategory =
  | "motion"
  | "looks"
  | "sound"
  | "control"
  | "sensors"
  | "logic"
  | "variables"
  | "operators"
  | "functions"
  | "lists";

export type MathOperator = "+" | "-" | "*" | "/";

export type SensorCondition =
  | "wall_ahead"
  | "path_clear"
  | "on_star"
  | "not_on_star"
  // 🟢 Sprint A: Variable Compare Conditions
  | "score_gt_0"
  | "score_gte_5"
  | "score_gte_10";

export interface SayParams {
  message: string;
}

export interface ChangeColorParams {
  color: string;
}

export type MusicalNote = "C4" | "D4" | "E4" | "F4" | "G4" | "A4" | "B4" | "C5";

export interface PlayNoteParams {
  note: MusicalNote;
  duration?: number;
}

export interface RepeatParams {
  count: number;
}

export interface IfElseParams {
  condition?: SensorCondition | string;
}

export interface WhileLoopParams {
  condition?: SensorCondition | string;
  maxIterations?: number;
}

export interface SetVariableParams {
  name: string;
  value: number;
}

export interface ChangeVariableParams {
  name: string;
  amount: number;
}

export interface ShowVariableParams {
  name: string;
}

export interface MathOpParams {
  targetVar: string;
  left: number;
  op: MathOperator;
  right: number;
}

export interface MathRandomParams {
  targetVar: string;
  min: number;
  max: number;
}

// 🟢 Sprint B Parameter Interfaces
export interface FunctionDefParams {
  name: string;
}

export interface FunctionCallParams {
  name: string;
}

export interface ForLoopParams {
  varName: string;
  from: number;
  to: number;
  step: number;
}

export interface ListAddParams {
  listName: string;
  item: string | number;
}

export interface ListGetParams {
  listName: string;
  index: number;
  targetVar: string;
}

export interface ListRemoveParams {
  listName: string;
  index: number;
}

export type BlockParams =
  | SayParams
  | ChangeColorParams
  | PlayNoteParams
  | RepeatParams
  | IfElseParams
  | WhileLoopParams
  | SetVariableParams
  | ChangeVariableParams
  | ShowVariableParams
  | MathOpParams
  | MathRandomParams
  | FunctionDefParams
  | FunctionCallParams
  | ForLoopParams
  | ListAddParams
  | ListGetParams
  | ListRemoveParams
  | Record<string, any>;

export interface Block {
  id: string;
  kind: BlockKind;
  category: BlockCategory;
  label: string;
  params: BlockParams;
  children: Block[];
  elseChildren?: Block[];
  isDragging?: boolean;
  isActive?: boolean;
}

export interface PaletteBlockDefinition {
  kind: BlockKind;
  category: BlockCategory;
  label: string;
  defaultParams: BlockParams;
}

export interface PaletteDragData {
  type: "palette";
  definition: PaletteBlockDefinition;
}

export interface WorkspaceDragData {
  type: "workspace";
  blockId: string;
  sourceIndex: number;
}

export type DragData = PaletteDragData | WorkspaceDragData;

export interface ExecutionStep {
  blockId: string;
  lineIndex?: number;
}