"use client";

/**
 * @fileoverview Slim header for the play page (Play Arena)
 *
 * Minimal navigation with "Play Arena" branding.
 * Level info shown in WorkspaceHeader instead.
 */

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Sun,
  Moon,
  Volume1,
  Volume2,
  VolumeX,
  LogOut,
  LayoutDashboard,
  HelpCircle,
  Target,
  Trophy,
  Shirt,
  Settings,
  Home,
  Wand2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useUIStore } from "@/store/useUIStore";
import { AUTH_MESSAGES } from "@/constants/messages";
import { VoiceCodingButton } from "@/components/voice/VoiceCodingButton";
import { StreakBadge } from "@/components/shared/StreakBadge";
import { cn } from "@/lib/utils";

/**
 * Slim header for the play page — "Play Arena" branding.
 */
export function PlayHeader() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const darkMode = useSettingsStore((s) => s.darkMode);
  const toggleDarkMode = useSettingsStore((s) => s.toggleDarkMode);
  const ttsEnabled = useSettingsStore((s) => s.ttsEnabled);
  const toggleTTSEnabled = useSettingsStore((s) => s.toggleTTSEnabled);
  const soundMuted = useSettingsStore((s) => s.soundMuted);
  const toggleSoundMuted = useSettingsStore((s) => s.toggleSoundMuted);
  const openModalById = useUIStore((s) => s.openModalById);

  const isAuthenticated = status === "authenticated";
  const userName = session?.user?.name ?? "Learner";
  const userInitials = getUserInitials(userName);
  const firstName = userName.split(" ")[0] ?? "Learner";

  async function handleSignOut(): Promise<void> {
    await signOut({ redirect: false });
    toast.success(AUTH_MESSAGES.LOGOUT_SUCCESS);
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
      <div className="px-3 sm:px-4">
        <div className="flex h-12 items-center justify-between">
          {/* ─── Left: Logo + Play Arena ─── */}
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-base font-bold text-slate-900 dark:text-slate-100 hover:opacity-80 transition-opacity"
              title="Back to home"
            >
              <span className="text-xl">🚀</span>
              <span className="hidden sm:inline">ParaCode</span>
            </Link>

            <div className="h-4 w-px bg-slate-300 dark:bg-slate-700" />

            <span className="text-sm font-bold bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent hidden sm:inline">
              Play Arena
            </span>
          </div>

          {/* ─── Centre: Quick Actions ─── */}
          <div className="flex items-center gap-0.5">
            <StreakBadge />

            <Button
              variant="ghost"
              size="icon"
              onClick={() => openModalById("levels")}
              aria-label="Choose level"
              title="Choose level"
              className="text-slate-500 dark:text-slate-400 h-8 w-8"
            >
              <Target className="h-4 w-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => openModalById("badges")}
              aria-label="Badges"
              title="Badges"
              className="text-slate-500 dark:text-slate-400 h-8 w-8"
            >
              <Trophy className="h-4 w-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => openModalById("help")}
              aria-label="Help"
              title="Help"
              className="text-slate-500 dark:text-slate-400 h-8 w-8"
            >
              <HelpCircle className="h-4 w-4" />
            </Button>

            <div className="h-3 w-px bg-slate-300 dark:bg-slate-700 mx-0.5" />

            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                toggleSoundMuted();
                toast.success(soundMuted ? "Sounds ON 🔊" : "Sounds MUTED 🔇");
              }}
              aria-label={soundMuted ? "Unmute" : "Mute"}
              title={soundMuted ? "Unmute sounds" : "Mute sounds"}
              className={cn(
                "h-8 w-8",
                soundMuted
                  ? "text-red-500 dark:text-red-400"
                  : "text-slate-500 dark:text-slate-400",
              )}
            >
              {soundMuted ? <VolumeX className="h-4 w-4" /> : <Volume1 className="h-4 w-4" />}
            </Button>

            <VoiceCodingButton />

            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                toggleTTSEnabled();
                toast.success(!ttsEnabled ? "TTS ON 🔊" : "TTS OFF 🔇");
              }}
              aria-label={ttsEnabled ? "TTS off" : "TTS on"}
              title={ttsEnabled ? "Turn off TTS" : "Turn on TTS"}
              className={cn(
                "h-8 w-8",
                ttsEnabled
                  ? "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950"
                  : "text-slate-500 dark:text-slate-400",
              )}
            >
              {ttsEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleDarkMode}
              aria-label={darkMode ? "Light" : "Dark"}
              title={darkMode ? "Light mode" : "Dark mode"}
              className="text-slate-500 dark:text-slate-400 h-8 w-8"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          </div>

          {/* ─── Right: User Menu ─── */}
          <div className="flex items-center">
            {status === "loading" ? (
              <div className="h-8 w-8 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
            ) : isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-8 rounded-full p-0 hover:opacity-80"
                    aria-label={`Menu for ${userName}`}
                  >
                    <Avatar className="h-8 w-8 border-2 border-indigo-500">
                      <AvatarFallback className="bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-200 font-semibold text-xs">
                        {userInitials}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium">👋 Hey, {firstName}!</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Keep up the great work!
                      </p>
                    </div>
                  </DropdownMenuLabel>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem asChild>
                    <Link href="/" className="cursor-pointer">
                      <Home className="mr-2 h-4 w-4" />
                      Home
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="cursor-pointer">
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuItem asChild>
                    <Link href="/create" className="cursor-pointer">
                      <Wand2 className="mr-2 h-4 w-4" />
                      Create Level
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem
                    onClick={() => openModalById("costume")}
                    className="cursor-pointer"
                  >
                    <Shirt className="mr-2 h-4 w-4" />
                    Robot Costumes
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    onClick={() => openModalById("settings")}
                    className="cursor-pointer"
                  >
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem
                    onClick={handleSignOut}
                    className="cursor-pointer text-red-600 dark:text-red-400"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => router.push("/login")}
                  className="text-slate-700 dark:text-slate-200 text-xs h-8"
                >
                  Log in
                </Button>
                <Button
                  size="sm"
                  onClick={() => router.push("/register")}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs h-8"
                >
                  Sign up
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

function getUserInitials(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return "U";
  const parts = trimmed.split(/\s+/);
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return (parts[0]![0]! + parts[parts.length - 1]![0]!).toUpperCase();
}