"use client";

/**
 * @fileoverview Full dashboard page for ParaCode
 *
 * Displays user greeting, stats grid, progress overview,
 * recent badges, and recent level completions with skeleton loading.
 */

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WelcomeHero } from "@/components/dashboard/WelcomeHero";
import { StatsGrid } from "@/components/dashboard/StatsGrid";
import { ProgressOverview } from "@/components/dashboard/ProgressOverview";
import { RecentBadges } from "@/components/dashboard/RecentBadges";
import { LevelProgressList } from "@/components/dashboard/LevelProgressList";
import { DashboardSkeleton } from "@/components/shared/Skeleton";
import { useDashboardData } from "@/hooks/useDashboardData";
import { useLevelStore } from "@/store/useLevelStore";
import { useServerSync } from "@/hooks/useServerSync";

/**
 * Full dashboard page — shown after login.
 */
export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const hydrateLevels = useLevelStore((s) => s.hydrateFromStorage);
  const isLevelsHydrated = useLevelStore((s) => s.isHydrated);

  useServerSync();

  useEffect(() => {
    if (!isLevelsHydrated) {
      hydrateLevels();
    }
  }, [isLevelsHydrated, hydrateLevels]);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/dashboard");
    }
  }, [status, router]);

  const {
    profile,
    isLoading,
    levelsCompleted,
    totalLevels,
    completionPercent,
    totalStars,
    maxStars,
    badgesEarned,
    totalBadges,
    nextLevel,
    recentlyCompletedLevels,
  } = useDashboardData();

  // Loading state — use skeleton for better UX
  if (status === "loading" || (isLoading && status === "authenticated")) {
    return (
      <>
        <Header />
        <main
          id="main-content"
          className="flex-1 bg-slate-50 dark:bg-slate-950"
        >
          <DashboardSkeleton />
        </main>
        <Footer />
      </>
    );
  }

  if (!session) return null;

  const userName = session.user?.name ?? "Learner";
  const totalBlocks = profile?.stats?.totalBlocks ?? 0;

  return (
    <>
      <Header />

      <main
        id="main-content"
        className="flex-1 bg-slate-50 dark:bg-slate-950"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          {/* Hero */}
          <div className="mb-8">
            <WelcomeHero
              userName={userName}
              nextLevel={nextLevel}
              levelsCompleted={levelsCompleted}
            />
          </div>

          {/* Stats grid */}
          <div className="mb-8">
            <StatsGrid
              levelsCompleted={levelsCompleted}
              totalLevels={totalLevels}
              totalStars={totalStars}
              maxStars={maxStars}
              badgesEarned={badgesEarned}
              totalBadges={totalBadges}
              totalBlocks={totalBlocks}
            />
          </div>

          {/* Two column layout — Progress + Recent Adventures */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <ProgressOverview
              levelsCompleted={levelsCompleted}
              totalLevels={totalLevels}
              completionPercent={completionPercent}
              totalStars={totalStars}
              maxStars={maxStars}
            />
            <LevelProgressList
              recentlyCompletedLevels={recentlyCompletedLevels}
            />
          </div>

          {/* Recent Badges */}
          <div className="mb-8">
            <RecentBadges />
          </div>

          {/* Feature Usage */}
          {profile?.stats && (
            <FeatureUsage
              usedRepeat={profile.stats.usedRepeat}
              usedNote={profile.stats.usedNote}
              usedColor={profile.stats.usedColor}
              usedVoice={profile.stats.usedVoice}
            />
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

// ─────────────────────────────────────────────
// Feature Usage
// ─────────────────────────────────────────────

interface FeatureUsageProps {
  usedRepeat: boolean;
  usedNote: boolean;
  usedColor: boolean;
  usedVoice: boolean;
}

function FeatureUsage({
  usedRepeat,
  usedNote,
  usedColor,
  usedVoice,
}: FeatureUsageProps) {
  const features = [
    { name: "Loops", emoji: "🔁", used: usedRepeat },
    { name: "Music", emoji: "🎵", used: usedNote },
    { name: "Colours", emoji: "🎨", used: usedColor },
    { name: "Voice", emoji: "🎤", used: usedVoice },
  ];

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
      <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
        <span className="text-xl">✨</span>
        Features Explored
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {features.map((feature) => (
          <div
            key={feature.name}
            className={`p-4 rounded-xl text-center transition-all ${
              feature.used
                ? "bg-emerald-50 dark:bg-emerald-950/50 border-2 border-emerald-200 dark:border-emerald-900"
                : "bg-slate-50 dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 opacity-60"
            }`}
          >
            <div className="text-3xl mb-1">{feature.emoji}</div>
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {feature.name}
            </p>
            {feature.used ? (
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-1 font-medium">
                ✓ Tried
              </p>
            ) : (
              <p className="text-[10px] text-slate-400 mt-1">Not yet</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}