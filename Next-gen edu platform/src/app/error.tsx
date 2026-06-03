"use client";

import { useEffect } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#0a0a0f] p-6">
      <section className="max-w-md rounded-2xl border border-rose-500/20 bg-[#12121a] p-8 text-center">
        <AlertCircle className="mx-auto h-10 w-10 text-rose-400" aria-hidden />
        <h1 className="mt-4 text-xl font-semibold text-white">
          {error.message.includes("courses") ? "Database setup required" : "Connection failed"}
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          {error.message.includes("courses")
            ? "Your Supabase project is connected, but the courses table has not been created yet."
            : "We couldn't load your courses from Supabase. Check your environment variables and database connection, then try again."}
        </p>
        <p className="mt-3 rounded-lg bg-black/30 px-3 py-2 font-mono text-xs text-rose-300/90">
          {error.message}
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          <RefreshCw className="h-4 w-4" aria-hidden />
          Try again
        </button>
      </section>
    </div>
  );
}
