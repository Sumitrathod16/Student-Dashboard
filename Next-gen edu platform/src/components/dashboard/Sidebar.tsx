"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { NAV_ITEMS } from "@/types/navigation";

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const spring = { type: "spring" as const, stiffness: 300, damping: 20 };

export function Sidebar({ collapsed, onToggleCollapse }: SidebarProps) {
  const showLabels = !collapsed;

  const NavContent = ({ iconOnly = false }: { iconOnly?: boolean }) => (
    <ul className="flex flex-col gap-1 p-2">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.id}>
            <span
              className={`relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white ${
                iconOnly ? "justify-center px-2" : ""
              }`}
              aria-current="page"
            >
              <motion.span
                layoutId="sidebar-highlight"
                className="absolute inset-0 rounded-xl bg-white/[0.08]"
                transition={spring}
              />
              <Icon className="relative z-10 h-5 w-5 shrink-0" aria-hidden />
              {showLabels && !iconOnly && (
                <span className="relative z-10 font-medium">{item.label}</span>
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      <nav
        aria-label="Main navigation"
        className={`hidden shrink-0 flex-col overflow-hidden border-r border-white/[0.06] bg-[#0c0c12]/80 backdrop-blur-xl transition-[width] duration-300 md:flex md:w-[4.5rem] ${
          collapsed ? "lg:w-[4.5rem]" : "lg:w-56"
        }`}
      >
        <div className="flex h-14 items-center justify-between border-b border-white/[0.06] px-3">
          <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 text-xs font-bold text-white lg:hidden">
            L
          </span>
          <span
            className={`hidden truncate bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-lg font-bold text-transparent ${
              showLabels ? "lg:block" : "lg:hidden"
            }`}
          >
            LearnOS
          </span>
          <button
            type="button"
            onClick={onToggleCollapse}
            className="hidden rounded-lg p-1.5 text-zinc-500 hover:bg-white/5 hover:text-white lg:flex"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>
        </div>
        <div className="flex-1 overflow-y-auto overflow-x-hidden py-4">
          <div className="lg:hidden">
            <NavContent iconOnly />
          </div>
          <div className="hidden lg:block">
            <NavContent iconOnly={collapsed} />
          </div>
        </div>
      </nav>

      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/[0.06] bg-[#0c0c12]/95 backdrop-blur-xl md:hidden safe-area-pb"
      >
        <ul className="flex items-stretch justify-around gap-0.5 px-1 py-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id} className="min-w-0 flex-1">
                <span
                  className="relative flex w-full flex-col items-center gap-0.5 rounded-lg px-1 py-1.5"
                  aria-current="page"
                  aria-label={item.label}
                >
                  <motion.span
                    layoutId="mobile-nav-highlight"
                    className="absolute inset-0 rounded-lg bg-white/[0.08]"
                    transition={spring}
                  />
                  <Icon
                    className="relative z-10 h-5 w-5 shrink-0 text-violet-400"
                    aria-hidden
                  />
                  <span className="relative z-10 truncate text-[10px] font-medium leading-tight text-white sm:text-xs">
                    {item.label}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
