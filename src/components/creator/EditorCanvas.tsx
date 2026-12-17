"use client";

/**
 * @fileoverview Editor canvas for the level creator
 *
 * Interactive grid canvas where users click to place/remove walls,
 * set robot start position, and place the goal star.
 */

import { useRef, useEffect, useState } from "react";
import { useEditorStore } from "@/store/useEditorStore";
import { CANVAS_COLORS } from "@/constants/colors";
import { DIRECTION_ROTATION_DEGREES } from "@/constants/directions";

/**
 * Interactive grid canvas for the level editor.
 */
export function EditorCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [cellSize, setCellSize] = useState(60);

  const gridWidth = useEditorStore((s) => s.gridWidth);
  const gridHeight = useEditorStore((s) => s.gridHeight);
  const cells = useEditorStore((s) => s.cells);
  const robotStart = useEditorStore((s) => s.robotStart);
  const robotDirection = useEditorStore((s) => s.robotDirection);
  const goalPosition = useEditorStore((s) => s.goalPosition);
  const selectedTool = useEditorStore((s) => s.selectedTool);
  const toggleCell = useEditorStore((s) => s.toggleCell);

  const canvasWidth = gridWidth * cellSize;
  const canvasHeight = gridHeight * cellSize;

  // Responsive cell size
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    function computeSize() {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const availWidth = rect.width - 32;
      const availHeight = rect.height - 32;

      const fromWidth = Math.floor(availWidth / gridWidth);
      const fromHeight = Math.floor(availHeight / gridHeight);
      setCellSize(Math.max(30, Math.min(80, Math.min(fromWidth, fromHeight))));
    }

    computeSize();
    const observer = new ResizeObserver(computeSize);
    observer.observe(container);
    return () => observer.disconnect();
  }, [gridWidth, gridHeight]);

  // Draw grid
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = canvasWidth * dpr;
    canvas.height = canvasHeight * dpr;
    canvas.style.width = `${canvasWidth}px`;
    canvas.style.height = `${canvasHeight}px`;
    ctx.scale(dpr, dpr);

    // Background
    ctx.fillStyle = CANVAS_COLORS.GRID_BACKGROUND;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // Grid lines
    ctx.strokeStyle = CANVAS_COLORS.GRID_LINE;
    ctx.lineWidth = 1;
    for (let x = 0; x <= gridWidth; x++) {
      ctx.beginPath();
      ctx.moveTo(x * cellSize, 0);
      ctx.lineTo(x * cellSize, canvasHeight);
      ctx.stroke();
    }
    for (let y = 0; y <= gridHeight; y++) {
      ctx.beginPath();
      ctx.moveTo(0, y * cellSize);
      ctx.lineTo(canvasWidth, y * cellSize);
      ctx.stroke();
    }

    // Draw cells
    Object.entries(cells).forEach(([key, type]) => {
      const [xStr, yStr] = key.split(",");
      const x = parseInt(xStr ?? "0", 10);
      const y = parseInt(yStr ?? "0", 10);
      const px = x * cellSize;
      const py = y * cellSize;

      if (type === "wall") {
        ctx.fillStyle = CANVAS_COLORS.WALL;
        ctx.fillRect(px, py, cellSize, cellSize);
      } else if (type === "water") {
        ctx.fillStyle = CANVAS_COLORS.WATER;
        ctx.fillRect(px, py, cellSize, cellSize);
      } else if (type === "ice") {
        ctx.fillStyle = CANVAS_COLORS.ICE;
        ctx.fillRect(px, py, cellSize, cellSize);
      }
    });

    // Draw goal star
    const gx = goalPosition.x * cellSize + cellSize / 2;
    const gy = goalPosition.y * cellSize + cellSize / 2;
    const starRadius = cellSize * 0.35;

    ctx.fillStyle = CANVAS_COLORS.STAR_FILL;
    ctx.strokeStyle = CANVAS_COLORS.STAR_STROKE;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const angle = (i * Math.PI) / 5 - Math.PI / 2;
      const radius = i % 2 === 0 ? starRadius : starRadius * 0.4;
      const px2 = gx + Math.cos(angle) * radius;
      const py2 = gy + Math.sin(angle) * radius;
      if (i === 0) ctx.moveTo(px2, py2);
      else ctx.lineTo(px2, py2);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Draw robot
    const rx = robotStart.x * cellSize + cellSize / 2;
    const ry = robotStart.y * cellSize + cellSize / 2;
    const robotSize = cellSize * 0.35;
    const rotation = DIRECTION_ROTATION_DEGREES[robotDirection];

    ctx.save();
    ctx.translate(rx, ry);
    ctx.rotate((rotation * Math.PI) / 180);

    // Robot body
    ctx.fillStyle = "#6366f1";
    ctx.strokeStyle = "#4f46e5";
    ctx.lineWidth = 2;

    const bodySize = robotSize * 1.6;
    ctx.beginPath();
    const r = robotSize * 0.3;
    ctx.moveTo(-bodySize / 2 + r, -bodySize / 2);
    ctx.lineTo(bodySize / 2 - r, -bodySize / 2);
    ctx.quadraticCurveTo(bodySize / 2, -bodySize / 2, bodySize / 2, -bodySize / 2 + r);
    ctx.lineTo(bodySize / 2, bodySize / 2 - r);
    ctx.quadraticCurveTo(bodySize / 2, bodySize / 2, bodySize / 2 - r, bodySize / 2);
    ctx.lineTo(-bodySize / 2 + r, bodySize / 2);
    ctx.quadraticCurveTo(-bodySize / 2, bodySize / 2, -bodySize / 2, bodySize / 2 - r);
    ctx.lineTo(-bodySize / 2, -bodySize / 2 + r);
    ctx.quadraticCurveTo(-bodySize / 2, -bodySize / 2, -bodySize / 2 + r, -bodySize / 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Eyes
    const eyeOffset = robotSize * 0.35;
    const eyeSize = Math.max(2, cellSize / 15);
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(eyeOffset * 0.3, -eyeOffset, eyeSize, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(eyeOffset * 0.3, eyeOffset, eyeSize, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }, [
    gridWidth,
    gridHeight,
    cells,
    robotStart,
    robotDirection,
    goalPosition,
    cellSize,
    canvasWidth,
    canvasHeight,
  ]);

  // Handle click on canvas
  function handleCanvasClick(
    e: React.MouseEvent<HTMLCanvasElement>,
  ): void {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / cellSize);
    const y = Math.floor((e.clientY - rect.top) / cellSize);

    if (x >= 0 && x < gridWidth && y >= 0 && y < gridHeight) {
      toggleCell(x, y);
    }
  }

  // Get cursor based on selected tool
  const cursorMap: Record<string, string> = {
    wall: "crosshair",
    empty: "cell",
    star: "pointer",
    robot: "grab",
    water: "crosshair",
    ice: "crosshair",
  };

  return (
    <div
      ref={containerRef}
      className="flex items-center justify-center h-full w-full p-4"
    >
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        className="rounded-xl shadow-lg border-2 border-slate-300 dark:border-slate-700"
        style={{
          cursor: cursorMap[selectedTool] ?? "crosshair",
          width: `${canvasWidth}px`,
          height: `${canvasHeight}px`,
        }}
      />
    </div>
  );
}