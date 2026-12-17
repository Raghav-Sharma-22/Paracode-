/**
 * @fileoverview HTML5 Canvas Renderer for ParaCode Game Grid & Robot
 *
 * Renders white canvas background, high-contrast grid, walls, water, goals,
 * and a robot with custom costume accessories (Crowns, Wizard Hats, Visors, Eye Patches, etc.)!
 */

import type { Level, RobotState, Direction } from "@/types";
import { CANVAS_COLORS } from "@/constants/colors";
import { DIRECTION_ROTATION_DEGREES } from "@/constants/directions";
import { positionToKey } from "@/lib/utils";

export class GameRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("Could not get 2D rendering context from canvas.");
    }
    this.ctx = context;
  }

  public render(level: Level, robotState: RobotState): void {
    if (!level) return;

    const { width, height } = level.gridSize;
    const padding = 20;

    const cellSize = 70;
    const canvasWidth = width * cellSize + padding * 2;
    const canvasHeight = height * cellSize + padding * 2;

    if (this.canvas.width !== canvasWidth || this.canvas.height !== canvasHeight) {
      this.canvas.width = canvasWidth;
      this.canvas.height = canvasHeight;
    }

    const ctx = this.ctx;
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    // Canvas White Background
    ctx.fillStyle = CANVAS_COLORS.bg || "#ffffff";
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // Map special cells
    const cellMap = new Map<string, string>();
    if (level.cells) {
      for (const cell of level.cells) {
        cellMap.set(positionToKey(cell.position), cell.type);
      }
    }

    // Draw Grid Cells
    for (let r = 0; r < height; r++) {
      for (let c = 0; c < width; c++) {
        const posX = padding + c * cellSize;
        const posY = padding + r * cellSize;
        const key = `${c},${r}`;
        const type = cellMap.get(key);

        if (type === "wall") {
          ctx.fillStyle = CANVAS_COLORS.wall || "#334155";
          ctx.fillRect(posX, posY, cellSize, cellSize);
        } else if (type === "water") {
          ctx.fillStyle = CANVAS_COLORS.water || "#3b82f6";
          ctx.fillRect(posX, posY, cellSize, cellSize);

          // Water wave details
          ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(posX + cellSize * 0.3, posY + cellSize * 0.5, 8, 0, Math.PI);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(posX + cellSize * 0.7, posY + cellSize * 0.5, 8, 0, Math.PI);
          ctx.stroke();
        } else if (type === "ice") {
          ctx.fillStyle = CANVAS_COLORS.ice || "#93c5fd";
          ctx.fillRect(posX, posY, cellSize, cellSize);
        } else {
          ctx.fillStyle = CANVAS_COLORS.cellEmpty || "#ffffff";
          ctx.fillRect(posX, posY, cellSize, cellSize);
        }

        // Draw Cell Border
        ctx.strokeStyle = CANVAS_COLORS.gridLine || "#e2e8f0";
        ctx.lineWidth = 1;
        ctx.strokeRect(posX, posY, cellSize, cellSize);
      }
    }

    // Draw Movement Trail
    if (robotState.trail && robotState.trail.length > 1) {
      ctx.strokeStyle = CANVAS_COLORS.trail || "#6366f1";
      ctx.lineWidth = 4;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();

      robotState.trail.forEach((pos, idx) => {
        const cx = padding + pos.x * cellSize + cellSize / 2;
        const cy = padding + pos.y * cellSize + cellSize / 2;
        if (idx === 0) ctx.moveTo(cx, cy);
        else ctx.lineTo(cx, cy);
      });

      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Draw Goal Star
    if (level.goalPosition) {
      const gx = padding + level.goalPosition.x * cellSize + cellSize / 2;
      const gy = padding + level.goalPosition.y * cellSize + cellSize / 2;
      this.drawStar(ctx, gx, gy, 5, 20, 10, CANVAS_COLORS.star || "#f59e0b", "#d97706");
    }

    // Draw Robot with Costume & Direction Arrow
    if (robotState.position) {
      const rx = padding + robotState.position.x * cellSize + cellSize / 2;
      const ry = padding + robotState.position.y * cellSize + cellSize / 2;
      this.drawRobot(ctx, rx, ry, cellSize * 0.7, robotState);
    }

    // Draw Speech Bubble
    if (robotState.speechBubble && robotState.speechBubble.visible && robotState.speechBubble.text) {
      const rx = padding + robotState.position.x * cellSize + cellSize / 2;
      const ry = padding + robotState.position.y * cellSize + cellSize / 2;
      this.drawSpeechBubble(ctx, rx, ry - cellSize * 0.55, robotState.speechBubble.text);
    }
  }

  private drawStar(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    spikes: number,
    outerRadius: number,
    innerRadius: number,
    fillColor: string,
    strokeColor: string
  ): void {
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);

    for (let i = 0; i < spikes; i++) {
      let x = cx + Math.cos(rot) * outerRadius;
      let y = cy + Math.sin(rot) * outerRadius;
      ctx.lineTo(x, y);
      rot += step;

      x = cx + Math.cos(rot) * innerRadius;
      y = cy + Math.sin(rot) * innerRadius;
      ctx.lineTo(x, y);
      rot += step;
    }

    ctx.lineTo(cx, cy - outerRadius);
    ctx.closePath();

    ctx.fillStyle = fillColor;
    ctx.fill();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  private drawRobot(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    size: number,
    state: RobotState
  ): void {
    ctx.save();
    ctx.translate(cx, cy);

    // Rotate canvas according to facing direction
    const dirKey = (state.direction || "east").toLowerCase() as Direction;
    const degrees = DIRECTION_ROTATION_DEGREES[dirKey] ?? 90;
    ctx.rotate((degrees * Math.PI) / 180);

    const half = size / 2;
    const color = state.appearance?.color || CANVAS_COLORS.robotDefault || "#6366f1";
    const costumeId = (state.appearance as any)?.costumeId || "default";

    // 1. Robot Body (Rounded Rectangle)
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(-half, -half, size, size, 14);
    ctx.fill();
    ctx.strokeStyle = "#1e1b4b";
    ctx.lineWidth = 3;
    ctx.stroke();

    // 2. Robot Eyes
    const eyeOffset = size * 0.22;
    const eyeSize = size * 0.16;

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(-eyeOffset, -eyeOffset, eyeSize, 0, Math.PI * 2);
    ctx.arc(eyeOffset, -eyeOffset, eyeSize, 0, Math.PI * 2);
    ctx.fill();

    // Pupils
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.arc(-eyeOffset, -eyeOffset - 1, eyeSize * 0.5, 0, Math.PI * 2);
    ctx.arc(eyeOffset, -eyeOffset - 1, eyeSize * 0.5, 0, Math.PI * 2);
    ctx.fill();

    // 3. COSTUME ACCESSORY OVERLAYS 👑 🧙 👨‍🚀 🏴‍☠️ 🧑‍🍳 🥷 🤠
    this.drawCostumeOverlay(ctx, costumeId, size, half, eyeOffset);

    // 4. Direction Arrow Tip
    ctx.fillStyle = "#f59e0b";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -half - 8);
    ctx.lineTo(-10, -half + 6);
    ctx.lineTo(-4, -half + 4);
    ctx.lineTo(-4, -half + 12);
    ctx.lineTo(4, -half + 12);
    ctx.lineTo(4, -half + 4);
    ctx.lineTo(10, -half + 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  /**
   * Renders costume-specific accessories (Hats, Crowns, Eye Patches, Visors)
   */
  private drawCostumeOverlay(
    ctx: CanvasRenderingContext2D,
    costumeId: string,
    size: number,
    half: number,
    eyeOffset: number
  ) {
    const cid = costumeId.toLowerCase();

    // 👑 KING COSTUME — Crown
    if (cid.includes("king") || cid.includes("crown")) {
      ctx.fillStyle = "#f59e0b";
      ctx.strokeStyle = "#78350f";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-16, -half + 2);
      ctx.lineTo(-16, -half - 12);
      ctx.lineTo(-8, -half - 4);
      ctx.lineTo(0, -half - 16);
      ctx.lineTo(8, -half - 4);
      ctx.lineTo(16, -half - 12);
      ctx.lineTo(16, -half + 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Crown jewels
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(0, -half - 10, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // 🧙 WIZARD COSTUME — Wizard Hat
    else if (cid.includes("wizard") || cid.includes("magic")) {
      ctx.fillStyle = "#7c3aed";
      ctx.beginPath();
      ctx.moveTo(0, -half - 22);
      ctx.lineTo(-18, -half + 2);
      ctx.lineTo(18, -half + 2);
      ctx.closePath();
      ctx.fill();

      // Yellow Star on Hat
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.arc(0, -half - 8, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // 👨‍🚀 ASTRO COSTUME — Space Helmet Visor
    else if (cid.includes("astro") || cid.includes("space")) {
      ctx.fillStyle = "rgba(56, 189, 248, 0.6)";
      ctx.strokeStyle = "#0284c7";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-half + 4, -eyeOffset - 8, size - 8, 20, 8);
      ctx.fill();
      ctx.stroke();
    }

    // 🏴‍☠️ PIRATE COSTUME — Eye Patch
    else if (cid.includes("pirate")) {
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(-eyeOffset, -eyeOffset, 8, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-half, -eyeOffset - 4);
      ctx.lineTo(half, -eyeOffset + 4);
      ctx.stroke();
    }

    // 🧑‍🍳 CHEF COSTUME — Chef Hat
    else if (cid.includes("chef")) {
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(-8, -half - 8, 8, 0, Math.PI * 2);
      ctx.arc(8, -half - 8, 8, 0, Math.PI * 2);
      ctx.arc(0, -half - 14, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // 🥷 NINJA COSTUME — Ninja Mask/Headband
    else if (cid.includes("ninja")) {
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.rect(-half + 2, -eyeOffset - 8, size - 4, 18);
      ctx.fill();
    }

    // 🤠 EXPLORER COSTUME — Adventurer Hat
    else if (cid.includes("explorer") || cid.includes("hat")) {
      ctx.fillStyle = "#b45309";
      ctx.beginPath();
      ctx.ellipse(0, -half, 22, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.roundRect(-12, -half - 12, 24, 12, [6, 6, 0, 0]);
      ctx.fill();
    }

    // 🦸 SUPERHERO COSTUME — Hero Mask
    else if (cid.includes("hero") || cid.includes("super")) {
      ctx.fillStyle = "#dc2626";
      ctx.beginPath();
      ctx.ellipse(-eyeOffset, -eyeOffset, 10, 6, 0, 0, Math.PI * 2);
      ctx.ellipse(eyeOffset, -eyeOffset, 10, 6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private drawSpeechBubble(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    text: string
  ): void {
    ctx.save();
    ctx.font = "bold 13px sans-serif";
    const metrics = ctx.measureText(text);
    const padding = 10;
    const w = metrics.width + padding * 2;
    const h = 28;
    const bx = x - w / 2;
    const by = y - h - 10;

    ctx.fillStyle = CANVAS_COLORS.speechBg || "#ffffff";
    ctx.strokeStyle = CANVAS_COLORS.speechBorder || "#6366f1";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx, by, w, h, 8);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x - 5, by + h);
    ctx.lineTo(x, by + h + 6);
    ctx.lineTo(x + 5, by + h);
    ctx.closePath();
    ctx.fillStyle = CANVAS_COLORS.speechBg || "#ffffff";
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = CANVAS_COLORS.speechText || "#0f172a";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, by + h / 2);

    ctx.restore();
  }
}