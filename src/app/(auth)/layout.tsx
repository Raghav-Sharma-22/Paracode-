import Link from "next/link";
import type { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950 px-4 py-8">
      <Link
        href="/"
        className="mb-8 flex items-center gap-2 text-3xl font-bold text-slate-900 dark:text-slate-100 hover:opacity-80 transition-opacity"
      >
        <span className="text-4xl">🚀</span>
        <span>ParaCode</span>
      </Link>
      <div className="w-full max-w-md">{children}</div>
      <p className="mt-8 text-sm text-slate-500 dark:text-slate-400">
        Learn to code through adventure ✨
      </p>
    </div>
  );
}