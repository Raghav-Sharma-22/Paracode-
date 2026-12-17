"use client";

/**
 * @fileoverview Landing page for ParaCode
 *
 * Mission-focused landing page with unified gradient background
 * and floating decorative emojis throughout.
 */

import Link from "next/link";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Mic,
  Volume2,
  Puzzle,
  Trophy,
  Code2,
  ArrowRight,
  Brain,
  Eye,
  Heart,
  Zap,
  Users,
  ShieldCheck,
  Palette,
  Wand2,
  GraduationCap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LEVELS } from "@/data/levels";
import { BADGES } from "@/data/badges";

/**
 * Public landing page — mission-driven accessibility focus.
 */
export default function LandingPage() {
  const { status } = useSession();
  const isLoggedIn = status === "authenticated";

  return (
    <>
      <Header />

      <main
        id="main-content"
        className="relative flex-1 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950 overflow-hidden"
      >
        {/* Floating decorative emojis throughout entire page */}
        <FloatingDecorations />

        <HeroSection isLoggedIn={isLoggedIn} />
        <WhoItHelpsSection />
        <FeaturesSection />
        <HowItWorksSection />
        <AccessibilityPromiseSection />
        <CTASection isLoggedIn={isLoggedIn} />
      </main>

      <Footer />
    </>
  );
}

// ─────────────────────────────────────────────
// Floating Decorations — spans whole page
// ─────────────────────────────────────────────

/**
 * Full-page floating emoji decorations for visual delight.
 * Uses absolute positioning to spread across the entire main content.
 */
function FloatingDecorations() {
  const decorations = [
    // Row 1 - Hero area
    { emoji: "🧩", top: "5%", left: "5%", duration: 6, delay: 0 },
    { emoji: "🎨", top: "8%", right: "8%", duration: 5, delay: 1 },
    { emoji: "⭐", top: "3%", left: "45%", duration: 7, delay: 0.5 },
    { emoji: "🎵", top: "12%", left: "20%", duration: 6, delay: 2 },
    { emoji: "🚀", top: "6%", right: "25%", duration: 5, delay: 1.5 },

    // Row 2 - Who It Helps area
    { emoji: "🌟", top: "22%", left: "3%", duration: 7, delay: 0.8 },
    { emoji: "💡", top: "25%", right: "5%", duration: 6, delay: 2.2 },
    { emoji: "🎯", top: "28%", left: "50%", duration: 5, delay: 1.2 },
    { emoji: "🧩", top: "30%", left: "10%", duration: 6.5, delay: 0.3 },

    // Row 3 - Features area
    { emoji: "🎨", top: "42%", right: "10%", duration: 5.5, delay: 1.8 },
    { emoji: "✨", top: "45%", left: "5%", duration: 7, delay: 0.4 },
    { emoji: "🎵", top: "48%", left: "48%", duration: 6, delay: 2.5 },
    { emoji: "⭐", top: "50%", right: "20%", duration: 5, delay: 0.9 },

    // Row 4 - How It Works area
    { emoji: "🚀", top: "62%", left: "8%", duration: 6.5, delay: 1.5 },
    { emoji: "🎯", top: "65%", right: "6%", duration: 5.5, delay: 0.7 },
    { emoji: "💫", top: "68%", left: "45%", duration: 7, delay: 2.1 },
    { emoji: "🧩", top: "70%", right: "18%", duration: 6, delay: 1 },

    // Row 5 - Accessibility Promise area
    { emoji: "🌟", top: "80%", left: "4%", duration: 5, delay: 1.3 },
    { emoji: "🎨", top: "82%", right: "8%", duration: 6, delay: 0.6 },
    { emoji: "✨", top: "85%", left: "50%", duration: 6.5, delay: 2.3 },
    { emoji: "🎵", top: "88%", left: "22%", duration: 5.5, delay: 0.2 },
  ];

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
      aria-hidden="true"
    >
      {decorations.map((deco, index) => (
        <motion.div
          key={index}
          animate={{
            y: [0, -20, 0],
            rotate: [0, index % 2 === 0 ? 5 : -5, 0],
          }}
          transition={{
            duration: deco.duration,
            repeat: Infinity,
            delay: deco.delay,
            ease: "easeInOut",
          }}
          className="absolute text-4xl md:text-5xl opacity-10 dark:opacity-[0.06] select-none hidden md:block"
          style={{
            top: deco.top,
            left: deco.left,
            right: deco.right,
          }}
        >
          {deco.emoji}
        </motion.div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────
// Hero Section
// ─────────────────────────────────────────────

function HeroSection({ isLoggedIn }: { isLoggedIn: boolean }) {
  return (
    <section className="relative z-10">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        <div className="text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full bg-indigo-100 dark:bg-indigo-900/50 px-4 py-1.5 text-sm font-medium text-indigo-700 dark:text-indigo-300"
          >
            <Heart className="h-4 w-4 fill-red-500 text-red-500" />
            <span>Because every child deserves to learn</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight"
          >
            Coding made{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
              accessible
            </span>{" "}
            for every child
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-3xl mx-auto text-lg sm:text-xl text-slate-600 dark:text-slate-400 leading-relaxed"
          >
            ParaCode empowers children with{" "}
            <strong className="text-indigo-600 dark:text-indigo-400">
              dyslexia
            </strong>
            ,{" "}
            <strong className="text-purple-600 dark:text-purple-400">
              ADHD
            </strong>
            ,{" "}
            <strong className="text-pink-600 dark:text-pink-400">autism</strong>
            , and{" "}
            <strong className="text-amber-600 dark:text-amber-400">
              visual impairments
            </strong>{" "}
            to learn programming through visual blocks, voice commands, and
            audio narration.
          </motion.p>

          {/* MOTTO */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl mx-auto p-5 rounded-2xl bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/40 dark:to-pink-900/40 border-2 border-purple-200 dark:border-purple-800 backdrop-blur-sm"
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-1">
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                  <GraduationCap className="h-5 w-5" />
                </div>
              </div>
              <div className="text-left">
                <p className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-1">
                  Our Motto
                </p>
                <p className="text-base md:text-lg font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                  &ldquo;No child suffering from any disability should be left
                  behind in education.&rdquo;
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
          >
            <Button
              size="lg"
              asChild
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-base shadow-lg"
            >
              <Link href={isLoggedIn ? "/play" : "/register"}>
                {isLoggedIn ? "Continue coding" : "Start free — it's for everyone"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="text-base bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm"
            >
              <Link href="/play">Try the demo</Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap justify-center gap-6 sm:gap-10 pt-8 text-sm"
          >
            <StatBadge emoji="🎯" value={LEVELS.length} label="Adventure Levels" />
            <StatBadge emoji="🏆" value={BADGES.length} label="Badges to Earn" />
            <StatBadge emoji="🎤" value="Voice" label="Coding" />
            <StatBadge emoji="🔊" value="Read" label="Aloud" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Who It Helps Section
// ─────────────────────────────────────────────

function WhoItHelpsSection() {
  const groups = [
    {
      icon: <Brain className="h-8 w-8" />,
      emoji: "📖",
      title: "Children with Dyslexia",
      description:
        "No reading required! Visual blocks, colour-coded categories, and audio narration mean text isn't a barrier to learning.",
      features: [
        "Icon-first block design",
        "Text-to-speech for every action",
        "Colour-coded logic",
      ],
      colorFrom: "from-orange-400",
      colorTo: "to-red-400",
      bgClass: "bg-orange-50/90 dark:bg-orange-950/40",
      textClass: "text-orange-600 dark:text-orange-400",
    },
    {
      icon: <Zap className="h-8 w-8" />,
      emoji: "⚡",
      title: "Children with ADHD",
      description:
        "Short missions, instant feedback, and gamified rewards keep attention engaged and motivation naturally high.",
      features: [
        "Bite-sized levels (1-3 mins)",
        "Instant visual & audio feedback",
        "Badge rewards system",
      ],
      colorFrom: "from-yellow-400",
      colorTo: "to-orange-400",
      bgClass: "bg-yellow-50/90 dark:bg-yellow-950/40",
      textClass: "text-yellow-600 dark:text-yellow-400",
    },
    {
      icon: <Puzzle className="h-8 w-8" />,
      emoji: "🧩",
      title: "Children with Autism",
      description:
        "Predictable interfaces, clear routines, and no surprises. Sensory-friendly design with everything you can toggle.",
      features: [
        "Consistent, calm UI patterns",
        "Optional sound & animations",
        "Clear success/error feedback",
      ],
      colorFrom: "from-blue-400",
      colorTo: "to-indigo-400",
      bgClass: "bg-blue-50/90 dark:bg-blue-950/40",
      textClass: "text-blue-600 dark:text-blue-400",
    },
    {
      icon: <Eye className="h-8 w-8" />,
      emoji: "👁️",
      title: "Visually Impaired Children",
      description:
        "Full voice control means coding without a screen. Every action narrated. Full keyboard navigation. No mouse required.",
      features: [
        "Complete voice coding",
        "Screen reader friendly",
        "Full keyboard navigation",
      ],
      colorFrom: "from-purple-400",
      colorTo: "to-pink-400",
      bgClass: "bg-purple-50/90 dark:bg-purple-950/40",
      textClass: "text-purple-600 dark:text-purple-400",
    },
  ];

  return (
    <section className="relative z-10 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 dark:bg-purple-900/50 px-4 py-1.5 text-sm font-medium text-purple-700 dark:text-purple-300 mb-4">
            <Users className="h-4 w-4" />
            Who ParaCode Helps
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100">
            Designed with love for every learner
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Traditional coding tools weren&apos;t built with these children in
            mind. ParaCode is.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {groups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`p-6 rounded-3xl ${group.bgClass} backdrop-blur-sm border-2 border-transparent hover:border-slate-200 dark:hover:border-slate-800 hover:shadow-xl transition-all`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex-shrink-0 inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br ${group.colorFrom} ${group.colorTo} text-white text-3xl shadow-lg`}
                >
                  {group.emoji}
                </div>
                <div className="flex-1">
                  <h3 className={`text-xl font-bold ${group.textClass} mb-2`}>
                    {group.title}
                  </h3>
                  <p className="text-slate-700 dark:text-slate-300 text-sm mb-4 leading-relaxed">
                    {group.description}
                  </p>
                  <ul className="space-y-1.5">
                    {group.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400"
                      >
                        <span className={`${group.textClass} font-bold`}>✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Features Section
// ─────────────────────────────────────────────

function FeaturesSection() {
  return (
    <section className="relative z-10 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-900/50 px-4 py-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-300 mb-4">
            <Sparkles className="h-4 w-4" />
            Powerful Features
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100">
            Everyone can code
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Every feature designed with accessibility at the core.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            icon={<Puzzle className="h-6 w-6" />}
            title="Visual blocks"
            description="Drag colourful blocks together to build programs. No typing required to get started."
            colorClass="bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300"
          />
          <FeatureCard
            icon={<Mic className="h-6 w-6" />}
            title="Voice coding"
            description="Speak your commands. Say 'move forward' or 'repeat 4 times' and blocks appear like magic."
            colorClass="bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-300"
          />
          <FeatureCard
            icon={<Volume2 className="h-6 w-6" />}
            title="Read aloud"
            description="Every action narrated with clear text-to-speech. Perfect for visual impairments or dyslexia."
            colorClass="bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-300"
          />
          <FeatureCard
            icon={<Code2 className="h-6 w-6" />}
            title="Real code output"
            description="See your blocks turn into real Python or JavaScript code — line by line as it runs."
            colorClass="bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-300"
          />
          <FeatureCard
            icon={<Trophy className="h-6 w-6" />}
            title="Story missions"
            description="Complete short adventures with a friendly robot. Earn stars and unlock badges."
            colorClass="bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-300"
          />
          <FeatureCard
            icon={<Wand2 className="h-6 w-6" />}
            title="Sensory options"
            description="Toggle sounds, animations, and dark mode. You control the sensory experience."
            colorClass="bg-cyan-100 dark:bg-cyan-900/50 text-cyan-600 dark:text-cyan-300"
          />
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// How It Works Section
// ─────────────────────────────────────────────

function HowItWorksSection() {
  const steps = [
    {
      number: "1",
      emoji: "🎯",
      title: "Choose Your Way",
      description:
        "Drag blocks with your mouse, speak into your microphone, or use the keyboard. Whatever works for you.",
      color: "from-indigo-500 to-purple-500",
    },
    {
      number: "2",
      emoji: "🧩",
      title: "Build Your Program",
      description:
        "Stack blocks together like puzzle pieces. Repeat blocks, colour changes, sounds — combine them freely.",
      color: "from-purple-500 to-pink-500",
    },
    {
      number: "3",
      emoji: "🤖",
      title: "Watch It Run",
      description:
        "Press Run and watch your robot come to life! See real code being generated as your blocks execute.",
      color: "from-pink-500 to-rose-500",
    },
    {
      number: "4",
      emoji: "🎉",
      title: "Earn & Learn",
      description:
        "Complete levels, earn badges, and level up. Every success is celebrated with sound and colour.",
      color: "from-rose-500 to-orange-500",
    },
  ];

  return (
    <section className="relative z-10 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-pink-100 dark:bg-pink-900/50 px-4 py-1.5 text-sm font-medium text-pink-700 dark:text-pink-300 mb-4">
            <Palette className="h-4 w-4" />
            How It Works
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100">
            Coding in 4 simple steps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-2xl p-6 border-2 border-slate-200 dark:border-slate-800 hover:shadow-xl transition-shadow h-full">
                <div
                  className={`inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-gradient-to-br ${step.color} text-white text-2xl mb-4 shadow-lg`}
                >
                  {step.emoji}
                </div>
                <div className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">
                  Step {step.number}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Accessibility Promise Section
// ─────────────────────────────────────────────

function AccessibilityPromiseSection() {
  const promises = [
    { emoji: "🔊", text: "Full text-to-speech" },
    { emoji: "🎤", text: "Voice command support" },
    { emoji: "⌨️", text: "Complete keyboard navigation" },
    { emoji: "🎨", text: "High contrast dark mode" },
    { emoji: "🚫", text: "No timed challenges" },
    { emoji: "💾", text: "Progress auto-saved" },
    { emoji: "🔇", text: "Toggle sounds anytime" },
    { emoji: "💻", text: "Best on laptop or tablet" },
  ];

  return (
    <section className="relative z-10 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 dark:bg-amber-900/50 px-4 py-1.5 text-sm font-medium text-amber-700 dark:text-amber-300 mb-4">
            <ShieldCheck className="h-4 w-4" />
            Our Accessibility Promise
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            No child left behind
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            We follow WCAG 2.1 AA guidelines and continuously test with real
            children who need these features most.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {promises.map((promise, index) => (
            <motion.div
              key={promise.text}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="p-4 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border border-slate-200 dark:border-slate-800 text-center hover:shadow-md transition-shadow"
            >
              <div className="text-3xl mb-2">{promise.emoji}</div>
              <div className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {promise.text}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// CTA Section (Keeps its purple gradient — no decorations behind)
// ─────────────────────────────────────────────

function CTASection({ isLoggedIn }: { isLoggedIn: boolean }) {
  return (
    <section className="relative z-20 py-16 md:py-24 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-800 dark:via-purple-800 dark:to-pink-800 overflow-hidden">
      {/* CTA's own decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 text-8xl opacity-10">🌟</div>
        <div className="absolute bottom-10 right-10 text-8xl opacity-10">💫</div>
        <div className="absolute top-1/2 left-1/3 text-6xl opacity-10">✨</div>
      </div>

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-6xl mb-4">🚀</div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Ready to change a child&apos;s life?
          </h2>
          <p className="mt-4 text-lg md:text-xl text-indigo-100 mb-8">
            Free forever. No credit card needed. Just pure coding joy for every
            child.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              asChild
              className="bg-white hover:bg-slate-100 text-indigo-600 text-base font-semibold shadow-xl"
            >
              <Link href={isLoggedIn ? "/play" : "/register"}>
                {isLoggedIn ? "Continue coding" : "Create free account"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="bg-transparent border-2 border-white text-white hover:bg-white/10 text-base font-semibold"
            >
              <Link href="/play">Try demo first</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────

function StatBadge({
  emoji,
  value,
  label,
}: {
  emoji: string;
  value: string | number;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="text-3xl">{emoji}</div>
      <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">
        {value}
      </div>
      <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  colorClass,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  colorClass: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
      className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm hover:shadow-xl hover:-translate-y-1 transition-all"
    >
      <div
        className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${colorClass} mb-4`}
      >
        {icon}
      </div>
      <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">
        {title}
      </h3>
      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}