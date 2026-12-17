"use client";

/**
 * @fileoverview Modal root — renders all modals in one place
 */

import { LevelsModal } from "./LevelsModal";
import { BadgesModal } from "./BadgesModal";
import { HelpModal } from "./HelpModal";
import { VoiceHelpModal } from "./VoiceHelpModal";
import { CompleteModal } from "./CompleteModal";
import { CreatorModal } from "./CreatorModal";
import { CostumeModal } from "./CostumeModal";
import { SettingsModal } from "./SettingsModal";

/**
 * Renders all modals. Only the one matching openModal is visible.
 */
export function ModalRoot() {
  return (
    <>
      <LevelsModal />
      <BadgesModal />
      <HelpModal />
      <VoiceHelpModal />
      <CompleteModal />
      <CreatorModal />
      <CostumeModal />
      <SettingsModal />
    </>
  );
}