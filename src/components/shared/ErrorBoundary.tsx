"use client";

/**
 * @fileoverview Error boundary component for ParaCode
 *
 * Catches React errors and displays a friendly fallback UI
 * instead of a blank screen. Includes a "reload" button.
 */

import { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * Wraps children in an error boundary with a friendly fallback UI.
 */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error("ErrorBoundary caught:", error, errorInfo);
  }

  handleReset = (): void => {
    this.setState({ hasError: false, error: null });
  };

  handleReload = (): void => {
    if (typeof window !== "undefined") {
      window.location.reload();
    }
  };

  handleGoHome = (): void => {
    if (typeof window !== "undefined") {
      window.location.href = "/";
    }
  };

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4">
          <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8 text-center">
            <div className="mx-auto mb-4 flex items-center justify-center h-16 w-16 rounded-full bg-red-100 dark:bg-red-950">
              <AlertTriangle className="h-8 w-8 text-red-600 dark:text-red-400" />
            </div>

            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              Oops! Something went wrong
            </h1>

            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Don&apos;t worry — your progress is saved. Try refreshing the page.
            </p>

            {this.state.error?.message && (
              <details className="text-left mb-6 p-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs">
                <summary className="cursor-pointer font-medium text-slate-700 dark:text-slate-300">
                  Technical details
                </summary>
                <code className="block mt-2 text-red-600 dark:text-red-400 break-all">
                  {this.state.error.message}
                </code>
              </details>
            )}

            <div className="flex flex-col sm:flex-row gap-2">
              <Button
                onClick={this.handleReload}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh page
              </Button>
              <Button
                onClick={this.handleGoHome}
                variant="outline"
                className="flex-1"
              >
                <Home className="h-4 w-4 mr-2" />
                Go home
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}