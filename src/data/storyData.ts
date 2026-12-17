/**
 * @fileoverview Complete story data for ParaCode
 *
 * Contains all cutscenes, chapters, and character information
 * for the "Star Kingdom Adventure" story arc across 8 chapters
 * and 20 levels.
 */

import type { StoryData, CharacterInfo, CharacterId } from "@/types/story";

// ─────────────────────────────────────────────
// Character Definitions
// ─────────────────────────────────────────────

export const CHARACTERS: Record<CharacterId, CharacterInfo> = {
  robo: {
    id: "robo",
    name: "Robo",
    emoji: "🤖",
    colour: "#6366f1",
    description: "A curious young robot on an amazing adventure",
  },
  sparkle: {
    id: "sparkle",
    name: "Sparkle",
    emoji: "⭐",
    colour: "#f59e0b",
    description: "A friendly guide star with ancient wisdom",
  },
  professor_bit: {
    id: "professor_bit",
    name: "Professor Bit",
    emoji: "👨‍🏫",
    colour: "#8b5cf6",
    description: "A wise coding teacher who loves to help",
  },
  bugsy: {
    id: "bugsy",
    name: "Bugsy",
    emoji: "🐛",
    colour: "#ef4444",
    description: "A playful bug who causes friendly mischief",
  },
  queen_luna: {
    id: "queen_luna",
    name: "Queen Luna",
    emoji: "👸",
    colour: "#ec4899",
    description: "The kind queen of the Star Kingdom",
  },
  narrator: {
    id: "narrator",
    name: "Narrator",
    emoji: "📖",
    colour: "#64748b",
    description: "The storyteller of ParaCode",
  },
};

// ─────────────────────────────────────────────
// Chapters & Cutscenes
// ─────────────────────────────────────────────

export const STORY_DATA: StoryData = {
  chapters: [
    // ─────────────────────────────────────────
    // Chapter 1: Awakening
    // ─────────────────────────────────────────
    {
      id: "chapter-1",
      number: 1,
      title: "Awakening",
      subtitle: "A hero is born in the Star Kingdom",
      levelIds: ["level-1", "level-2"],
      theme: {
        primary: "#6366f1",
        secondary: "#a855f7",
        background: "linear-gradient(135deg, #eef2ff 0%, #f3e8ff 100%)",
      },
      intro: {
        id: "ch1-intro",
        background: "day",
        dialogues: [
          {
            speaker: "narrator",
            text: "Long ago, in a magical land called the Star Kingdom, lived a young robot named Robo...",
            emotion: "neutral",
          },
          {
            speaker: "robo",
            text: "Where... where am I? Everything is so bright and shiny!",
            emotion: "surprised",
          },
          {
            speaker: "sparkle",
            text: "Welcome, little robot! I am Sparkle, a guide star of this kingdom.",
            emotion: "happy",
          },
          {
            speaker: "robo",
            text: "A talking star?! This is amazing! But... what am I doing here?",
            emotion: "excited",
          },
          {
            speaker: "sparkle",
            text: "The Star Kingdom needs a hero. A mischievous bug named Bugsy has scattered all our precious stars across the land!",
            emotion: "worried",
          },
          {
            speaker: "robo",
            text: "That's terrible! I want to help! But... I don't know how.",
            emotion: "sad",
          },
          {
            speaker: "sparkle",
            text: "Don't worry, brave Robo! I will teach you the ancient art of CODING. With code, you can do anything!",
            emotion: "excited",
          },
        ],
      },
      outro: {
        id: "ch1-outro",
        background: "sunset",
        dialogues: [
          {
            speaker: "sparkle",
            text: "Wonderful, Robo! You've completed your first steps as a coder!",
            emotion: "happy",
          },
          {
            speaker: "robo",
            text: "That was easier than I thought! Coding is fun!",
            emotion: "excited",
          },
          {
            speaker: "sparkle",
            text: "But this was just the beginning. Now we must find Professor Bit to learn more advanced skills!",
            emotion: "thinking",
          },
          {
            speaker: "narrator",
            text: "And so, Robo's journey continued into the magical forest of knowledge...",
            emotion: "neutral",
          },
        ],
      },
    },

    // ─────────────────────────────────────────
    // Chapter 2: Learning the Ways
    // ─────────────────────────────────────────
    {
      id: "chapter-2",
      number: 2,
      title: "Learning the Ways",
      subtitle: "Meet the wise Professor Bit",
      levelIds: ["level-3", "level-4", "level-5"],
      theme: {
        primary: "#10b981",
        secondary: "#22c55e",
        background: "linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)",
      },
      intro: {
        id: "ch2-intro",
        background: "day",
        dialogues: [
          {
            speaker: "narrator",
            text: "Deep in the forest of knowledge, Robo and Sparkle met a very wise character...",
            emotion: "neutral",
          },
          {
            speaker: "professor_bit",
            text: "Well, well! A young robot learning to code? Excellent!",
            emotion: "excited",
          },
          {
            speaker: "robo",
            text: "Are you Professor Bit? Sparkle told me you're the best teacher!",
            emotion: "happy",
          },
          {
            speaker: "professor_bit",
            text: "Ha ha! Sparkle is too kind. But yes, I love teaching. Today, we'll learn about SPEAKING and TURNING!",
            emotion: "happy",
          },
          {
            speaker: "professor_bit",
            text: "You see, in coding, robots don't just move. They can SAY things and CHANGE DIRECTION!",
            emotion: "thinking",
          },
          {
            speaker: "robo",
            text: "Wow! Can I say 'Hello World'?",
            emotion: "excited",
          },
          {
            speaker: "professor_bit",
            text: "Ha ha! Every coder's first words. Yes, absolutely! Let's begin the lessons!",
            emotion: "happy",
          },
        ],
      },
      outro: {
        id: "ch2-outro",
        background: "sunset",
        dialogues: [
          {
            speaker: "bugsy",
            text: "Buzz buzz! Well, well, well... what do we have here?",
            emotion: "angry",
          },
          {
            speaker: "robo",
            text: "Who... who are you?",
            emotion: "worried",
          },
          {
            speaker: "sparkle",
            text: "That's Bugsy! The mischief-maker who stole our stars!",
            emotion: "angry",
          },
          {
            speaker: "bugsy",
            text: "Ooh, a little robot learning to code? How CUTE! But you'll NEVER catch me!",
            emotion: "excited",
          },
          {
            speaker: "bugsy",
            text: "Buzz buzz! Try to keep up if you can!",
            emotion: "happy",
          },
          {
            speaker: "robo",
            text: "Hey! Come back here!",
            emotion: "angry",
          },
          {
            speaker: "professor_bit",
            text: "Don't worry, Robo. Next chapter, we'll learn LOOPS — the secret weapon to catch Bugsy!",
            emotion: "thinking",
          },
        ],
      },
    },

    // ─────────────────────────────────────────
    // Chapter 3: The Great Journey
    // ─────────────────────────────────────────
    {
      id: "chapter-3",
      number: 3,
      title: "The Great Journey",
      subtitle: "Master the power of loops",
      levelIds: ["level-6", "level-7", "level-8"],
      theme: {
        primary: "#f59e0b",
        secondary: "#ef4444",
        background: "linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%)",
      },
      intro: {
        id: "ch3-intro",
        background: "kingdom",
        dialogues: [
          {
            speaker: "narrator",
            text: "Determined to catch Bugsy, Robo and friends journeyed to the Great Kingdom Centre...",
            emotion: "neutral",
          },
          {
            speaker: "professor_bit",
            text: "Robo, today you'll learn the MOST powerful coding trick — LOOPS!",
            emotion: "excited",
          },
          {
            speaker: "robo",
            text: "Loops? What are those?",
            emotion: "thinking",
          },
          {
            speaker: "professor_bit",
            text: "Instead of writing 'move forward' 10 times, you can just say 'repeat 10 times'! Isn't that magical?",
            emotion: "happy",
          },
          {
            speaker: "sparkle",
            text: "Loops are how skilled coders solve big problems with tiny amounts of code!",
            emotion: "excited",
          },
          {
            speaker: "robo",
            text: "Amazing! With loops, we can definitely catch Bugsy!",
            emotion: "excited",
          },
          {
            speaker: "sparkle",
            text: "And there's more! You'll also discover MUSICAL stars and COLOURFUL magic!",
            emotion: "happy",
          },
        ],
      },
      outro: {
        id: "ch3-outro",
        background: "night",
        dialogues: [
          {
            speaker: "robo",
            text: "I feel so powerful now! Loops, sounds, colours — I've learned so much!",
            emotion: "excited",
          },
          {
            speaker: "bugsy",
            text: "Buzz! You're getting good, little robot... TOO good!",
            emotion: "worried",
          },
          {
            speaker: "professor_bit",
            text: "Robo, you're ready. It's time to face Bugsy in the ultimate coding challenge!",
            emotion: "thinking",
          },
          {
            speaker: "queen_luna",
            text: "Brave Robo... I have watched your progress from afar. The kingdom needs you now.",
            emotion: "happy",
          },
          {
            speaker: "robo",
            text: "Queen Luna! I will not fail you. I'm ready for the final battle!",
            emotion: "excited",
          },
        ],
      },
    },

    // ─────────────────────────────────────────
    // Chapter 4: The Final Confrontation
    // ─────────────────────────────────────────
    {
      id: "chapter-4",
      number: 4,
      title: "The Final Confrontation",
      subtitle: "Face Bugsy and save the kingdom",
      levelIds: ["level-9", "level-10"],
      theme: {
        primary: "#8b5cf6",
        secondary: "#ec4899",
        background: "linear-gradient(135deg, #f5f3ff 0%, #fce7f3 100%)",
      },
      intro: {
        id: "ch4-intro",
        background: "night",
        dialogues: [
          {
            speaker: "narrator",
            text: "Under the starry night sky, Robo entered the final challenge...",
            emotion: "neutral",
          },
          {
            speaker: "bugsy",
            text: "So, you've come to face me! I must admit, you've become quite the coder!",
            emotion: "surprised",
          },
          {
            speaker: "robo",
            text: "Bugsy, this isn't about fighting. Why did you steal the stars?",
            emotion: "thinking",
          },
          {
            speaker: "bugsy",
            text: "Well... I was lonely. Everyone in the kingdom had a purpose, but I was just a little bug...",
            emotion: "sad",
          },
          {
            speaker: "robo",
            text: "Oh Bugsy... you don't need to steal to be important. Everyone matters, even you!",
            emotion: "happy",
          },
          {
            speaker: "sparkle",
            text: "That's true, Bugsy! You could help us instead of causing trouble!",
            emotion: "excited",
          },
          {
            speaker: "bugsy",
            text: "Really? You'd let me join you? Buzz buzz! I'd love that!",
            emotion: "excited",
          },
          {
            speaker: "queen_luna",
            text: "Then let us all work together. Robo, complete these final challenges and unite the kingdom!",
            emotion: "happy",
          },
        ],
      },
      outro: {
        id: "ch4-outro",
        background: "kingdom",
        dialogues: [
          {
            speaker: "narrator",
            text: "And so, with Robo's coding skills and Bugsy's newfound friendship, the Star Kingdom was united once more!",
            emotion: "neutral",
          },
          {
            speaker: "queen_luna",
            text: "Robo, you have shown us that coding is not just about solving puzzles — it's about kindness, creativity, and courage!",
            emotion: "happy",
          },
          {
            speaker: "robo",
            text: "I couldn't have done it without my friends. Thank you Sparkle, Professor Bit, and even you, Bugsy!",
            emotion: "excited",
          },
          {
            speaker: "sparkle",
            text: "You are now officially a CODING CHAMPION of the Star Kingdom! ⭐",
            emotion: "excited",
          },
          {
            speaker: "bugsy",
            text: "Buzz! I'm so proud to be your friend, Robo!",
            emotion: "happy",
          },
          {
            speaker: "professor_bit",
            text: "Remember, Robo — your journey with coding has only just begun. There's so much more to explore!",
            emotion: "thinking",
          },
          {
            speaker: "narrator",
            text: "But the adventure was far from over. New worlds awaited beneath the surface...",
            emotion: "neutral",
          },
        ],
      },
    },

    // ─────────────────────────────────────────
    // Chapter 5: The Crystal Caves
    // ─────────────────────────────────────────
    {
      id: "chapter-5",
      number: 5,
      title: "The Crystal Caves",
      subtitle: "Explore the sparkling underground world",
      levelIds: ["level-11", "level-12", "level-13"],
      theme: {
        primary: "#06b6d4",
        secondary: "#0891b2",
        background: "linear-gradient(135deg, #ecfeff 0%, #cffafe 100%)",
      },
      intro: {
        id: "ch5-intro",
        background: "maze",
        dialogues: [
          {
            speaker: "narrator",
            text: "With the Star Kingdom saved, Robo discovered a hidden entrance to the Crystal Caves...",
            emotion: "neutral",
          },
          {
            speaker: "sparkle",
            text: "These caves hold ancient crystals that sing with music! But they are full of traps.",
            emotion: "worried",
          },
          {
            speaker: "robo",
            text: "Underground caves? With singing crystals? I have to explore!",
            emotion: "excited",
          },
          {
            speaker: "professor_bit",
            text: "Be careful, Robo. The caves have water and narrow passages. Use your coding skills wisely!",
            emotion: "thinking",
          },
        ],
      },
      outro: {
        id: "ch5-outro",
        background: "sunset",
        dialogues: [
          {
            speaker: "robo",
            text: "The Crystal Caves were amazing! I made music with actual crystals!",
            emotion: "excited",
          },
          {
            speaker: "sparkle",
            text: "And you navigated water hazards like a pro! I am proud of you!",
            emotion: "happy",
          },
          {
            speaker: "narrator",
            text: "But there was more to discover. High above, the Sky Kingdom awaited...",
            emotion: "neutral",
          },
        ],
      },
    },

    // ─────────────────────────────────────────
    // Chapter 6: The Sky Kingdom
    // ─────────────────────────────────────────
    {
      id: "chapter-6",
      number: 6,
      title: "The Sky Kingdom",
      subtitle: "Soar through clouds and rainbows",
      levelIds: ["level-14", "level-15", "level-16"],
      theme: {
        primary: "#3b82f6",
        secondary: "#60a5fa",
        background: "linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)",
      },
      intro: {
        id: "ch6-intro",
        background: "space",
        dialogues: [
          {
            speaker: "narrator",
            text: "Above the clouds, a kingdom of floating islands shimmered in the sunlight...",
            emotion: "neutral",
          },
          {
            speaker: "queen_luna",
            text: "Welcome to the Sky Kingdom, Robo! Here the paths are made of clouds and rainbows.",
            emotion: "happy",
          },
          {
            speaker: "robo",
            text: "Floating islands! This is the most beautiful place I have ever seen!",
            emotion: "excited",
          },
          {
            speaker: "bugsy",
            text: "Buzz! I painted some of these clouds! Pretty, right?",
            emotion: "happy",
          },
        ],
      },
      outro: {
        id: "ch6-outro",
        background: "sunset",
        dialogues: [
          {
            speaker: "robo",
            text: "I walked on clouds and painted a rainbow bridge! Coding is magical!",
            emotion: "excited",
          },
          {
            speaker: "queen_luna",
            text: "Your skills are growing, Robo. But one more challenge awaits...",
            emotion: "thinking",
          },
          {
            speaker: "narrator",
            text: "A dark forest lay ahead, hiding the greatest challenges yet...",
            emotion: "neutral",
          },
        ],
      },
    },

    // ─────────────────────────────────────────
    // Chapter 7: The Shadow Forest
    // ─────────────────────────────────────────
    {
      id: "chapter-7",
      number: 7,
      title: "The Shadow Forest",
      subtitle: "Face the darkness with courage and code",
      levelIds: ["level-17", "level-18", "level-19"],
      theme: {
        primary: "#059669",
        secondary: "#10b981",
        background: "linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)",
      },
      intro: {
        id: "ch7-intro",
        background: "night",
        dialogues: [
          {
            speaker: "narrator",
            text: "The Shadow Forest — a place where few robots dare to go...",
            emotion: "neutral",
          },
          {
            speaker: "robo",
            text: "It is so dark in here. But I am not afraid anymore!",
            emotion: "happy",
          },
          {
            speaker: "professor_bit",
            text: "The trees here respond to music. Play notes and they light up!",
            emotion: "excited",
          },
          {
            speaker: "sparkle",
            text: "Use everything you have learned, Robo. This forest will test all your skills!",
            emotion: "worried",
          },
        ],
      },
      outro: {
        id: "ch7-outro",
        background: "sunset",
        dialogues: [
          {
            speaker: "robo",
            text: "I made it through the Shadow Forest! The singing trees were incredible!",
            emotion: "excited",
          },
          {
            speaker: "professor_bit",
            text: "Magnificent! You are ready for the final ultimate challenge!",
            emotion: "happy",
          },
          {
            speaker: "queen_luna",
            text: "One last test, Robo. Prove you are the true Star Champion!",
            emotion: "excited",
          },
        ],
      },
    },

    // ─────────────────────────────────────────
    // Chapter 8: Return of the Stars
    // ─────────────────────────────────────────
    {
      id: "chapter-8",
      number: 8,
      title: "Return of the Stars",
      subtitle: "The ultimate challenge awaits",
      levelIds: ["level-20"],
      theme: {
        primary: "#f59e0b",
        secondary: "#fbbf24",
        background: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
      },
      intro: {
        id: "ch8-intro",
        background: "kingdom",
        dialogues: [
          {
            speaker: "narrator",
            text: "All the stars have been gathered. One final challenge remains...",
            emotion: "neutral",
          },
          {
            speaker: "queen_luna",
            text: "Robo, you have journeyed through caves, skies, and forests. This is your final test!",
            emotion: "excited",
          },
          {
            speaker: "sparkle",
            text: "We believe in you! Use every skill, every trick, every lesson!",
            emotion: "happy",
          },
          {
            speaker: "bugsy",
            text: "Buzz buzz! Go Robo! You are the best coder in the Star Kingdom!",
            emotion: "excited",
          },
          {
            speaker: "professor_bit",
            text: "Loops, turns, music, colours, celebrations — combine them all!",
            emotion: "thinking",
          },
          {
            speaker: "robo",
            text: "I am ready. For the Star Kingdom! For coding! Let's go!",
            emotion: "excited",
          },
        ],
      },
      outro: {
        id: "ch8-outro",
        background: "kingdom",
        dialogues: [
          {
            speaker: "narrator",
            text: "And so, Robo completed the ultimate challenge, becoming the legendary Star Champion!",
            emotion: "neutral",
          },
          {
            speaker: "queen_luna",
            text: "I crown you the STAR CHAMPION of the Star Kingdom! You have proven that anyone can code!",
            emotion: "excited",
          },
          {
            speaker: "robo",
            text: "Thank you everyone! This adventure taught me that coding is about creativity, courage, and friendship!",
            emotion: "excited",
          },
          {
            speaker: "sparkle",
            text: "Your journey does not end here, Robo. There are infinite worlds to code!",
            emotion: "happy",
          },
          {
            speaker: "bugsy",
            text: "Buzz! And now I know that bugs are not just problems — we are part of the adventure!",
            emotion: "happy",
          },
          {
            speaker: "professor_bit",
            text: "Remember, the best code is yet to be written. Keep learning, keep creating!",
            emotion: "thinking",
          },
          {
            speaker: "narrator",
            text: "And they all lived happily ever after, coding new adventures together. But the real adventure... was just beginning.",
            emotion: "neutral",
          },
        ],
      },
    },
  ],

  // ─────────────────────────────────────────
  // Individual Level Cutscenes
  // ─────────────────────────────────────────
  levelCutscenes: {
    "level-1": {
      intro: {
        id: "level-1-intro",
        dialogues: [
          {
            speaker: "sparkle",
            text: "See that shiny star? Guide Robo to reach it! Just add MOVE FORWARD blocks!",
            emotion: "excited",
          },
        ],
      },
      outro: {
        id: "level-1-outro",
        dialogues: [
          {
            speaker: "robo",
            text: "I did it! I moved and reached the star! This is so fun!",
            emotion: "excited",
          },
        ],
      },
    },
    "level-2": {
      intro: {
        id: "level-2-intro",
        dialogues: [
          {
            speaker: "sparkle",
            text: "This star is a bit farther. Add more MOVE FORWARD blocks to reach it!",
            emotion: "happy",
          },
        ],
      },
      outro: {
        id: "level-2-outro",
        dialogues: [
          {
            speaker: "robo",
            text: "Wow! Adding more blocks makes me go further! I understand!",
            emotion: "excited",
          },
        ],
      },
    },
    "level-3": {
      intro: {
        id: "level-3-intro",
        dialogues: [
          {
            speaker: "professor_bit",
            text: "Time to talk! Use the SAY block to make Robo greet the star!",
            emotion: "excited",
          },
        ],
      },
      outro: {
        id: "level-3-outro",
        dialogues: [
          {
            speaker: "robo",
            text: "I can talk! I said hello to the star and everything!",
            emotion: "happy",
          },
        ],
      },
    },
    "level-4": {
      intro: {
        id: "level-4-intro",
        dialogues: [
          {
            speaker: "professor_bit",
            text: "The path bends here! Use TURN RIGHT to change direction before moving!",
            emotion: "thinking",
          },
        ],
      },
      outro: {
        id: "level-4-outro",
        dialogues: [
          {
            speaker: "robo",
            text: "Turning is like magic! Now I can go anywhere!",
            emotion: "excited",
          },
        ],
      },
    },
    "level-5": {
      intro: {
        id: "level-5-intro",
        dialogues: [
          {
            speaker: "professor_bit",
            text: "A wall blocks the direct path! Go around it using turns and moves!",
            emotion: "worried",
          },
        ],
      },
      outro: {
        id: "level-5-outro",
        dialogues: [
          {
            speaker: "robo",
            text: "Going around obstacles is easy when you plan ahead!",
            emotion: "excited",
          },
        ],
      },
    },
    "level-6": {
      intro: {
        id: "level-6-intro",
        dialogues: [
          {
            speaker: "professor_bit",
            text: "MAGIC TIME! Use ONE Repeat block with Move Forward inside — it does the work of many!",
            emotion: "excited",
          },
        ],
      },
      outro: {
        id: "level-6-outro",
        dialogues: [
          {
            speaker: "robo",
            text: "LOOPS! One block did the work of five! This is INCREDIBLE!",
            emotion: "excited",
          },
        ],
      },
    },
    "level-7": {
      intro: {
        id: "level-7-intro",
        dialogues: [
          {
            speaker: "professor_bit",
            text: "Use a repeat block for forward moves, then add a Turn Right after it!",
            emotion: "thinking",
          },
        ],
      },
      outro: {
        id: "level-7-outro",
        dialogues: [
          {
            speaker: "robo",
            text: "Loops with turns... it's like a dance routine!",
            emotion: "happy",
          },
        ],
      },
    },
    "level-8": {
      intro: {
        id: "level-8-intro",
        dialogues: [
          {
            speaker: "sparkle",
            text: "Musical stars! Put a PLAY NOTE block inside your loop to make beautiful music!",
            emotion: "excited",
          },
        ],
      },
      outro: {
        id: "level-8-outro",
        dialogues: [
          {
            speaker: "robo",
            text: "🎵 La la la! I made a whole song with just one loop!",
            emotion: "excited",
          },
        ],
      },
    },
    "level-9": {
      intro: {
        id: "level-9-intro",
        dialogues: [
          {
            speaker: "sparkle",
            text: "Time to paint the world! Use CHANGE COLOUR blocks between your moves!",
            emotion: "happy",
          },
        ],
      },
      outro: {
        id: "level-9-outro",
        dialogues: [
          {
            speaker: "robo",
            text: "I'm a rainbow robot! Every step a different colour!",
            emotion: "excited",
          },
        ],
      },
    },
    "level-10": {
      intro: {
        id: "level-10-intro",
        dialogues: [
          {
            speaker: "queen_luna",
            text: "This is the FINAL challenge, Robo! Use everything you've learned!",
            emotion: "worried",
          },
          {
            speaker: "sparkle",
            text: "Loops, turns, colours, celebrations — you have all the tools!",
            emotion: "excited",
          },
        ],
      },
      outro: {
        id: "level-10-outro",
        dialogues: [
          {
            speaker: "queen_luna",
            text: "AMAZING! You've mastered coding, Robo! The kingdom is saved!",
            emotion: "excited",
          },
          {
            speaker: "robo",
            text: "🎉 We did it! Coding really can change the world!",
            emotion: "excited",
          },
        ],
      },
    },
    "level-11": {
      intro: {
        id: "level-11-intro",
        dialogues: [
          {
            speaker: "sparkle",
            text: "The crystal caves have narrow passages. Navigate carefully using turns and moves!",
            emotion: "worried",
          },
        ],
      },
      outro: {
        id: "level-11-outro",
        dialogues: [
          {
            speaker: "robo",
            text: "I made it through the narrow crystal passage! The crystals are beautiful!",
            emotion: "excited",
          },
        ],
      },
    },
    "level-12": {
      intro: {
        id: "level-12-intro",
        dialogues: [
          {
            speaker: "professor_bit",
            text: "Careful! The blue cells are water — Robo cannot swim! Find the safe bridge path!",
            emotion: "worried",
          },
        ],
      },
      outro: {
        id: "level-12-outro",
        dialogues: [
          {
            speaker: "robo",
            text: "I crossed the water bridge safely! That was a close one!",
            emotion: "happy",
          },
        ],
      },
    },
    "level-13": {
      intro: {
        id: "level-13-intro",
        dialogues: [
          {
            speaker: "sparkle",
            text: "These crystals sing! Play different notes as you move through them!",
            emotion: "excited",
          },
        ],
      },
      outro: {
        id: "level-13-outro",
        dialogues: [
          {
            speaker: "robo",
            text: "The crystal song was beautiful! Music and coding go together perfectly!",
            emotion: "excited",
          },
        ],
      },
    },
    "level-14": {
      intro: {
        id: "level-14-intro",
        dialogues: [
          {
            speaker: "queen_luna",
            text: "The cloud path spirals inward. Plan your turns carefully to reach the centre!",
            emotion: "thinking",
          },
        ],
      },
      outro: {
        id: "level-14-outro",
        dialogues: [
          {
            speaker: "robo",
            text: "Walking on clouds is even more amazing than I imagined!",
            emotion: "excited",
          },
        ],
      },
    },
    "level-15": {
      intro: {
        id: "level-15-intro",
        dialogues: [
          {
            speaker: "bugsy",
            text: "Buzz! Paint the sky bridge with every colour! Make it a rainbow!",
            emotion: "excited",
          },
        ],
      },
      outro: {
        id: "level-15-outro",
        dialogues: [
          {
            speaker: "robo",
            text: "I painted a rainbow across the sky! This is the most colourful bridge ever!",
            emotion: "excited",
          },
        ],
      },
    },
    "level-16": {
      intro: {
        id: "level-16-intro",
        dialogues: [
          {
            speaker: "professor_bit",
            text: "This maze requires loops AND turns! Think about which movements repeat!",
            emotion: "thinking",
          },
        ],
      },
      outro: {
        id: "level-16-outro",
        dialogues: [
          {
            speaker: "robo",
            text: "The sky maze is complete! My loops were perfect!",
            emotion: "excited",
          },
        ],
      },
    },
    "level-17": {
      intro: {
        id: "level-17-intro",
        dialogues: [
          {
            speaker: "sparkle",
            text: "The shadow forest is dark, but do not be afraid. Find the star to light the way!",
            emotion: "worried",
          },
        ],
      },
      outro: {
        id: "level-17-outro",
        dialogues: [
          {
            speaker: "robo",
            text: "The forest is not scary when you know how to code your way through!",
            emotion: "happy",
          },
        ],
      },
    },
    "level-18": {
      intro: {
        id: "level-18-intro",
        dialogues: [
          {
            speaker: "professor_bit",
            text: "Play a full musical scale as you walk — C, D, E, F, G, A, B! The trees will sing along!",
            emotion: "excited",
          },
        ],
      },
      outro: {
        id: "level-18-outro",
        dialogues: [
          {
            speaker: "robo",
            text: "The whole forest lit up with music! I am a coding musician!",
            emotion: "excited",
          },
        ],
      },
    },
    "level-19": {
      intro: {
        id: "level-19-intro",
        dialogues: [
          {
            speaker: "sparkle",
            text: "The deepest maze — use every skill you have! Loops, turns, everything!",
            emotion: "worried",
          },
        ],
      },
      outro: {
        id: "level-19-outro",
        dialogues: [
          {
            speaker: "robo",
            text: "I conquered the dark labyrinth! Nothing can stop a coder!",
            emotion: "excited",
          },
        ],
      },
    },
    "level-20": {
      intro: {
        id: "level-20-intro",
        dialogues: [
          {
            speaker: "queen_luna",
            text: "This is it, Robo. The ultimate test. Use loops, turns, colours, music, and celebrate at the end!",
            emotion: "excited",
          },
          {
            speaker: "sparkle",
            text: "We are all cheering for you! Show the kingdom what you can do!",
            emotion: "happy",
          },
        ],
      },
      outro: {
        id: "level-20-outro",
        dialogues: [
          {
            speaker: "queen_luna",
            text: "INCREDIBLE! You are officially the STAR CHAMPION!",
            emotion: "excited",
          },
          {
            speaker: "robo",
            text: "I DID IT! I am a real coder now! Thank you everyone!",
            emotion: "excited",
          },
        ],
      },
    },
  },
};

// ─────────────────────────────────────────────
// Helper Functions
// ─────────────────────────────────────────────

/**
 * Gets the chapter that contains a specific level.
 */
export function getChapterForLevel(levelId: string) {
  return STORY_DATA.chapters.find((ch) => ch.levelIds.includes(levelId));
}

/**
 * Checks if a level is the first in its chapter (triggers chapter intro).
 */
export function isFirstLevelInChapter(levelId: string): boolean {
  const chapter = getChapterForLevel(levelId);
  return chapter?.levelIds[0] === levelId;
}

/**
 * Checks if a level is the last in its chapter (triggers chapter outro).
 */
export function isLastLevelInChapter(levelId: string): boolean {
  const chapter = getChapterForLevel(levelId);
  return chapter?.levelIds[chapter.levelIds.length - 1] === levelId;
}

/**
 * Gets a character by ID.
 */
export function getCharacter(id: CharacterId): CharacterInfo {
  return CHARACTERS[id];
}