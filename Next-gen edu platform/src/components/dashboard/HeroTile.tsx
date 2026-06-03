"use client";

import { BentoCard } from "@/components/ui/BentoCard";
import { Flame } from "lucide-react";

interface HeroTileProps {
  studentName?: string;
  streak?: number;
  delay?: number;
}

export function HeroTile({
  studentName = "Alex",
  streak = 12,
  delay = 0,
}: HeroTileProps) {
  return (
    <BentoCard
      delay={delay}
      className="col-span-1 row-span-1 min-h-[180px] md:col-span-2 md:row-span-2 md:min-h-[280px] lg:col-span-2 lg:row-span-2"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-600/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl"
      />
      <header className="flex h-full flex-col justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white md:text-4xl">
            Welcome back, {studentName}
          </h1>
          <p className="mt-2 max-w-md text-sm text-zinc-400">
            You&apos;re on fire this week. Keep your momentum going with today&apos;s
            lessons.
          </p>
        </div>
        <div className="mt-6 flex w-fit items-center gap-3 rounded-xl border border-orange-500/20 bg-orange-500/10 px-4 py-3">
          <Flame className="h-6 w-6 text-orange-400" aria-hidden />
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-orange-300/80">
              Daily streak
            </p>
            <p className="text-xl font-bold text-white">
              {streak} <span className="text-sm font-normal text-zinc-400">days</span>
            </p>
          </div>
        </div>
      </header>
    </BentoCard>
  );
}
