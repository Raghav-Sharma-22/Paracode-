"use client";

/**
 * @fileoverview HTML5 Canvas Component for ParaCode Game Rendering
 *
 * Subscribes strictly to primitive store values (numbers, strings, booleans)
 * to guarantee zero React infinite update loop errors under any condition.
 */

import React, { useRef, useEffect } from "react";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { useCostumeStore } from "@/store/useCostumeStore";
import { GameRenderer } from "./GameRenderer";

export function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rendererRef = useRef<GameRenderer | null>(null);

  // Subscriptions to primitive values ONLY (strings, numbers, booleans)
  const levelId = useWorkspaceStore((s) => s.activeLevel?.id);
  const robotPositionX = useWorkspaceStore((s) => s.robotState?.position?.x);
  const robotPositionY = useWorkspaceStore((s) => s.robotState?.position?.y);
  const robotDirection = useWorkspaceStore((s) => s.robotState?.direction);
  const robotColor = useWorkspaceStore((s) => s.robotState?.appearance?.color);
  const robotTrailLength = useWorkspaceStore((s) => s.robotState?.trail?.length);
  const speechText = useWorkspaceStore((s) => s.robotState?.speechBubble?.text);
  const speechVisible = useWorkspaceStore((s) => s.robotState?.speechBubble?.visible);

  useEffect(() => {
    if (!canvasRef.current) return;

    if (!rendererRef.current) {
      rendererRef.current = new GameRenderer(canvasRef.current);
    }

    // Imperatively read fresh state from store singletons without re-render subscriptions
    const wsState = useWorkspaceStore.getState();
    const activeLevel = wsState.activeLevel;
    const robotState = wsState.robotState;

    const costumeStore: any = useCostumeStore.getState() || {};
    const list = costumeStore.costumes || costumeStore.userCostumes || [];
    const activeCostume = costumeStore.activeCostume;
    const equippedCostumeId =
      costumeStore.equippedCostumeId || costumeStore.activeCostumeId;

    let costumeId = "default";
    let costumeColor = "#6366f1";

    if (activeCostume) {
      costumeId = activeCostume.id || costumeId;
      costumeColor = activeCostume.color || activeCostume.hex || costumeColor;
    } else if (equippedCostumeId && Array.isArray(list)) {
      const found = list.find((c: any) => c.id === equippedCostumeId);
      if (found) {
        costumeId = found.id || costumeId;
        costumeColor = found.color || found.hex || found.colorHex || costumeColor;
      }
    } else if (Array.isArray(list)) {
      const equipped = list.find(
        (c: any) => c.isEquipped || c.equipped || c.active
      );
      if (equipped) {
        costumeId = equipped.id || costumeId;
        costumeColor = equipped.color || equipped.hex || equipped.colorHex || costumeColor;
      }
    }

    // Preserve "Change Color" block override if executed during runtime
    const isCustomBlockColor =
      robotState?.appearance?.color && robotState.appearance.color !== "#6366f1";

    const effectiveColor = isCustomBlockColor
      ? robotState.appearance.color
      : costumeColor;

    const effectiveRobotState = {
      ...robotState,
      appearance: {
        ...robotState?.appearance,
        color: effectiveColor,
        costumeId: costumeId,
      },
    };

    rendererRef.current.render(activeLevel, effectiveRobotState as any);
  }, [
    levelId,
    robotPositionX,
    robotPositionY,
    robotDirection,
    robotColor,
    robotTrailLength,
    speechText,
    speechVisible,
  ]);

  return (
    <canvas
      ref={canvasRef}
      className="max-w-full max-h-full rounded-xl bg-white shadow-inner block border border-slate-200 dark:border-slate-800"
    />
  );
}