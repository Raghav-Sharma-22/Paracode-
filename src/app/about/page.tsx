"use client";

/**
 * @fileoverview About page for ParaCode
 *
 * Tells the story of ParaCode's mission, the team behind it,
 * and why inclusive coding education matters.
 */

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Heart,
  GraduationCap,
  Target,
  Users,
  Sparkles,
  ArrowRight,
  Brain,
  Eye,
  Zap,
  Puzzle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950 py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full bg-indigo-100 dark:bg-indigo-900/50 px-4 py-1.5 text-sm font-medium text-indigo-700 dark:text-indigo-300 mb-6"
            >
              <Heart className="h-4 w-4 fill-red-500 text-red-500" />
              Our Story
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-slate-100 mb-6"
            >
              About{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                ParaCode
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed"
            >
              We believe that every child deserves the joy of coding — regardless of how their brain works, how their body moves, or how they see the world.
            </motion.p>
          </div>
        </section>

        {/* Mission */}
        <section className="py-16 md:py-24 bg-white dark:bg-slate-950">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 dark:bg-purple-900/50 px-4 py-1.5 text-sm font-medium text-purple-700 dark:text-purple-300 mb-4">
                  <Target className="h-4 w-4" />
                  Our Mission
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-6">
                  Coding education, made truly inclusive
                </h2>
                <div className="space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed">
                  <p>
                    Traditional coding tools assume everyone learns the same way — reading text, clicking small buttons, and typing quickly.
                  </p>
                  <p>
                    But children with dyslexia struggle with text-heavy interfaces. Children with ADHD lose focus on lengthy tutorials. Children with autism need predictable, calm environments. Visually impaired children get left out entirely.
                  </p>
                  <p className="text-indigo-600 dark:text-indigo-400 font-semibold">
                    ParaCode is our answer. Every design decision starts with one question: <em>&ldquo;Does this work for a child who needs it most?&rdquo;</em>
                  </p>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white text-center">
                <GraduationCap className="h-16 w-16 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Our Motto</h3>
                <p className="text-lg italic leading-relaxed">
                  &ldquo;No child suffering from any disability should be left behind in education.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 rounded-full bg-pink-100 dark:bg-pink-900/50 px-4 py-1.5 text-sm font-medium text-pink-700 dark:text-pink-300 mb-4">
                <Sparkles className="h-4 w-4" />
                Our Values
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100">
                What we stand for
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ValueCard
                emoji="🌍"
                title="Inclusion First"
                description="Every feature is designed for children who are usually left out. Accessibility isn't an afterthought — it's the foundation."
                color="from-blue-500 to-cyan-500"
              />
              <ValueCard
                emoji="🎓"
                title="Education For All"
                description="Coding is a superpower every child deserves. We remove every barrier — text, speed, cost, ability — so anyone can learn."
                color="from-purple-500 to-pink-500"
              />
              <ValueCard
                emoji="💜"
                title="Kindness Always"
                description="Learning should feel like play. We celebrate every small win with sounds, colours, and encouragement — never criticism."
                color="from-emerald-500 to-teal-500"
              />
            </div>
          </div>
        </section>

        {/* Who We Help */}
        <section className="py-16 md:py-24 bg-white dark:bg-slate-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-900/50 px-4 py-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-300 mb-4">
                <Users className="h-4 w-4" />
                Who We Help
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
                Every child, every ability
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <HelpCard
                icon={<Brain className="h-8 w-8" />}
                emoji="📖"
                title="Dyslexia"
                color="text-orange-500"
              />
              <HelpCard
                icon={<Zap className="h-8 w-8" />}
                emoji="⚡"
                title="ADHD"
                color="text-yellow-500"
              />
              <HelpCard
                icon={<Puzzle className="h-8 w-8" />}
                emoji="🧩"
                title="Autism"
                color="text-blue-500"
              />
              <HelpCard
                icon={<Eye className="h-8 w-8" />}
                emoji="👁️"
                title="Visual Impairment"
                color="text-purple-500"
              />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white text-center">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="text-5xl mb-6">🚀</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Join our mission
            </h2>
            <p className="text-lg text-indigo-100 mb-8">
              Every child who learns to code with ParaCode is a small victory for inclusive education.
            </p>
            <Button
              size="lg"
              asChild
              className="bg-white hover:bg-slate-100 text-indigo-600 font-semibold"
            >
              <Link href="/register">
                Start free today
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

// ─────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────

function ValueCard({
  emoji,
  title,
  description,
  color,
}: {
  emoji: string;
  title: string;
  description: string;
  color: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-shadow"
    >
      <div
        className={`inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-gradient-to-br ${color} text-white text-3xl mb-4 shadow-lg`}
      >
        {emoji}
      </div>
      <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
        {title}
      </h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}

function HelpCard({
  icon,
  emoji,
  title,
  color,
}: {
  icon: React.ReactNode;
  emoji: string;
  title: string;
  color: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 text-center hover:shadow-lg transition-shadow"
    >
      <div className="text-5xl mb-3">{emoji}</div>
      <h3 className={`text-lg font-bold ${color} mb-2`}>{title}</h3>
    </motion.div>
  );
}