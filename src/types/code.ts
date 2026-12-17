/**
 * @fileoverview Code generation and display type definitions for ParaCode
 *
 * These types describe the output of the code generation system,
 * which converts the block tree into readable Python or JavaScript.
 * The code view uses these types to render syntax-highlighted lines.
 */

// ─────────────────────────────────────────────
// Language Selection
// ─────────────────────────────────────────────

/**
 * The programming language to generate code in.
 * Selected by the player in the code view header.
 */
export type CodeLanguage = "python" | "javascript";

// ─────────────────────────────────────────────
// Syntax Token Types
// ─────────────────────────────────────────────

/**
 * Semantic token types for syntax highlighting.
 * Each token type maps to a colour in the code view.
 *
 * - keyword    — for, def, function, const (purple)
 * - function   — robot.move(), robot.say() (blue)
 * - string     — "hello world" (green)
 * - number     — 4, 100 (orange)
 * - comment    — # comment, // comment (grey)
 * - operator   — =, (, ), :, {, } (white)
 * - plain      — anything else (default text)
 */
export type TokenType =
  | "keyword"
  | "function"
  | "string"
  | "number"
  | "comment"
  | "operator"
  | "plain";

// ─────────────────────────────────────────────
// Code Tokens and Lines
// ─────────────────────────────────────────────

/**
 * A single syntax-highlighted token within a code line.
 */
export interface CodeToken {
  /** The raw text content of this token */
  text: string;

  /** Semantic type used to select the display colour */
  type: TokenType;
}

/**
 * A single line of generated code with full metadata.
 *
 * @remarks
 * Lines include indentation level so the code view can
 * render correct whitespace without injecting raw spaces.
 */
export interface CodeLine {
  /** Unique key for React rendering — matches block ID or generated ID */
  id: string;

  /** Zero-based line number in the complete output */
  lineNumber: number;

  /**
   * Nesting depth.
   * Each level adds 2 spaces (Python) or 4 spaces (JavaScript) indentation.
   */
  indent: number;

  /** Tokenised content of this line for syntax highlighting */
  tokens: CodeToken[];

  /**
   * The block ID this line was generated from.
   * Used to highlight the active line during execution.
   */
  blockId: string | null;

  /**
   * Whether this line is currently active (being executed).
   * Drives the highlight animation in the code view.
   */
  isActive: boolean;

  /** Whether this is a structural line e.g. the closing brace of a for loop */
  isStructural: boolean;
}

// ─────────────────────────────────────────────
// Code Generation Output
// ─────────────────────────────────────────────

/**
 * The complete output from the code generator.
 */
export interface GeneratedCode {
  /** The target language */
  language: CodeLanguage;

  /** All generated lines in order */
  lines: CodeLine[];

  /**
   * The full code as a plain string.
   * Used for clipboard copy and screen reader fallback.
   */
  rawText: string;

  /**
   * Total number of lines including structural lines.
   */
  lineCount: number;
}

// ─────────────────────────────────────────────
// Code Explanation
// ─────────────────────────────────────────────

/**
 * A plain-English explanation of a single block's generated code.
 * Used by the TTS narration and help tooltips.
 */
export interface BlockExplanation {
  /** The block ID being explained */
  blockId: string;

  /** Short one-line explanation suitable for TTS */
  short: string;

  /** Longer explanation shown in the help tooltip */
  long: string;
}

/**
 * Explanation of the full program.
 * Shown in the help modal and read aloud on request.
 */
export interface ProgramExplanation {
  /** A summary of what the whole program does */
  summary: string;

  /** Per-block explanations in execution order */
  blocks: BlockExplanation[];
}