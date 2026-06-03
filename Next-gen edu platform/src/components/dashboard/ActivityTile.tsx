"use client";

import { BentoCard } from "@/components/ui/BentoCard";
import { intensityForMinutes } from "@/lib/activity-data";
import type { ActivityCalendarData } from "@/lib/activity-data";
import { motion } from "framer-motion";

const INTENSITY_COLORS = [
  "rgba(255,255,255,0.05)",
  "rgba(139, 92, 246, 0.25)",
  "rgba(139, 92, 246, 0.45)",
  "rgba(139, 92, 246, 0.65)",
  "rgba(139, 92, 246, 0.9)",
];

interface ActivityTileProps {
  delay?: number;
  data: ActivityCalendarData;
}

export function ActivityTile({ delay = 0, data }: ActivityTileProps) {
  const { weeks, dayLabels, totalMinutes, totalTasks } = data;

  return (
    <BentoCard
      delay={delay}
      className="col-span-1 min-h-[220px] md:col-span-2 lg:col-span-2"
    >
      <header className="mb-4">
        <h2 className="text-base font-semibold text-white">Learning activity</h2>
        <p className="text-xs text-zinc-500">
          Contribution-style heatmap · last 12 weeks
        </p>
      </header>

      <section aria-label="Weekly activity heatmap">
        <div className="flex gap-1.5 sm:gap-2">
          <div className="flex flex-col gap-[3px] pt-5 text-[10px] text-zinc-600 sm:gap-1 sm:text-xs">
            {dayLabels.map((label, i) => (
              <span
                key={label}
                className={`flex h-[11px] items-center sm:h-3 ${i % 2 === 0 ? "" : "opacity-0 sm:opacity-100"}`}
              >
                {label}
              </span>
            ))}
          </div>

          <div className="min-w-0 flex-1 overflow-x-auto pb-1">
            <div
              className="inline-grid gap-[3px] sm:gap-1"
              style={{
                gridTemplateRows: "repeat(7, minmax(11px, 1fr))",
                gridAutoFlow: "column",
                gridAutoColumns: "minmax(11px, 1fr)",
              }}
              role="grid"
              aria-label="Daily study heatmap"
            >
              {weeks.map((week, weekIndex) =>
                week.map((day, dayIndex) => {
                  const intensity = intensityForMinutes(day.minutes);
                  const cellIndex = weekIndex * 7 + dayIndex;
                  return (
                    <motion.div
                      key={day.date}
                      role="gridcell"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                        delay: delay + 0.03 + cellIndex * 0.008,
                      }}
                      title={day.tooltip}
                      className="aspect-square h-[11px] w-[11px] rounded-[3px] ring-1 ring-transparent transition-[ring-color] hover:ring-violet-400/50 sm:h-3 sm:w-3 sm:rounded-sm"
                      style={{ backgroundColor: INTENSITY_COLORS[intensity] }}
                      aria-label={day.tooltip}
                    />
                  );
                })
              )}
            </div>
            <p className="mt-2 text-[10px] text-zinc-600 sm:text-xs">Older ← → This week</p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-zinc-600 sm:text-xs">
          <span>
            <span className="font-medium text-violet-300">{totalTasks}</span> sessions ·{" "}
            <span className="font-medium text-cyan-300">{Math.round(totalMinutes / 60)}h</span>{" "}
            studied
          </span>
          <div className="flex items-center gap-1.5">
            <span>Less</span>
            {INTENSITY_COLORS.map((color, i) => (
              <span
                key={i}
                className="h-2.5 w-2.5 rounded-[2px] sm:h-3 sm:w-3"
                style={{ backgroundColor: color }}
                aria-hidden
              />
            ))}
            <span>More</span>
          </div>
        </div>
      </section>
    </BentoCard>
  );
}
