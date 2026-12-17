/**
 * @fileoverview UI state store for ParaCode
 *
 * Manages modal visibility, toast/feedback messages, drag preview state,
 * screen reader live announcements (Sprint C4), and transient UI state.
 */

import { create } from "zustand";

export type ModalKind =
  | "levels"
  | "badges"
  | "help"
  | "voiceHelp"
  | "complete"
  | "creator"
  | "settings"
  | "costume"
  | null;

export interface FeedbackMessage {
  id: string;
  text: string;
  type: "info" | "success" | "error" | "warning";
  duration: number;
}

interface UIState {
  // Modals
  openModal: ModalKind;

  // Voice coding UI
  isListening: boolean;
  lastVoiceCommand: string | null;

  // Screen Reader Live Announcements (Sprint C4)
  screenReaderAnnouncement: string | null;

  // Drag state
  isDragging: boolean;
  draggedBlockId: string | null;

  // Feedback
  feedback: FeedbackMessage | null;

  // Level complete modal data
  completeStars: number;
  completeIsNewBest: boolean;

  // Actions
  openModalById: (modal: Exclude<ModalKind, null>) => void;
  closeModal: () => void;
  isModalOpen: (modal: ModalKind) => boolean;
  setListening: (listening: boolean) => void;
  setLastVoiceCommand: (command: string | null) => void;
  announceForScreenReader: (text: string) => void;
  setDragging: (isDragging: boolean, blockId?: string | null) => void;
  showFeedback: (
    text: string,
    type?: FeedbackMessage["type"],
    duration?: number,
  ) => void;
  clearFeedback: () => void;
  setCompleteData: (stars: number, isNewBest: boolean) => void;
}

let feedbackIdCounter = 0;

function nextFeedbackId(): string {
  feedbackIdCounter++;
  return `feedback-${feedbackIdCounter}`;
}

export const useUIStore = create<UIState>((set, get) => ({
  openModal: null,
  isListening: false,
  lastVoiceCommand: null,
  screenReaderAnnouncement: null,
  isDragging: false,
  draggedBlockId: null,
  feedback: null,
  completeStars: 0,
  completeIsNewBest: false,

  openModalById: (modal) => set({ openModal: modal }),
  closeModal: () => set({ openModal: null }),
  isModalOpen: (modal) => get().openModal === modal,

  setListening: (isListening) => set({ isListening }),
  setLastVoiceCommand: (lastVoiceCommand) => set({ lastVoiceCommand }),

  // 🔊 Screen Reader Announcement Action
  announceForScreenReader: (text) => set({ screenReaderAnnouncement: text }),

  setDragging: (isDragging, blockId = null) =>
    set({ isDragging, draggedBlockId: blockId }),

  showFeedback: (text, type = "info", duration = 3000) => {
    const message: FeedbackMessage = {
      id: nextFeedbackId(),
      text,
      type,
      duration,
    };

    set({ feedback: message, screenReaderAnnouncement: text });

    if (duration > 0) {
      setTimeout(() => {
        if (get().feedback?.id === message.id) {
          set({ feedback: null });
        }
      }, duration);
    }
  },

  clearFeedback: () => set({ feedback: null }),

  setCompleteData: (completeStars, completeIsNewBest) =>
    set({ completeStars, completeIsNewBest }),
}));