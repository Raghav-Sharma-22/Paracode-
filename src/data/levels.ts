/**
 * @fileoverview Campaign level definitions for ParaCode
 *
 * All 20 built-in campaign levels with child-friendly guides,
 * explicit starting directions, and verified open paths.
 * 
 * Levels 9-12 specifically teach Sprint B Concepts (For Loops, Functions, Lists).
 */

import type { Level } from "@/types";

// ─────────────────────────────────────────────
// Campaign Levels (1 – 20)
// ─────────────────────────────────────────────

export const LEVELS: Level[] = [
  // ───────────────────────────────────────────
  // Level 1 — First Steps (5×1)
  // ───────────────────────────────────────────
  {
    id: "level-1",
    number: 1,
    title: "First Steps",
    description: "Help the robot walk forward 4 steps to reach the star!",
    story: [
      {
        speaker: "narrator",
        text: "Welcome to ParaCode! A little robot needs your help.",
      },
      {
        speaker: "robot",
        text: "Hi there! I am facing East (Right ➡️). The star is 4 steps ahead!",
      },
      {
        speaker: "guide",
        text: "Drag a Move Forward block and press the + button to change steps to 4, then press Run!",
      },
    ],
    gridSize: { width: 5, height: 1 },
    robotStart: { position: { x: 0, y: 0 }, direction: "east" },
    goalPosition: { x: 4, y: 0 },
    cells: [],
    difficulty: "beginner",
    conceptTaught: "Sequential instructions — run blocks one after another",
    badgeReward: "first-steps",
    constraints: { maxBlocks: 10 },
    isLocked: false,
    unlocksAfter: null,
  },

  // ───────────────────────────────────────────
  // Level 2 — Longer Journey (6×3)
  // ───────────────────────────────────────────
  {
    id: "level-2",
    number: 2,
    title: "Longer Journey",
    description: "The star is 5 steps away along the middle path!",
    story: [
      {
        speaker: "narrator",
        text: "The path is a bit longer now, with walls above and below.",
      },
      {
        speaker: "robot",
        text: "I am facing East (Right ➡️). I need to move forward 5 steps to reach the star!",
      },
      {
        speaker: "guide",
        text: "Use the + button on Move Forward to set steps to 5, or stack Move Forward blocks!",
      },
    ],
    gridSize: { width: 6, height: 3 },
    robotStart: { position: { x: 0, y: 1 }, direction: "east" },
    goalPosition: { x: 5, y: 1 },
    cells: [
      { position: { x: 0, y: 0 }, type: "wall" }, { position: { x: 1, y: 0 }, type: "wall" }, { position: { x: 2, y: 0 }, type: "wall" }, { position: { x: 3, y: 0 }, type: "wall" }, { position: { x: 4, y: 0 }, type: "wall" }, { position: { x: 5, y: 0 }, type: "wall" },
      { position: { x: 0, y: 2 }, type: "wall" }, { position: { x: 1, y: 2 }, type: "wall" }, { position: { x: 2, y: 2 }, type: "wall" }, { position: { x: 3, y: 2 }, type: "wall" }, { position: { x: 4, y: 2 }, type: "wall" }, { position: { x: 5, y: 2 }, type: "wall" },
    ],
    difficulty: "beginner",
    conceptTaught: "Multiple sequential steps — using step numbers",
    constraints: { maxBlocks: 8 },
    isLocked: true,
    unlocksAfter: "level-1",
  },

  // ───────────────────────────────────────────
  // Level 3 — Say Hello (5×3)
  // ───────────────────────────────────────────
  {
    id: "level-3",
    number: 3,
    title: "Say Hello",
    description: "Say a message first, then walk 4 steps to reach the star!",
    story: [
      {
        speaker: "narrator",
        text: "The robot has learned to walk. Now it wants to talk!",
      },
      {
        speaker: "robot",
        text: "I am facing East (Right ➡️). I want to say hello before I walk!",
      },
      {
        speaker: "guide",
        text: "Add a Say block first, then add a Move Forward block with 4 steps!",
      },
    ],
    gridSize: { width: 5, height: 3 },
    robotStart: { position: { x: 0, y: 1 }, direction: "east" },
    goalPosition: { x: 4, y: 1 },
    cells: [
      { position: { x: 0, y: 0 }, type: "wall" }, { position: { x: 1, y: 0 }, type: "wall" }, { position: { x: 2, y: 0 }, type: "wall" }, { position: { x: 3, y: 0 }, type: "wall" }, { position: { x: 4, y: 0 }, type: "wall" },
      { position: { x: 0, y: 2 }, type: "wall" }, { position: { x: 1, y: 2 }, type: "wall" }, { position: { x: 2, y: 2 }, type: "wall" }, { position: { x: 3, y: 2 }, type: "wall" }, { position: { x: 4, y: 2 }, type: "wall" },
    ],
    difficulty: "easy",
    conceptTaught: "Output instructions — speech combined with movement",
    badgeReward: "chatterbox",
    constraints: { requiredBlocks: ["say"] },
    isLocked: true,
    unlocksAfter: "level-2",
  },

  // ───────────────────────────────────────────
  // Level 4 — First Turn (5×5)
  // ───────────────────────────────────────────
  {
    id: "level-4",
    number: 4,
    title: "First Turn",
    description: "Move 4 steps East, turn right, then move 4 steps South!",
    story: [
      {
        speaker: "narrator",
        text: "The path turns at the corner! Robo must learn to turn.",
      },
      {
        speaker: "robot",
        text: "I am facing East (Right ➡️). I need to move across, then turn down!",
      },
      {
        speaker: "guide",
        text: "Move Forward 4 steps, add a Turn Right block to face South (Down ⬇️), then Move Forward 4 steps!",
      },
    ],
    gridSize: { width: 5, height: 5 },
    robotStart: { position: { x: 0, y: 0 }, direction: "east" },
    goalPosition: { x: 4, y: 4 },
    cells: [
      { position: { x: 0, y: 1 }, type: "wall" }, { position: { x: 1, y: 1 }, type: "wall" }, { position: { x: 2, y: 1 }, type: "wall" }, { position: { x: 3, y: 1 }, type: "wall" },
      { position: { x: 0, y: 2 }, type: "wall" }, { position: { x: 1, y: 2 }, type: "wall" }, { position: { x: 2, y: 2 }, type: "wall" }, { position: { x: 3, y: 2 }, type: "wall" },
      { position: { x: 0, y: 3 }, type: "wall" }, { position: { x: 1, y: 3 }, type: "wall" }, { position: { x: 2, y: 3 }, type: "wall" }, { position: { x: 3, y: 3 }, type: "wall" },
      { position: { x: 0, y: 4 }, type: "wall" }, { position: { x: 1, y: 4 }, type: "wall" }, { position: { x: 2, y: 4 }, type: "wall" }, { position: { x: 3, y: 4 }, type: "wall" },
    ],
    difficulty: "easy",
    conceptTaught: "Turning — changing direction in a sequence",
    badgeReward: "corner-taker",
    constraints: { maxBlocks: 10 },
    isLocked: true,
    unlocksAfter: "level-3",
  },

  // ───────────────────────────────────────────
  // Level 5 — Around the Corner (5×3)
  // ───────────────────────────────────────────
  {
    id: "level-5",
    number: 5,
    title: "Around the Corner",
    description: "Take a U-turn detour around the wall to reach the star!",
    story: [
      {
        speaker: "narrator",
        text: "A wall blocks the top row. Time to take a U-turn detour!",
      },
      {
        speaker: "robot",
        text: "I start facing East (Right ➡️). I must go down, across, and back up!",
      },
      {
        speaker: "guide",
        text: "Turn Right, Move 2 steps, Turn Left, Move 4 steps, Turn Left, Move 2 steps to the star!",
      },
    ],
    gridSize: { width: 5, height: 3 },
    robotStart: { position: { x: 0, y: 0 }, direction: "east" },
    goalPosition: { x: 4, y: 0 },
    cells: [
      { position: { x: 1, y: 0 }, type: "wall" },
      { position: { x: 2, y: 0 }, type: "wall" },
      { position: { x: 3, y: 0 }, type: "wall" },
    ],
    difficulty: "easy",
    conceptTaught: "Path planning — navigating around obstacles",
    constraints: { maxBlocks: 12 },
    isLocked: true,
    unlocksAfter: "level-4",
  },

  // ───────────────────────────────────────────
  // Level 6 — Repeat Yourself (6×1)
  // ───────────────────────────────────────────
  {
    id: "level-6",
    number: 6,
    title: "Repeat Yourself",
    description: "Use a Repeat block with count set to 5 to reach the star!",
    story: [
      {
        speaker: "narrator",
        text: "Smart programmers use loops instead of stacking lots of move blocks!",
      },
      {
        speaker: "guide",
        text: "Drag a Repeat block, put Move Forward (1 step) inside it, and set the repeat count to 5!",
      },
    ],
    gridSize: { width: 6, height: 1 },
    robotStart: { position: { x: 0, y: 0 }, direction: "east" },
    goalPosition: { x: 5, y: 0 },
    cells: [],
    difficulty: "medium",
    conceptTaught: "Loops — repeat blocks reduce code length",
    badgeReward: "loop-master",
    constraints: { maxBlocks: 5, requiredBlocks: ["repeat"] },
    isLocked: true,
    unlocksAfter: "level-5",
  },

  // ───────────────────────────────────────────
  // Level 7 — L-Shape Loop (5×5)
  // ───────────────────────────────────────────
  {
    id: "level-7",
    number: 7,
    title: "L-Shape Loop",
    description: "Use loops and a turn to solve the L-path easily!",
    story: [
      {
        speaker: "narrator",
        text: "Combine repeat loops with turns for long distances!",
      },
      {
        speaker: "guide",
        text: "Use Repeat count 4 (Move Forward), then Turn Right, then Repeat count 4 (Move Forward)!",
      },
    ],
    gridSize: { width: 5, height: 5 },
    robotStart: { position: { x: 0, y: 0 }, direction: "east" },
    goalPosition: { x: 4, y: 4 },
    cells: [
      { position: { x: 0, y: 1 }, type: "wall" }, { position: { x: 1, y: 1 }, type: "wall" }, { position: { x: 2, y: 1 }, type: "wall" }, { position: { x: 3, y: 1 }, type: "wall" },
      { position: { x: 0, y: 2 }, type: "wall" }, { position: { x: 1, y: 2 }, type: "wall" }, { position: { x: 2, y: 2 }, type: "wall" }, { position: { x: 3, y: 2 }, type: "wall" },
      { position: { x: 0, y: 3 }, type: "wall" }, { position: { x: 1, y: 3 }, type: "wall" }, { position: { x: 2, y: 3 }, type: "wall" }, { position: { x: 3, y: 3 }, type: "wall" },
      { position: { x: 0, y: 4 }, type: "wall" }, { position: { x: 1, y: 4 }, type: "wall" }, { position: { x: 2, y: 4 }, type: "wall" }, { position: { x: 3, y: 4 }, type: "wall" },
    ],
    difficulty: "medium",
    conceptTaught: "Loops with turns — efficient program structures",
    constraints: { maxBlocks: 6, requiredBlocks: ["repeat"] },
    isLocked: true,
    unlocksAfter: "level-6",
  },

  // ───────────────────────────────────────────
  // Level 8 — Musical Robot (5×1)
  // ───────────────────────────────────────────
  {
    id: "level-8",
    number: 8,
    title: "Musical Robot",
    description: "Play a note at every step inside your loop!",
    story: [
      {
        speaker: "narrator",
        text: "The robot has discovered music! Every step plays a note.",
      },
      {
        speaker: "guide",
        text: "Set Repeat count to 4. Put BOTH Play Note and Move Forward inside the loop!",
      },
    ],
    gridSize: { width: 5, height: 1 },
    robotStart: { position: { x: 0, y: 0 }, direction: "east" },
    goalPosition: { x: 4, y: 0 },
    cells: [],
    difficulty: "medium",
    conceptTaught: "Multiple actions inside a loop",
    badgeReward: "musician",
    constraints: { requiredBlocks: ["repeat", "play_note"], maxBlocks: 5 },
    isLocked: true,
    unlocksAfter: "level-7",
  },

  // ───────────────────────────────────────────
  // Level 9 — The Step Counter (For Loops)
  // ───────────────────────────────────────────
  {
    id: "level-9",
    number: 9,
    title: "The Step Counter",
    description: "Use a For Loop to count from 1 to 5 and reach the star!",
    story: [
      {
        speaker: "narrator",
        text: "Robo found a For Loop! It can count numbers automatically.",
      },
      {
        speaker: "robot",
        text: "I can use the variable 'i' to keep track of my steps!",
      },
      {
        speaker: "guide",
        text: "Drag a For Loop, set it from 1 to 5, and put a Move Forward block inside!",
      },
    ],
    gridSize: { width: 6, height: 1 },
    robotStart: { position: { x: 0, y: 0 }, direction: "east" },
    goalPosition: { x: 5, y: 0 },
    cells: [],
    difficulty: "medium",
    conceptTaught: "For Loops — counting iterations",
    constraints: { requiredBlocks: ["for_loop"], maxBlocks: 5 },
    isLocked: true,
    unlocksAfter: "level-8",
  },

  // ───────────────────────────────────────────
  // Level 10 — Helper Functions (Functions)
  // ───────────────────────────────────────────
  {
    id: "level-10",
    number: 10,
    title: "Helper Functions",
    description: "Define a custom function to handle the stairs!",
    story: [
      {
        speaker: "narrator",
        text: "Sometimes we need the same code many times. Let's make a Function!",
      },
      {
        speaker: "robot",
        text: "I need to go Down and Right, over and over in a zigzag.",
      },
      {
        speaker: "guide",
        text: "Inside 'Define Function', put: Turn Right, Move Forward, Turn Left, Move Forward. Then use 'Call Function' 3 times!",
      },
    ],
    gridSize: { width: 4, height: 4 },
    robotStart: { position: { x: 0, y: 0 }, direction: "east" },
    goalPosition: { x: 3, y: 3 },
    cells: [
      // Walls perfectly blocking everything except the diagonal staircase path
      { position: { x: 1, y: 0 }, type: "wall" }, { position: { x: 2, y: 0 }, type: "wall" }, { position: { x: 3, y: 0 }, type: "wall" },
      { position: { x: 2, y: 1 }, type: "wall" }, { position: { x: 3, y: 1 }, type: "wall" },
      { position: { x: 0, y: 2 }, type: "wall" }, { position: { x: 3, y: 2 }, type: "wall" },
      { position: { x: 0, y: 3 }, type: "wall" }, { position: { x: 1, y: 3 }, type: "wall" },
    ],
    difficulty: "hard",
    conceptTaught: "Functions — defining and calling reusable code blocks",
    constraints: { requiredBlocks: ["function_def", "function_call"] },
    isLocked: true,
    unlocksAfter: "level-9",
  },

  // ───────────────────────────────────────────
  // Level 11 — Robot's Backpack (Lists)
  // ───────────────────────────────────────────
  {
    id: "level-11",
    number: 11,
    title: "Robot's Backpack",
    description: "Add an item to your List before walking to the star!",
    story: [
      {
        speaker: "narrator",
        text: "Robo got a Backpack! In coding, we call this a List.",
      },
      {
        speaker: "robot",
        text: "I can store items in my List so I don't forget them.",
      },
      {
        speaker: "guide",
        text: "Drag an 'Add to List' block, then Move Forward 3 steps!",
      },
    ],
    gridSize: { width: 4, height: 1 },
    robotStart: { position: { x: 0, y: 0 }, direction: "east" },
    goalPosition: { x: 3, y: 0 },
    cells: [],
    difficulty: "medium",
    conceptTaught: "Lists — storing and managing data elements",
    constraints: { requiredBlocks: ["list_add"] },
    isLocked: true,
    unlocksAfter: "level-10",
  },

  // ───────────────────────────────────────────
  // Level 12 — Grand Master
  // ───────────────────────────────────────────
  {
    id: "level-12",
    number: 12,
    title: "Grand Master",
    description: "Combine For Loops and Functions to cross the giant square!",
    story: [
      {
        speaker: "narrator",
        text: "A massive empty room. You can solve it however you want!",
      },
      {
        speaker: "guide",
        text: "Try defining a function, then calling it inside a For Loop! Reach the star at the other side.",
      },
    ],
    gridSize: { width: 5, height: 5 },
    robotStart: { position: { x: 0, y: 0 }, direction: "east" },
    goalPosition: { x: 4, y: 4 },
    cells: [],
    difficulty: "hard",
    conceptTaught: "Combining Functions and Loops",
    constraints: { requiredBlocks: ["function_call", "for_loop"] },
    isLocked: true,
    unlocksAfter: "level-11",
  },

  // ───────────────────────────────────────────
  // Level 13 — Colour Trail
  // ───────────────────────────────────────────
  {
    id: "level-13",
    number: 13,
    title: "Colour Trail",
    description: "Change color before moving to paint a trail!",
    story: [
      {
        speaker: "narrator",
        text: "Robo can change colors to paint a colorful trail!",
      },
      {
        speaker: "guide",
        text: "Add a Change Color block, then a Move Forward block set to 4 steps!",
      },
    ],
    gridSize: { width: 5, height: 1 },
    robotStart: { position: { x: 0, y: 0 }, direction: "east" },
    goalPosition: { x: 4, y: 0 },
    cells: [],
    difficulty: "hard",
    conceptTaught: "Appearance blocks combined with movement",
    badgeReward: "colour-artist",
    constraints: { requiredBlocks: ["change_color"] },
    isLocked: true,
    unlocksAfter: "level-12",
  },

  // ───────────────────────────────────────────
  // Level 14 — Grand Finale
  // ───────────────────────────────────────────
  {
    id: "level-14",
    number: 14,
    title: "Grand Finale",
    description: "Use loops, turns, and a Celebrate block at the finish!",
    story: [
      {
        speaker: "narrator",
        text: "The grand finale of the basics! Combine all your skills.",
      },
      {
        speaker: "guide",
        text: "Repeat 4 (Move), Turn Right, Repeat 4 (Move), then add Celebrate at the end!",
      },
    ],
    gridSize: { width: 5, height: 5 },
    robotStart: { position: { x: 0, y: 0 }, direction: "east" },
    goalPosition: { x: 4, y: 4 },
    cells: [
      { position: { x: 0, y: 1 }, type: "wall" }, { position: { x: 1, y: 1 }, type: "wall" }, { position: { x: 2, y: 1 }, type: "wall" }, { position: { x: 3, y: 1 }, type: "wall" },
      { position: { x: 0, y: 2 }, type: "wall" }, { position: { x: 1, y: 2 }, type: "wall" }, { position: { x: 2, y: 2 }, type: "wall" }, { position: { x: 3, y: 2 }, type: "wall" },
      { position: { x: 0, y: 3 }, type: "wall" }, { position: { x: 1, y: 3 }, type: "wall" }, { position: { x: 2, y: 3 }, type: "wall" }, { position: { x: 3, y: 3 }, type: "wall" },
      { position: { x: 0, y: 4 }, type: "wall" }, { position: { x: 1, y: 4 }, type: "wall" }, { position: { x: 2, y: 4 }, type: "wall" }, { position: { x: 3, y: 4 }, type: "wall" },
    ],
    difficulty: "hard",
    conceptTaught: "Full synthesis — combining all block types",
    badgeReward: "grand-finale",
    constraints: { requiredBlocks: ["repeat", "celebrate"], maxBlocks: 10 },
    isLocked: true,
    unlocksAfter: "level-13",
  },

  // ───────────────────────────────────────────
  // Level 15 — Crystal Path
  // ───────────────────────────────────────────
  {
    id: "level-15",
    number: 15,
    title: "Crystal Path",
    description: "Navigate a zig-zag through the crystal caves!",
    story: [
      {
        speaker: "narrator",
        text: "Robo enters the shimmering Crystal Caves deep beneath the kingdom.",
      },
      {
        speaker: "robot",
        text: "I start facing East (Right ➡️). The path turns down and up!",
      },
      {
        speaker: "guide",
        text: "Move East 1 step, Turn Right, Move South 2 steps, Turn Left, Move East 2 steps, Turn Left, Move North 2 steps, Turn Right, Move East 2 steps!",
      },
    ],
    gridSize: { width: 6, height: 3 },
    robotStart: { position: { x: 0, y: 0 }, direction: "east" },
    goalPosition: { x: 5, y: 0 },
    cells: [
      { position: { x: 2, y: 0 }, type: "wall" },
      { position: { x: 0, y: 1 }, type: "wall" },
      { position: { x: 2, y: 1 }, type: "wall" },
      { position: { x: 4, y: 1 }, type: "wall" },
      { position: { x: 5, y: 1 }, type: "wall" },
    ],
    difficulty: "medium",
    conceptTaught: "Combining turns with movement in zig-zag spaces",
    constraints: { maxBlocks: 12 },
    isLocked: true,
    unlocksAfter: "level-14",
  },

  // ───────────────────────────────────────────
  // Level 16 — Water Bridge
  // ───────────────────────────────────────────
  {
    id: "level-16",
    number: 16,
    title: "Water Bridge",
    description: "Cross the water by finding the safe bridge path!",
    story: [
      {
        speaker: "narrator",
        text: "A wide underground lake blocks the path. Stay on the land tiles!",
      },
      {
        speaker: "robot",
        text: "I am facing East (Right ➡️). Water is above and below me!",
      },
      {
        speaker: "guide",
        text: "Move Forward 2 steps East, Turn Right (South), Move 1 step, Turn Left (East), Move 2 steps, Turn Left (North), Move 1 step, Turn Right (East), Move 1 step!",
      },
    ],
    gridSize: { width: 6, height: 4 },
    robotStart: { position: { x: 0, y: 1 }, direction: "east" },
    goalPosition: { x: 5, y: 1 },
    cells: [
      { position: { x: 0, y: 0 }, type: "water" }, { position: { x: 1, y: 0 }, type: "water" }, { position: { x: 2, y: 0 }, type: "water" }, { position: { x: 3, y: 0 }, type: "water" }, { position: { x: 4, y: 0 }, type: "water" }, { position: { x: 5, y: 0 }, type: "water" },
      { position: { x: 0, y: 3 }, type: "water" }, { position: { x: 1, y: 3 }, type: "water" }, { position: { x: 2, y: 3 }, type: "water" }, { position: { x: 3, y: 3 }, type: "water" }, { position: { x: 4, y: 3 }, type: "water" }, { position: { x: 5, y: 3 }, type: "water" },
      { position: { x: 3, y: 1 }, type: "water" }, { position: { x: 0, y: 2 }, type: "water" }, { position: { x: 1, y: 2 }, type: "water" }, { position: { x: 5, y: 2 }, type: "water" },
    ],
    difficulty: "medium",
    conceptTaught: "Navigating around water hazards",
    constraints: { maxBlocks: 10 },
    isLocked: true,
    unlocksAfter: "level-15",
  },

  // ───────────────────────────────────────────
  // Level 17 — Crystal Song
  // ───────────────────────────────────────────
  {
    id: "level-17",
    number: 17,
    title: "Crystal Song",
    description: "Play a melody as you walk 5 steps through the crystal corridor!",
    story: [
      {
        speaker: "narrator",
        text: "The crystals hum with music. They respond to Robo's notes!",
      },
      {
        speaker: "robot",
        text: "I start facing East (Right ➡️). Put Play Note inside my repeat loop!",
      },
      {
        speaker: "guide",
        text: "Put Play Note and Move Forward inside a Repeat loop set to count = 5!",
      },
    ],
    gridSize: { width: 6, height: 1 },
    robotStart: { position: { x: 0, y: 0 }, direction: "east" },
    goalPosition: { x: 5, y: 0 },
    cells: [],
    difficulty: "medium",
    conceptTaught: "Sequencing multiple actions inside loops",
    constraints: { requiredBlocks: ["repeat", "play_note"], maxBlocks: 6 },
    isLocked: true,
    unlocksAfter: "level-16",
  },

  // ───────────────────────────────────────────
  // Level 18 — Cloud Walk (Spiral)
  // ───────────────────────────────────────────
  {
    id: "level-18",
    number: 18,
    title: "Cloud Walk",
    description: "Walk the spiral path through the clouds to reach the sky star!",
    story: [
      {
        speaker: "narrator",
        text: "High above the kingdom, Robo finds a spiral path through the clouds.",
      },
      {
        speaker: "robot",
        text: "I start facing East (Right ➡️). The path spirals inward to the center!",
      },
      {
        speaker: "guide",
        text: "Move East 4, Turn Right, Move South 4, Turn Right, Move West 4, Turn Right, Move North 2, Turn Right, Move East 2!",
      },
    ],
    gridSize: { width: 5, height: 5 },
    robotStart: { position: { x: 0, y: 0 }, direction: "east" },
    goalPosition: { x: 2, y: 2 },
    cells: [
      // Walls carefully placed to strictly define the spiral and block shortcuts
      { position: { x: 0, y: 1 }, type: "wall" }, { position: { x: 1, y: 1 }, type: "wall" }, { position: { x: 2, y: 1 }, type: "wall" }, { position: { x: 3, y: 1 }, type: "wall" },
      { position: { x: 3, y: 2 }, type: "wall" },
      { position: { x: 1, y: 3 }, type: "wall" }, { position: { x: 2, y: 3 }, type: "wall" }, { position: { x: 3, y: 3 }, type: "wall" },
    ],
    difficulty: "hard",
    conceptTaught: "Complex path planning with multiple turns",
    constraints: { maxBlocks: 15 },
    isLocked: true,
    unlocksAfter: "level-17",
  },

  // ───────────────────────────────────────────
  // Level 19 — Dark Labyrinth
  // ───────────────────────────────────────────
  {
    id: "level-19",
    number: 19,
    title: "Dark Labyrinth",
    description: "Navigate the snake corridor to reach row 5, column 5!",
    story: [
      {
        speaker: "narrator",
        text: "The deepest part of the forest — a snake maze that tests every skill.",
      },
      {
        speaker: "robot",
        text: "I start facing East (Right ➡️) at row 0 column 0!",
      },
      {
        speaker: "guide",
        text: "Move East 5, Turn Right, Move South 2, Turn Right, Move West 5, Turn Left, Move South 2, Turn Left, Move East 5, Turn Right, Move South 1!",
      },
    ],
    gridSize: { width: 6, height: 6 },
    robotStart: { position: { x: 0, y: 0 }, direction: "east" },
    goalPosition: { x: 5, y: 5 },
    cells: [
      { position: { x: 0, y: 1 }, type: "wall" }, { position: { x: 1, y: 1 }, type: "wall" }, { position: { x: 2, y: 1 }, type: "wall" }, { position: { x: 3, y: 1 }, type: "wall" }, { position: { x: 4, y: 1 }, type: "wall" },
      { position: { x: 1, y: 3 }, type: "wall" }, { position: { x: 2, y: 3 }, type: "wall" }, { position: { x: 3, y: 3 }, type: "wall" }, { position: { x: 4, y: 3 }, type: "wall" }, { position: { x: 5, y: 3 }, type: "wall" },
    ],
    difficulty: "hard",
    conceptTaught: "Synthesising all learned concepts in a complex challenge",
    constraints: { maxBlocks: 18 },
    isLocked: true,
    unlocksAfter: "level-18",
  },

  // ───────────────────────────────────────────
  // Level 20 — Star Champion
  // ───────────────────────────────────────────
  {
    id: "level-20",
    number: 20,
    title: "Star Champion",
    description: "The ultimate challenge! Reach the star and celebrate to win!",
    story: [
      {
        speaker: "narrator",
        text: "The final challenge — only a true coding champion can complete this.",
      },
      {
        speaker: "robot",
        text: "I start facing East (Right ➡️) at top-left (0,0)!",
      },
      {
        speaker: "guide",
        text: "Move East 5 steps around the outer ring, Turn Right, Move South 5 steps, then add Celebrate at the end!",
      },
    ],
    gridSize: { width: 6, height: 6 },
    robotStart: { position: { x: 0, y: 0 }, direction: "east" },
    goalPosition: { x: 5, y: 5 },
    cells: [
      { position: { x: 1, y: 1 }, type: "wall" }, { position: { x: 2, y: 1 }, type: "wall" }, { position: { x: 3, y: 1 }, type: "wall" }, { position: { x: 4, y: 1 }, type: "wall" },
      { position: { x: 1, y: 2 }, type: "wall" }, { position: { x: 2, y: 2 }, type: "wall" }, { position: { x: 3, y: 2 }, type: "wall" }, { position: { x: 4, y: 2 }, type: "wall" },
      { position: { x: 1, y: 3 }, type: "wall" }, { position: { x: 2, y: 3 }, type: "wall" }, { position: { x: 3, y: 3 }, type: "wall" }, { position: { x: 4, y: 3 }, type: "wall" },
      { position: { x: 1, y: 4 }, type: "wall" }, { position: { x: 2, y: 4 }, type: "wall" }, { position: { x: 3, y: 4 }, type: "wall" }, { position: { x: 4, y: 4 }, type: "wall" },
    ],
    difficulty: "hard",
    conceptTaught: "Full mastery — combining all coding concepts learned",
    badgeReward: "star-champion",
    constraints: { requiredBlocks: ["celebrate"], maxBlocks: 12 },
    isLocked: true,
    unlocksAfter: "level-19",
  },
];

export function getLevelById(id: string): Level | undefined {
  return LEVELS.find((level) => level.id === id);
}

export function getUnlockedLevels(completedIds: Set<string>): Level[] {
  return LEVELS.filter((level) => {
    if (!level.isLocked) return true;
    if (level.unlocksAfter === null) return true;
    return completedIds.has(level.unlocksAfter);
  });
}

export function getNextLevel(currentId: string): Level | null {
  const currentIndex = LEVELS.findIndex((l) => l.id === currentId);
  if (currentIndex === -1 || currentIndex === LEVELS.length - 1) return null;
  return LEVELS[currentIndex + 1];
}

export const TOTAL_LEVELS = LEVELS.length;