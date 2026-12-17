"use client";

/**
 * @fileoverview Canvas resize hook for ParaCode
 *
 * Observes the canvas container element and returns responsive
 * cell size based on available width and grid dimensions.
 */

import { useEffect, useState, type RefObject } from "react";

interface CanvasSize {
  cellSize: number;
  width: number;
  height: number;
}

/**
 * Computes optimal cell size based on container dimensions and grid size.
 * Re-runs whenever the container is resized.
 *
 * @param containerRef - Ref to the canvas parent container
 * @param gridWidth - Number of columns in the grid
 * @param gridHeight - Number of rows in the grid
 * @returns CanvasSize with cellSize, width, and height
 */
export function useCanvasResize(
  containerRef: RefObject<HTMLDivElement | null>,
  gridWidth: number,
  gridHeight: number,
): CanvasSize {
  const [size, setSize] = useState<CanvasSize>({
    cellSize: 60,
    width: gridWidth * 60,
    height: gridHeight * 60,
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    function computeSize() {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const availableWidth = rect.width - 32; // padding
      const availableHeight = rect.height - 32;

      // Compute cell size that fits both dimensions
      const cellFromWidth = Math.floor(availableWidth / gridWidth);
      const cellFromHeight = Math.floor(availableHeight / gridHeight);
      const cellSize = Math.max(30, Math.min(100, Math.min(cellFromWidth, cellFromHeight)));

      setSize({
        cellSize,
        width: cellSize * gridWidth,
        height: cellSize * gridHeight,
      });
    }

    computeSize();

    const observer = new ResizeObserver(computeSize);
    observer.observe(container);

    return () => observer.disconnect();
  }, [containerRef, gridWidth, gridHeight]);

  return size;
}