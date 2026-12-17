"use client";

/**
 * @fileoverview Level Creator page for ParaCode
 *
 * Full-page level editor where users can design, save,
 * share, and play their own custom levels.
 */

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LevelEditor } from "@/components/creator/LevelEditor";
import { motion } from "framer-motion";
import { Wand2, Lightbulb } from "lucide-react";

/**
 * The /create page — level editor for custom levels.
 */
export default function CreatePage() {
  return (
    <>
      <Header />

      <main
        id="main-content"
        className="flex-1 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          {/* Hero section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 dark:bg-purple-900/50 px-4 py-1.5 text-sm font-medium text-purple-700 dark:text-purple-300 mb-4">
              <Wand2 className="h-4 w-4" />
              Level Creator
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-slate-100 mb-3">
              Design Your Own{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                Adventure
              </span>
            </h1>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Click on the grid to place walls, set the robot start position,
              and choose where the goal star goes. Then save and play your creation!
            </p>
          </motion.div>

          {/* Tips section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900"
          >
            <div className="flex items-start gap-3">
              <Lightbulb className="h-5 w-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-amber-900 dark:text-amber-200">
                <strong>Tips:</strong> Select a tool from the toolbar (Wall, Star, Robot),
                then click on the grid to place it. Use keyboard shortcuts —{" "}
                <kbd className="px-1.5 py-0.5 text-xs bg-white dark:bg-slate-800 rounded border">W</kbd> for walls,{" "}
                <kbd className="px-1.5 py-0.5 text-xs bg-white dark:bg-slate-800 rounded border">G</kbd> for goal star,{" "}
                <kbd className="px-1.5 py-0.5 text-xs bg-white dark:bg-slate-800 rounded border">R</kbd> for robot,{" "}
                <kbd className="px-1.5 py-0.5 text-xs bg-white dark:bg-slate-800 rounded border">E</kbd> for eraser.
                Give your level a title and click Save!
              </div>
            </div>
          </motion.div>

          {/* Main editor */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <LevelEditor />
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
}