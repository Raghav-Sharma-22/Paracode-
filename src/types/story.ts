/**
 * @fileoverview Story mode type definitions for ParaCode
 *
 * Rich cutscene system with multiple characters, dialogue,
 * and player choices for an immersive learning experience.
 */

/**
 * All available characters in the ParaCode story universe.
 */
export type CharacterId =
  | "robo"           // Main hero — young curious robot
  | "sparkle"        // Wise guide — friendly star
  | "professor_bit"  // Teacher — helpful tutor
  | "bugsy"          // Playful villain — mischievous bug
  | "queen_luna"     // Ruler — wise queen of stars
  | "narrator";      // Story narrator (invisible voice)

/**
 * Character emotion/pose for the current dialogue line.
 */
export type CharacterEmotion =
  | "happy"
  | "sad"
  | "excited"
  | "worried"
  | "angry"
  | "surprised"
  | "thinking"
  | "neutral";

/**
 * A single line of dialogue in a story sequence.
 */
export interface DialogueLine {
  /** Which character is speaking */
  speaker: CharacterId;

  /** The text they say */
  text: string;

  /** Their emotional state */
  emotion?: CharacterEmotion;

  /** Optional sound effect key */
  sound?: "gasp" | "cheer" | "laugh" | "sigh" | "surprise";
}

/**
 * Optional player choice within a story sequence.
 */
export interface StoryChoice {
  /** Choice text shown to player */
  text: string;

  /** Response dialogue after choosing this option */
  response: DialogueLine[];
}

/**
 * A complete cutscene shown before or after a level.
 */
export interface Cutscene {
  /** Unique ID for this cutscene */
  id: string;

  /** All dialogue lines in order */
  dialogues: DialogueLine[];

  /** Optional player choice at the end */
  choice?: {
    prompt: string;
    options: StoryChoice[];
  };

  /** Background theme for this cutscene */
  background?: "day" | "night" | "sunset" | "space" | "kingdom" | "maze";
}

/**
 * A chapter groups multiple levels with a story arc.
 */
export interface StoryChapter {
  /** Chapter identifier */
  id: string;

  /** Chapter number for display */
  number: number;

  /** Chapter title */
  title: string;

  /** Short chapter description */
  subtitle: string;

  /** Which levels belong to this chapter */
  levelIds: string[];

  /** Chapter intro cutscene */
  intro: Cutscene;

  /** Chapter completion cutscene */
  outro: Cutscene;

  /** Colour theme for chapter */
  theme: {
    primary: string;
    secondary: string;
    background: string;
  };
}

/**
 * Complete story structure with all chapters and level cutscenes.
 */
export interface StoryData {
  /** All chapters in order */
  chapters: StoryChapter[];

  /** Cutscene for each level (keyed by level ID) */
  levelCutscenes: Record<
    string,
    {
      /** Shown before starting the level */
      intro?: Cutscene;

      /** Shown after completing the level */
      outro?: Cutscene;
    }
  >;
}

/**
 * Character metadata for display.
 */
export interface CharacterInfo {
  id: CharacterId;
  name: string;
  emoji: string;
  colour: string;
  description: string;
}