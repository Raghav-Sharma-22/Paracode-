"use client";

/**
 * @fileoverview Custom level creator modal
 *
 * Simplified placeholder — allows setting title and description.
 * Full grid editor UI can be expanded in future iterations.
 */

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Wrench } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";
import { toast } from "sonner";

/**
 * Custom level creator modal.
 */
export function CreatorModal() {
  const isOpen = useUIStore((s) => s.openModal === "creator");
  const closeModal = useUIStore((s) => s.closeModal);

  return (
    <Dialog open={isOpen} onOpenChange={closeModal}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wrench className="h-6 w-6 text-cyan-500" />
            Level Creator
          </DialogTitle>
          <DialogDescription>
            Design your own custom level with a grid, walls, and a goal
          </DialogDescription>
        </DialogHeader>

        <div className="py-6 text-center">
          <div className="text-5xl mb-4">🛠️</div>
          <p className="text-slate-600 dark:text-slate-400 mb-2">
            Level creator coming soon!
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-500">
            You'll be able to design custom grids, place walls, choose difficulty, and share with friends.
          </p>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => {
              toast.info("Custom level creator will be available in the next update!");
              closeModal();
            }}
          >
            Got it
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}