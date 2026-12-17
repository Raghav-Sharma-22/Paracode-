"use client";

/**
 * @fileoverview Header component for ParaCode
 *
 * Sticky top bar with logo, navigation (Play, Create, Dashboard),
 * streak badge, modal shortcuts with clear icons and visible text labels
 * (Levels, Badges, Help, Costumes, Settings), voice mic, sound mute, TTS toggle,
 * dark mode toggle, and user avatar.
 */

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { toast } from "sonner";
import {
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Volume1,
  LogOut,
  LayoutDashboard,
  Trophy,
  BookOpen,
  HelpCircle,
  Target,
  Shirt,
  Wand2,
  Settings,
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

export function Header() {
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

  useEffect(() => {
    function handleKey(e: KeyboardEvent): void {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }
      if (e.ctrlKey || e.altKey || e.metaKey) return;

      const key = e.key.toLowerCase();
      if (key === "l") {
        e.preventDefault();
        openModalById("levels");
      } else if (key === "b") {
        e.preventDefault();
        openModalById("badges");
      } else if (key === "h") {
        e.preventDefault();
        openModalById("help");
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [openModalById]);

  async function handleSignOut(): Promise<void> {
    await signOut({ redirect: false });
    toast.success(AUTH_MESSAGES.LOGOUT_SUCCESS);
    router.push("/");
    router.refresh();
  }

  function handleToggleTTS(): void {
    toggleTTSEnabled();
    toast.success(
      !ttsEnabled
        ? "Text to speech turned ON 🔊"
        : "Text to speech turned OFF 🔇",
    );
  }

  function handleToggleSoundMuted(): void {
    toggleSoundMuted();
    toast.success(soundMuted ? "Sounds ON 🔊" : "Sounds MUTED 🔇");
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md select-none">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-2">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100 hover:opacity-80 transition-opacity shrink-0 mr-2"
          >
            <span className="text-2xl leading-none">🚀</span>
            <span className="tracking-tight">ParaCode</span>
          </Link>

          {/* Core Page Navigation */}
          <nav className="hidden lg:flex items-center gap-1 shrink-0">
            <NavLink href="/play" icon={<BookOpen className="h-4 w-4 text-indigo-500" />}>
              Play
            </NavLink>
            <NavLink href="/create" icon={<Wand2 className="h-4 w-4 text-purple-500" />}>
              Create
            </NavLink>
            {isAuthenticated && (
              <NavLink
                href="/dashboard"
                icon={<LayoutDashboard className="h-4 w-4 text-emerald-500" />}
              >
                Dashboard
              </NavLink>
            )}
          </nav>

          {/* Action Header Items */}
          <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar py-1">
            <div className="shrink-0 mr-0.5">
              <StreakBadge />
            </div>

            {/* Levels Modal Trigger */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => openModalById("levels")}
              aria-label="Choose level"
              title="Choose level (L)"
              className="h-9 px-2.5 py-1.5 flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 rounded-lg whitespace-nowrap"
            >
              <Target className="h-4 w-4 text-emerald-500 shrink-0" />
              <span className="hidden md:inline">Levels</span>
            </Button>

            {/* Badges Modal Trigger */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => openModalById("badges")}
              aria-label="View badges"
              title="View badges (B)"
              className="h-9 px-2.5 py-1.5 flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 rounded-lg whitespace-nowrap"
            >
              <Trophy className="h-4 w-4 text-amber-500 shrink-0" />
              <span className="hidden md:inline">Badges</span>
            </Button>

            {/* Help Modal Trigger */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => openModalById("help")}
              aria-label="Help"
              title="Help (H)"
              className="h-9 px-2.5 py-1.5 flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 rounded-lg whitespace-nowrap"
            >
              <HelpCircle className="h-4 w-4 text-indigo-500 shrink-0" />
              <span className="hidden md:inline">Help</span>
            </Button>

            {/* Costumes Modal Trigger */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => openModalById("costume")}
              aria-label="Robot costumes"
              title="Robot costumes"
              className="h-9 px-2.5 py-1.5 flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 rounded-lg whitespace-nowrap"
            >
              <Shirt className="h-4 w-4 text-purple-500 shrink-0" />
              <span className="hidden md:inline">Costumes</span>
            </Button>

            {/* Settings Modal Trigger */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => openModalById("settings")}
              aria-label="Settings"
              title="Settings"
              className="h-9 px-2.5 py-1.5 flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 rounded-lg whitespace-nowrap"
            >
              <Settings className="h-4 w-4 text-slate-500 shrink-0" />
              <span className="hidden md:inline">Settings</span>
            </Button>

            <div className="h-5 w-px bg-slate-200 dark:bg-slate-800 mx-0.5 shrink-0" />

            <Button
              variant="ghost"
              size="icon"
              onClick={handleToggleSoundMuted}
              aria-label={soundMuted ? "Unmute sounds" : "Mute sounds"}
              title={soundMuted ? "Sounds muted — click to unmute" : "Click to mute"}
              className={cn(
                "h-9 w-9 shrink-0 transition-colors rounded-lg",
                soundMuted
                  ? "text-red-500 dark:text-red-400 bg-red-50 dark:bg-red-950/40"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800",
              )}
            >
              {soundMuted ? <VolumeX className="h-4 w-4" /> : <Volume1 className="h-4 w-4" />}
            </Button>

            <VoiceCodingButton />

            <Button
              variant="ghost"
              size="icon"
              onClick={handleToggleTTS}
              aria-label={ttsEnabled ? "Turn off TTS" : "Turn on TTS"}
              title={ttsEnabled ? "TTS ON — click to turn off" : "TTS OFF — click to turn on"}
              className={cn(
                "h-9 w-9 shrink-0 transition-colors rounded-lg",
                ttsEnabled
                  ? "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800",
              )}
            >
              {ttsEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleDarkMode}
              aria-label={darkMode ? "Light mode" : "Dark mode"}
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              className="h-9 w-9 shrink-0 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
            >
              {darkMode ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4 text-indigo-500" />}
            </Button>

            {status === "loading" ? (
              <div className="h-9 w-20 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800 ml-1 shrink-0" />
            ) : isAuthenticated ? (
              <div className="ml-1 shrink-0">
                <UserDropdown
                  name={userName}
                  initials={userInitials}
                  onSignOut={handleSignOut}
                />
              </div>
            ) : (
              <div className="flex items-center gap-1.5 ml-1 shrink-0">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => router.push("/login")}
                  className="h-9 px-3 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200"
                >
                  Log in
                </Button>
                <Button
                  size="sm"
                  onClick={() => router.push("/register")}
                  className="h-9 px-3 text-xs sm:text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm"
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

function NavLink({
  href,
  children,
  icon,
}: {
  href: string;
  children: React.ReactNode;
  icon: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold",
        "text-slate-700 dark:text-slate-200",
        "hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100",
        "transition-colors whitespace-nowrap",
      )}
    >
      {icon}
      <span>{children}</span>
    </Link>
  );
}

function UserDropdown({
  name,
  initials,
  onSignOut,
}: {
  name: string;
  initials: string;
  onSignOut: () => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="relative h-9 w-9 rounded-full p-0 hover:opacity-80 shrink-0"
          aria-label={`Account menu for ${name}`}
        >
          <Avatar className="h-9 w-9 border-2 border-indigo-500">
            <AvatarFallback className="bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-200 font-bold text-xs">
              {initials}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug">{name}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Signed in</p>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuItem asChild>
          <Link href="/dashboard" className="cursor-pointer font-medium">
            <LayoutDashboard className="mr-2 h-4 w-4 text-emerald-500" />
            Dashboard
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <Link href="/play" className="cursor-pointer font-medium">
            <BookOpen className="mr-2 h-4 w-4 text-indigo-500" />
            Play
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <Link href="/create" className="cursor-pointer font-medium">
            <Wand2 className="mr-2 h-4 w-4 text-purple-500" />
            Create Level
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={onSignOut}
          className="cursor-pointer font-semibold text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function getUserInitials(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return "U";
  const parts = trimmed.split(/\s+/);
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return (parts[0]![0]! + parts[parts.length - 1]![0]!).toUpperCase();
}