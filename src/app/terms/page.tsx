"use client";

/**
 * @fileoverview Terms of Use page for ParaCode
 */

import { motion } from "framer-motion";
import { FileText, CheckCircle, AlertCircle, HeartHandshake } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const LAST_UPDATED = "November 2025";

export default function TermsPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 bg-slate-50 dark:bg-slate-950">
        {/* Hero */}
        <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950 py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full bg-blue-100 dark:bg-blue-900/50 px-4 py-1.5 text-sm font-medium text-blue-700 dark:text-blue-300 mb-4"
            >
              <FileText className="h-4 w-4" />
              Simple. Fair. Friendly.
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-slate-100 mb-4">
              Terms of Use
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Last updated: {LAST_UPDATED}
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
            <IntroCard />

            <TermsSection
              icon={<HeartHandshake className="h-6 w-6" />}
              title="1. Welcome to ParaCode"
              color="text-indigo-600 dark:text-indigo-400"
            >
              <p>ParaCode is a free, inclusive coding platform built for every child. By using ParaCode, you agree to these friendly terms. Don&apos;t worry — we&apos;ve written them in plain English.</p>
              <p>ParaCode is free forever. There are no hidden costs, no premium tiers, and no ads.</p>
            </TermsSection>

            <TermsSection
              icon={<CheckCircle className="h-6 w-6" />}
              title="2. What You Can Do"
              color="text-emerald-600 dark:text-emerald-400"
            >
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Use ParaCode to learn programming</li>
                <li>Share your progress with parents, teachers, and friends</li>
                <li>Create custom levels for personal use</li>
                <li>Use it at home, in schools, or in special education settings</li>
                <li>Access all features free of charge, forever</li>
              </ul>
            </TermsSection>

            <TermsSection
              icon={<AlertCircle className="h-6 w-6" />}
              title="3. Please Don't"
              color="text-red-600 dark:text-red-400"
            >
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Try to break, hack, or overload the ParaCode servers</li>
                <li>Create fake accounts or impersonate others</li>
                <li>Use ParaCode to send spam or malicious content</li>
                <li>Sell or redistribute ParaCode without permission</li>
                <li>Use ParaCode in ways that would harm children</li>
              </ul>
            </TermsSection>

            <TermsSection
              icon={<FileText className="h-6 w-6" />}
              title="4. Your Account"
              color="text-purple-600 dark:text-purple-400"
            >
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>You&apos;re responsible for keeping your password secure</li>
                <li>Children under 13 should have a parent create their account</li>
                <li>You can delete your account anytime — no questions asked</li>
                <li>We may suspend accounts that break these terms</li>
              </ul>
            </TermsSection>

            <TermsSection
              icon={<CheckCircle className="h-6 w-6" />}
              title="5. Our Promises"
              color="text-cyan-600 dark:text-cyan-400"
            >
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>We&apos;ll always keep ParaCode free for children</li>
                <li>We&apos;ll protect your data (see our Privacy Policy)</li>
                <li>We&apos;ll keep improving accessibility features</li>
                <li>We&apos;ll listen to feedback from children, parents, and teachers</li>
                <li>We&apos;ll never sell your data</li>
              </ul>
            </TermsSection>

            <TermsSection
              icon={<AlertCircle className="h-6 w-6" />}
              title="6. Disclaimer"
              color="text-amber-600 dark:text-amber-400"
            >
              <p>ParaCode is provided &ldquo;as is&rdquo; without warranties. While we work hard to keep it running smoothly, we can&apos;t guarantee it will always be available or bug-free.</p>
              <p>ParaCode is an educational tool, not a substitute for professional therapy or special education services.</p>
            </TermsSection>

            <TermsSection
              icon={<FileText className="h-6 w-6" />}
              title="7. Changes To These Terms"
              color="text-slate-600 dark:text-slate-400"
            >
              <p>We may update these terms occasionally. When we do, we&apos;ll update the &ldquo;Last updated&rdquo; date at the top. Big changes will be announced via email.</p>
            </TermsSection>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-950 dark:to-purple-950 border border-indigo-200 dark:border-indigo-800 mt-12 text-center">
              <p className="text-sm text-slate-700 dark:text-slate-300">
                Questions about these terms? Contact us at{" "}
                <a href="mailto:hello@paracode.dev" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                  hello@paracode.dev
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function IntroCard() {
  return (
    <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white text-center">
      <div className="text-4xl mb-3">💜</div>
      <p className="text-base leading-relaxed">
        These terms are here to protect you and ParaCode. We&apos;ve kept them short, simple, and friendly.
      </p>
    </div>
  );
}

function TermsSection({
  icon,
  title,
  color,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
      <h2 className={`flex items-center gap-3 text-xl font-bold ${color} mb-4`}>
        {icon}
        {title}
      </h2>
      <div className="text-slate-700 dark:text-slate-300 space-y-3 text-sm leading-relaxed">
        {children}
      </div>
    </div>
  );
}