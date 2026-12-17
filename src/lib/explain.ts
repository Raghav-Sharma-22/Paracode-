/**
 * @fileoverview Plain-English explanation generator for ParaCode
 *
 * Converts blocks and code into beginner-friendly explanations.
 * Used by the TTS narration and the help modal to describe
 * what each block does in the context of the current program.
 */

import type {
  Block,
  BlockExplanation,
  ProgramExplanation,
  SayParams,
  ChangeColorParams,
  PlayNoteParams,
  RepeatParams,
} from "@/types";
import { flattenBlocks } from "@/lib/robotLogic";

// ─────────────────────────────────────────────
// Single Block Explanation
// ─────────────────────────────────────────────

/**
 * Generates a plain-English explanation for a single block.
 *
 * @param block - The block to explain
 * @returns BlockExplanation with short (TTS) and long (tooltip) versions
 *
 * @example
 * ```ts
 * explainBlock(moveForwardBlock)
 * // → { short: "Move forward one step", long: "The robot moves one cell..." }
 * ```
 */
export function explainBlock(block: Block): BlockExplanation {
  switch (block.kind) {
    case "move_forward":
      return {
        blockId: block.id,
        short: "Move forward one step",
        long: "The robot moves one grid cell forward in the direction it is currently facing.",
      };

    case "move_backward":
      return {
        blockId: block.id,
        short: "Move backward one step",
        long: "The robot moves one grid cell backward, away from the direction it is facing.",
      };

    case "turn_left":
      return {
        blockId: block.id,
        short: "Turn left",
        long: "The robot rotates 90 degrees to the left without moving to a new cell.",
      };

    case "turn_right":
      return {
        blockId: block.id,
        short: "Turn right",
        long: "The robot rotates 90 degrees to the right without moving to a new cell.",
      };

    case "wait":
      return {
        blockId: block.id,
        short: "Wait for a moment",
        long: "The robot pauses for one step before continuing with the next instruction.",
      };

    case "say": {
      const params = block.params as SayParams;
      const msg = params.message || "Hello!";
      return {
        blockId: block.id,
        short: `Say: ${msg}`,
        long: `The robot displays a speech bubble with the message "${msg}". This does not move the robot.`,
      };
    }

    case "change_color": {
      const params = block.params as ChangeColorParams;
      const color = params.color || "#6366f1";
      return {
        blockId: block.id,
        short: `Change colour to ${color}`,
        long: `The robot changes its body colour to ${color}. This is a visual change only and does not affect movement.`,
      };
    }

    case "play_note": {
      const params = block.params as PlayNoteParams;
      const note = params.note || "C4";
      const duration = params.duration || 500;
      return {
        blockId: block.id,
        short: `Play note ${note}`,
        long: `The robot plays the musical note ${note} for ${duration} milliseconds. This is a sound instruction.`,
      };
    }

    case "celebrate":
      return {
        blockId: block.id,
        short: "Celebrate with a spin",
        long: "The robot does a happy spinning animation with coloured particles. Use this to mark a special moment in your program!",
      };

    case "repeat": {
      const params = block.params as RepeatParams;
      const count = params.count ?? 3;
      const childCount = block.children.length;
      return {
        blockId: block.id,
        short: `Repeat ${count} times`,
        long: `This is a loop block. The ${childCount} block${childCount === 1 ? "" : "s"} inside will run ${count} time${count === 1 ? "" : "s"} in a row. Loops help us avoid writing the same steps over and over.`,
      };
    }
        case "if_else": {
      const params = block.params as { condition?: string };
      const condition = params.condition ?? "wall_ahead";
      const ifCount = block.children.length;
      const elseCount = block.elseChildren?.length ?? 0;
      return {
        blockId: block.id,
        short: `If ${condition}, do ${ifCount} thing${ifCount === 1 ? "" : "s"}`,
        long: `This is a conditional block. If "${condition}" is true, the ${ifCount} block${ifCount === 1 ? "" : "s"} inside the IF section will run. Otherwise, the ${elseCount} block${elseCount === 1 ? "" : "s"} in the ELSE section will run.`,
      };
    }

    case "while_loop": {
      const params = block.params as { condition?: string };
      const condition = params.condition ?? "path_clear";
      const childCount = block.children.length;
      return {
        blockId: block.id,
        short: `While ${condition}, repeat ${childCount} thing${childCount === 1 ? "" : "s"}`,
        long: `This is a while loop. The blocks inside will keep repeating as long as "${condition}" is true. It stops when the condition becomes false.`,
      };
    }

    case "sensor_wall_ahead":
      return {
        blockId: block.id,
        short: "Check if wall is ahead",
        long: "This sensor checks if there is a wall or obstacle directly in front of the robot.",
      };

    case "sensor_path_clear":
      return {
        blockId: block.id,
        short: "Check if path is clear",
        long: "This sensor checks if the robot can safely move forward without hitting a wall.",
      };

    case "sensor_on_star":
      return {
        blockId: block.id,
        short: "Check if on the star",
        long: "This sensor checks if the robot is currently standing on the goal star.",
      };

    case "set_variable": {
      const params = block.params as { name?: string; value?: number };
      return {
        blockId: block.id,
        short: `Set ${params.name ?? "score"} to ${params.value ?? 0}`,
        long: `This creates or updates a variable called "${params.name ?? "score"}" and sets its value to ${params.value ?? 0}. Variables store information.`,
      };
    }

    case "change_variable": {
      const params = block.params as { name?: string; amount?: number };
      return {
        blockId: block.id,
        short: `Change ${params.name ?? "score"} by ${params.amount ?? 1}`,
        long: `This adds ${params.amount ?? 1} to the variable "${params.name ?? "score"}". Use negative numbers to subtract.`,
      };
    }

    case "show_variable": {
      const params = block.params as { name?: string };
      return {
        blockId: block.id,
        short: `Show ${params.name ?? "score"}`,
        long: `This makes the robot display the current value of "${params.name ?? "score"}" in a speech bubble.`,
      };
    }

    default:
      return {
        blockId: block.id,
        short: "Unknown block",
        long: "This block type is not recognised.",
      };
  }
}

// ─────────────────────────────────────────────
// Full Program Explanation
// ─────────────────────────────────────────────

/**
 * Generates a plain-English explanation of the full program.
 * Summarises the overall goal and explains each block in order.
 *
 * @param blocks - The root block array from the workspace
 * @returns ProgramExplanation with summary and per-block explanations
 */
export function explainProgram(blocks: Block[]): ProgramExplanation {
  if (blocks.length === 0) {
    return {
      summary:
        "Your program is empty. Drag blocks from the palette into the workspace to get started!",
      blocks: [],
    };
  }

  const flatSteps = flattenBlocks(blocks);
  const totalSteps = flatSteps.length;
  const hasLoop = blocks.some((b) => b.kind === "repeat");
  const hasSound = flatSteps.some((b) => b.kind === "play_note");
  const hasSay = flatSteps.some((b) => b.kind === "say");
  const blockExplanations = blocks.map(explainBlock);

  // Build the summary sentence
  const parts: string[] = [];
  parts.push(`Your program has ${blocks.length} block${blocks.length === 1 ? "" : "s"}`);
  parts.push(`and will run ${totalSteps} step${totalSteps === 1 ? "" : "s"} in total`);

  if (hasLoop) {
    parts.push("using a repeat loop to do things multiple times");
  }
  if (hasSound) {
    parts.push("it plays musical notes");
  }
  if (hasSay) {
    parts.push("the robot will speak a message");
  }

  const summary = parts.join(". ") + ".";

  return {
    summary,
    blocks: blockExplanations,
  };
}

// ─────────────────────────────────────────────
// Concept Explanations
// ─────────────────────────────────────────────

/**
 * Returns a beginner-friendly explanation of a programming concept.
 * Used in the help modal's concept guide section.
 *
 * @param concept - The concept name to explain
 * @returns An explanation object with title and paragraphs
 */
export function explainConcept(concept: string): {
  title: string;
  paragraphs: string[];
  emoji: string;
} {
  const concepts: Record<
    string,
    { title: string; paragraphs: string[]; emoji: string }
  > = {
    sequence: {
      title: "Sequence",
      emoji: "➡️",
      paragraphs: [
        "A sequence is a list of steps that run one after another, in order.",
        "Just like following a recipe, the computer does each step then moves to the next one.",
        "In ParaCode, every block in your workspace runs in order from top to bottom.",
      ],
    },
    loop: {
      title: "Loops",
      emoji: "🔄",
      paragraphs: [
        "A loop repeats the same steps a number of times automatically.",
        "Instead of adding five Move Forward blocks, you can use one Repeat block set to 5.",
        "Loops make programs shorter and easier to read. They are one of the most powerful ideas in programming!",
      ],
    },
    condition: {
      title: "Conditions (If/Else)",
      emoji: "🤔",
      paragraphs: [
        "A condition lets your program make decisions — just like you do every day!",
        "IF it is raining, take an umbrella. ELSE, wear sunglasses. That is a condition!",
        "In ParaCode, the If/Else block checks things like 'Is there a wall ahead?' and does different things based on the answer.",
        "This is one of the most important concepts in all of programming.",
      ],
    },
    while_loop: {
      title: "While Loops",
      emoji: "🔁",
      paragraphs: [
        "A while loop repeats blocks UNTIL a condition becomes false.",
        "For example: 'While the path is clear, keep moving forward.' The robot stops when it hits a wall!",
        "This is different from a regular repeat loop which runs a fixed number of times.",
        "While loops are used everywhere — loading screens, game loops, and data processing all use them.",
      ],
    },
    sensor: {
      title: "Sensors",
      emoji: "👀",
      paragraphs: [
        "Sensors let your robot 'see' the world around it.",
        "Is there a wall ahead? Is the path clear? Am I standing on the star?",
        "Sensors work with If/Else and While blocks to make smart decisions.",
        "Real robots use sensors too — cameras, microphones, and touch sensors help them navigate.",
      ],
    },
    variable: {
      title: "Variables",
      emoji: "📊",
      paragraphs: [
        "A variable is like a labelled box that stores a value — a number, a word, or anything.",
        "You can set a variable: 'score = 0'. You can change it: 'score = score + 1'. You can show it!",
        "Variables let your program remember things. How many stars collected? What is the score?",
        "Every real program uses variables — from calculators to complex games.",
      ],
    },
    instruction: {
      title: "Instructions",
      emoji: "📋",
      paragraphs: [
        "An instruction tells the robot exactly what to do — one thing at a time.",
        "Move Forward is an instruction. Turn Left is an instruction. Each block is one instruction.",
        "Computers are very precise. They do exactly what you tell them, no more and no less!",
      ],
    },
    output: {
      title: "Output",
      emoji: "💬",
      paragraphs: [
        "Output is what a program produces — something we can see or hear.",
        "The Say block makes the robot display a message. The Play Note block makes a sound.",
        "Real programs output text on screen, play sounds, draw graphics, or send messages.",
      ],
    },
  };

  return (
    concepts[concept] ?? {
      title: "Programming",
      emoji: "💻",
      paragraphs: [
        "Programming is giving instructions to a computer so it can do things for you.",
        "You are writing programs right now in ParaCode!",
      ],
    }
  );
}

/**
 * Generates a TTS-ready reading of the full generated code.
 * Converts token arrays into natural language for accessibility.
 *
 * @param blocks - Block tree to narrate
 * @returns A string suitable for reading aloud with TTS
 */
export function generateCodeNarration(blocks: Block[]): string {
  if (blocks.length === 0) {
    return "The workspace is empty. Add some blocks to build your program.";
  }

  const parts: string[] = ["Your program does the following."];

  function narrateBlocks(bs: Block[], depth: number): void {
    bs.forEach((block, index) => {
      const explanation = explainBlock(block);
      const prefix = depth > 0 ? "  Inside the loop: " : `Step ${index + 1}. `;
      parts.push(`${prefix}${explanation.short}.`);

      if (block.kind === "repeat" && block.children.length > 0) {
        narrateBlocks(block.children, depth + 1);
        parts.push("End of loop.");
      }
    });
  }

  narrateBlocks(blocks, 0);
  return parts.join(" ");
}