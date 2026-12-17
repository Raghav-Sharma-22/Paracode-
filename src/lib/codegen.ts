/**
 * @fileoverview Live Code Generator for ParaCode
 *
 * Translates visual blocks into raw Python and JavaScript code with full
 * tokenization for syntax highlighting and step-tracking.
 * Supports Sprint B: Functions, Lists & For Loops.
 */

import type { Block, CodeLanguage, GeneratedCode, CodeLine, CodeToken, TokenType } from "@/types";

/**
 * Tokenizes a line of code into syntax tokens for IDE highlighting
 */
function tokenizeLine(text: string, language: CodeLanguage): CodeToken[] {
  if (!text || text.trim().length === 0) {
    return [{ text: text || "", type: "plain" as unknown as TokenType }];
  }

  const tokens: CodeToken[] = [];
  const regex = /("#.*?"|\/\/.*$|"[^"]*"|'[^']*'|\b(?:for|in|range|if|else|while|let|import|await|time|return|def|function|append|push|pop|splice)\b|\b\d+\b|\b(?:robot|check_condition|checkCondition|print|console|log|move_forward|moveForward|turn_left|turnLeft|turn_right|turnRight|say|setColor|set_color|playNote|play_note|celebrate)\b|[^\s"'\w]+|\s+|\w+)/gm;

  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    const val = match[0];
    let typeStr = "plain";

    if (val.startsWith("#") || val.startsWith("//")) {
      typeStr = "comment";
    } else if (val.startsWith('"') || val.startsWith("'")) {
      typeStr = "string";
    } else if (/^\d+$/.test(val)) {
      typeStr = "number";
    } else if (/^(for|in|range|if|else|while|let|import|await|time|return|def|function|append|push|pop|splice)$/.test(val)) {
      typeStr = "keyword";
    } else if (/^(robot|check_condition|checkCondition|print|console|log|move_forward|moveForward|turn_left|turnLeft|turn_right|turnRight|say|setColor|set_color|playNote|play_note|celebrate)$/.test(val)) {
      typeStr = "function";
    } else if (/^[=+\-*/><!&|:]+$/.test(val)) {
      typeStr = "operator";
    } else if (/^[(),;{}[\]]+$/.test(val)) {
      typeStr = "punctuation";
    }

    tokens.push({ text: val, type: typeStr as unknown as TokenType });
  }

  return tokens.length > 0 ? tokens : [{ text, type: "plain" as unknown as TokenType }];
}

export function generateCode(
  blocks: Block[],
  language: CodeLanguage,
): GeneratedCode {
  const lines: CodeLine[] = [];
  let currentLineNumber = 1;

  function addLine(text: string, blockId?: string, indentLevel: number = 0) {
    const indentStr = "  ".repeat(indentLevel);
    const fullText = indentStr + text;
    const tokens = tokenizeLine(fullText, language);

    lines.push({
      id: `line-${currentLineNumber}`,
      lineNumber: currentLineNumber,
      content: fullText,
      text: fullText,
      indent: indentLevel,
      tokens,
      isActive: false,
      isHighlighted: false,
      isStructural: false,
      blockId,
    } as unknown as CodeLine);

    currentLineNumber++;
  }

  function processBlocks(blockList: Block[], indentLevel: number) {
    for (const block of blockList) {
      const params = (block.params ?? {}) as Record<string, any>;

      switch (block.kind) {
        case "move_forward":
          addLine(
            language === "python" ? "robot.move_forward()" : "robot.moveForward();",
            block.id,
            indentLevel,
          );
          break;
        case "move_backward":
          addLine(
            language === "python" ? "robot.move_backward()" : "robot.moveBackward();",
            block.id,
            indentLevel,
          );
          break;
        case "turn_left":
          addLine(
            language === "python" ? "robot.turn_left()" : "robot.turnLeft();",
            block.id,
            indentLevel,
          );
          break;
        case "turn_right":
          addLine(
            language === "python" ? "robot.turn_right()" : "robot.turnRight();",
            block.id,
            indentLevel,
          );
          break;
        case "wait":
          addLine(
            language === "python"
              ? `time.sleep(${params.seconds ?? 1})`
              : `await wait(${params.seconds ?? 1});`,
            block.id,
            indentLevel,
          );
          break;
        case "say":
          addLine(
            language === "python"
              ? `robot.say("${params.message ?? "Hello"}")`
              : `robot.say("${params.message ?? "Hello"}");`,
            block.id,
            indentLevel,
          );
          break;
        case "change_color":
          addLine(
            language === "python"
              ? `robot.set_color("${params.color ?? "#6366f1"}")`
              : `robot.setColor("${params.color ?? "#6366f1"}");`,
            block.id,
            indentLevel,
          );
          break;
        case "play_note":
          addLine(
            language === "python"
              ? `robot.play_note("${params.note ?? "C4"}")`
              : `robot.playNote("${params.note ?? "C4"}");`,
            block.id,
            indentLevel,
          );
          break;
        case "celebrate":
          addLine(
            language === "python" ? "robot.celebrate()" : "robot.celebrate();",
            block.id,
            indentLevel,
          );
          break;
        case "set_variable":
          addLine(
            language === "python"
              ? `${params.name ?? "score"} = ${params.value ?? 0}`
              : `let ${params.name ?? "score"} = ${params.value ?? 0};`,
            block.id,
            indentLevel,
          );
          break;
        case "change_variable":
          addLine(
            language === "python"
              ? `${params.name ?? "score"} += ${params.amount ?? 1}`
              : `${params.name ?? "score"} += ${params.amount ?? 1};`,
            block.id,
            indentLevel,
          );
          break;
        case "show_variable":
          addLine(
            language === "python"
              ? `print(${params.name ?? "score"})`
              : `console.log(${params.name ?? "score"});`,
            block.id,
            indentLevel,
          );
          break;

        case "math_op": {
          const target = params.targetVar ?? "score";
          const left = params.left ?? 5;
          const right = params.right ?? 3;
          const op = params.op ?? "+";
          addLine(
            language === "python"
              ? `${target} = ${left} ${op} ${right}`
              : `${target} = ${left} ${op} ${right};`,
            block.id,
            indentLevel,
          );
          break;
        }

        case "math_random": {
          const tgt = params.targetVar ?? "score";
          const min = params.min ?? 1;
          const max = params.max ?? 10;
          addLine(
            language === "python"
              ? `${tgt} = random.randint(${min}, ${max})`
              : `${tgt} = Math.floor(Math.random() * (${max} - ${min} + 1)) + ${min};`,
            block.id,
            indentLevel,
          );
          break;
        }

        // ─── Sprint B: Functions ───
        case "function_def": {
          const name = params.name ?? "myFunction";
          if (language === "python") {
            addLine(`def ${name}():`, block.id, indentLevel);
          } else {
            addLine(`function ${name}() {`, block.id, indentLevel);
          }
          if (block.children.length === 0) {
            addLine(language === "python" ? "pass" : "// empty", undefined, indentLevel + 1);
          } else {
            processBlocks(block.children, indentLevel + 1);
          }
          if (language === "javascript") addLine("}", undefined, indentLevel);
          break;
        }

        case "function_call": {
          const fnCallName = params.name ?? "myFunction";
          addLine(
            language === "python" ? `${fnCallName}()` : `${fnCallName}();`,
            block.id,
            indentLevel,
          );
          break;
        }

        // ─── Sprint B: For Loop ───
        case "for_loop": {
          const vName = params.varName ?? "i";
          const start = params.from ?? 1;
          const end = params.to ?? 5;
          const stepVal = params.step ?? 1;

          if (language === "python") {
            addLine(`for ${vName} in range(${start}, ${end} + 1, ${stepVal}):`, block.id, indentLevel);
          } else {
            addLine(
              `for (let ${vName} = ${start}; ${vName} <= ${end}; ${vName} += ${stepVal}) {`,
              block.id,
              indentLevel,
            );
          }
          processBlocks(block.children, indentLevel + 1);
          if (language === "javascript") addLine("}", undefined, indentLevel);
          break;
        }

        // ─── Sprint B: Lists ───
        case "list_add": {
          const lName = params.listName ?? "myList";
          const itemVal = typeof params.item === "number" ? params.item : `"${params.item ?? "star"}"`;
          addLine(
            language === "python"
              ? `${lName}.append(${itemVal})`
              : `${lName}.push(${itemVal});`,
            block.id,
            indentLevel,
          );
          break;
        }

        case "list_get": {
          const lName = params.listName ?? "myList";
          const idx = (params.index ?? 1) - 1;
          const tgt = params.targetVar ?? "item";
          addLine(
            language === "python"
              ? `${tgt} = ${lName}[${idx}]`
              : `let ${tgt} = ${lName}[${idx}];`,
            block.id,
            indentLevel,
          );
          break;
        }

        case "list_remove": {
          const lName = params.listName ?? "myList";
          const idx = (params.index ?? 1) - 1;
          addLine(
            language === "python"
              ? `${lName}.pop(${idx})`
              : `${lName}.splice(${idx}, 1);`,
            block.id,
            indentLevel,
          );
          break;
        }

        case "repeat":
          if (language === "python") {
            addLine(`for i in range(${params.count ?? 3}):`, block.id, indentLevel);
          } else {
            addLine(
              `for (let i = 0; i < ${params.count ?? 3}; i++) {`,
              block.id,
              indentLevel,
            );
          }
          processBlocks(block.children, indentLevel + 1);
          if (language === "javascript") addLine("}", undefined, indentLevel);
          break;

        case "if_else":
          if (language === "python") {
            addLine(
              `if check_condition("${params.condition ?? "wall_ahead"}"):`,
              block.id,
              indentLevel,
            );
            processBlocks(block.children, indentLevel + 1);
            if (block.elseChildren && block.elseChildren.length > 0) {
              addLine(`else:`, block.id, indentLevel);
              processBlocks(block.elseChildren, indentLevel + 1);
            }
          } else {
            addLine(
              `if (checkCondition("${params.condition ?? "wall_ahead"}")) {`,
              block.id,
              indentLevel,
            );
            processBlocks(block.children, indentLevel + 1);
            if (block.elseChildren && block.elseChildren.length > 0) {
              addLine(`} else {`, block.id, indentLevel);
              processBlocks(block.elseChildren, indentLevel + 1);
            }
            addLine("}", undefined, indentLevel);
          }
          break;

        case "while_loop":
          if (language === "python") {
            addLine(
              `while check_condition("${params.condition ?? "path_clear"}"):`,
              block.id,
              indentLevel,
            );
          } else {
            addLine(
              `while (checkCondition("${params.condition ?? "path_clear"}")) {`,
              block.id,
              indentLevel,
            );
          }
          processBlocks(block.children, indentLevel + 1);
          if (language === "javascript") addLine("}", undefined, indentLevel);
          break;

        default:
          if (block.kind.startsWith("sensor_")) {
            addLine(
              language === "python"
                ? `check_condition("${block.kind}")`
                : `checkCondition("${block.kind}");`,
              block.id,
              indentLevel,
            );
          } else {
            addLine(`// ${block.kind}`, block.id, indentLevel);
          }
      }
    }
  }

  if (blocks.length === 0) {
    addLine(
      language === "python"
        ? "# Drop blocks here to generate code"
        : "// Drop blocks here to generate code",
    );
  } else {
    if (language === "python") {
      const hasRandom = containsKind(blocks, "math_random");
      const hasWait = containsKind(blocks, "wait");
      if (hasRandom) addLine("import random");
      if (hasWait) addLine("import time");
      if (hasRandom || hasWait) addLine("");
    }
    processBlocks(blocks, 0);
  }

  const rawText = lines
    .map((l) => (l as any).content ?? (l as any).text ?? "")
    .join("\n");
  const lineCount = lines.length;

  return {
    lines,
    language,
    rawText,
    lineCount,
  };
}

function containsKind(blocks: Block[], kind: string): boolean {
  for (const b of blocks) {
    if (b.kind === kind) return true;
    if (b.children?.length && containsKind(b.children, kind)) return true;
    if (b.elseChildren?.length && containsKind(b.elseChildren, kind)) return true;
  }
  return false;
}

export function setActiveCodeLine(
  code: GeneratedCode,
  activeBlockId: string | null,
): GeneratedCode {
  const lines = code.lines.map((line) => ({
    ...line,
    isHighlighted: activeBlockId !== null && (line as any).blockId === activeBlockId,
    isActive: activeBlockId !== null && (line as any).blockId === activeBlockId,
  })) as unknown as CodeLine[];

  const rawText =
    code.rawText ??
    lines.map((l) => (l as any).content ?? (l as any).text ?? "").join("\n");

  return {
    ...code,
    lines,
    rawText,
    lineCount: lines.length,
  };
}