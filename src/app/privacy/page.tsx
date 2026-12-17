"use client";

/**
 * @fileoverview Privacy Policy page for ParaCode
 */

import { motion } from "framer-motion";
import { Shield, Lock, Eye, Database, Cookie, Mail } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const LAST_UPDATED = "November 2025";

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 bg-slate-50 dark:bg-slate-950">
        {/* Hero */}
        <section className="bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-slate-950 dark:via-slate-900 dark:to-emerald-950 py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-900/50 px-4 py-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-300 mb-4"
            >
              <Shield className="h-4 w-4" />
              Your Privacy Matters
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-slate-100 mb-4">
              Privacy Policy
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Last updated: {LAST_UPDATED}
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
              <Intro />

              <PolicySection
                icon={<Database className="h-6 w-6" />}
                title="What Information We Collect"
                color="text-blue-600 dark:text-blue-400"
              >
                <p>When you use ParaCode, we collect only what&apos;s necessary to give you a great experience:</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li><strong>Account info:</strong> Your name, email, and encrypted password</li>
                  <li><strong>Progress data:</strong> Which levels you&apos;ve completed and which badges you&apos;ve earned</li>
                  <li><strong>Settings:</strong> Your preferences like dark mode, TTS, and voice settings</li>
                  <li><strong>Usage stats:</strong> Aggregated stats like total blocks used (never personally identifying details)</li>
                </ul>
                <p><strong>We do NOT collect:</strong> Location data, browsing history, contacts, camera or microphone recordings (voice input is processed by your browser only).</p>
              </PolicySection>

              <PolicySection
                icon={<Lock className="h-6 w-6" />}
                title="How We Protect Your Data"
                color="text-purple-600 dark:text-purple-400"
              >
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Passwords are hashed using bcrypt (industry standard) — we never see your actual password</li>
                  <li>All data transmitted uses HTTPS encryption</li>
                  <li>Database access is restricted to authenticated ParaCode services only</li>
                  <li>We follow GDPR and children&apos;s privacy best practices</li>
                </ul>
              </PolicySection>

              <PolicySection
                icon={<Eye className="h-6 w-6" />}
                title="Who Can See Your Data"
                color="text-emerald-600 dark:text-emerald-400"
              >
                <p><strong>Only you.</strong> Your progress, badges, and settings are visible only to you when logged in.</p>
                <p>We don&apos;t sell, rent, or share personal data with third parties for advertising or any other commercial purpose.</p>
              </PolicySection>

              <PolicySection
                icon={<Cookie className="h-6 w-6" />}
                title="Cookies & Local Storage"
                color="text-amber-600 dark:text-amber-400"
              >
                <p>ParaCode uses:</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li><strong>Session cookies:</strong> To keep you logged in (essential)</li>
                  <li><strong>Local storage:</strong> To save your workspace blocks, settings, and progress locally on your device</li>
                </ul>
                <p>No tracking cookies, no analytics scripts, no ad networks. Ever.</p>
              </PolicySection>

              <PolicySection
                icon={<Shield className="h-6 w-6" />}
                title="Children's Privacy (COPPA)"
                color="text-pink-600 dark:text-pink-400"
              >
                <p>ParaCode is designed for children with disabilities. We take children&apos;s privacy extremely seriously:</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>We never require children to share personal information beyond a name and email</li>
                  <li>Parents can request account deletion at any time via email</li>
                  <li>We don&apos;t use children&apos;s data for any commercial purpose</li>
                  <li>Voice recognition is processed entirely in the browser — no audio ever reaches our servers</li>
                </ul>
              </PolicySection>

              <PolicySection
                icon={<Mail className="h-6 w-6" />}
                title="Your Rights"
                color="text-indigo-600 dark:text-indigo-400"
              >
                <p>You have the right to:</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Access all data we store about you</li>
                  <li>Correct any inaccurate information</li>
                  <li>Delete your account and all associated data</li>
                  <li>Export your data in a portable format</li>
                </ul>
                <p>To exercise any of these rights, contact us at{" "}
                  <a href="mailto:privacy@paracode.dev" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                    privacy@paracode.dev
                  </a>
                </p>
              </PolicySection>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-950 dark:to-purple-950 border border-indigo-200 dark:border-indigo-800 mt-12 text-center">
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  Questions? Reach out anytime at{" "}
                  <a href="mailto:hello@paracode.dev" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                    hello@paracode.dev
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Intro() {
  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
        ParaCode is built for children with disabilities. Their privacy — and yours — is our top priority. This page explains what we collect, why, and how we protect it in plain English.
      </p>
    </div>
  );
}

function PolicySection({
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