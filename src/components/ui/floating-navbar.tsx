"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useScroll } from "motion/react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/store/Auth";
import { avatars } from "@/models/client/config";
import slugify from "@/utils/slugify";

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: React.ReactNode;
  }[];
  className?: string;
}) => {
  const { user, session, logout, hydrated } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();
  const [visible] = useState(true); // Always visible per user feedback

  // Helper to determine if a nav route is active
  const isActive = (link: string) => {
    if (link === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(link);
  };

  // Check if we are rendering the custom landing page for logged-out visitors to hide/style navigation links
  const isLandingPage = pathname === "/" && !user && hydrated;

  // If we are on the landing page for a logged-out visitor, render only the CodeQuery logo in the top-left
  if (isLandingPage) {
    return (
      <div className="fixed top-6 left-6 md:top-8 md:left-12 z-5000">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-orange-500 hover:opacity-80 transition-opacity"
        >
          <span className="bg-orange-500 text-black px-2.5 py-1 rounded-md text-sm font-black shadow-lg shadow-orange-500/20">
            CQ
          </span>
          <span className="text-white text-lg md:text-xl font-bold tracking-tight">
            CodeQuery
          </span>
        </Link>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{
          opacity: 1,
          y: -100,
        }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: 0.2,
        }}
        className={cn(
          "flex max-w-fit fixed top-10 inset-x-0 mx-auto z-5000 items-center justify-center",
          className,
        )}
      >
        <div className="flex items-center justify-center gap-4 rounded-full border border-white/10 bg-white/80 px-4 py-2 shadow-lg shadow-black/10 backdrop-blur-md dark:border-white/10 dark:bg-black/50">
          {/* Top-Left Logo / Branding */}
          <Link
            href="/"
            className="flex items-center gap-1.5 pr-2 font-bold text-orange-500 text-sm tracking-tight hover:opacity-80 transition-opacity"
          >
            <span className="bg-orange-500 text-black px-1.5 py-0.5 rounded text-xs font-black">
              CQ
            </span>
            <span className="hidden md:block">CodeQuery</span>
          </Link>

          {!isLandingPage && (
            <>
              <div className="h-5 w-px bg-neutral-200 dark:bg-white/10" />

              {/* Navigation Items (with visual active-page indicator) - Only show if not on landing page */}
              <div className="flex items-center gap-1">
                {navItems.map((navItem, idx: number) => {
                  const active = isActive(navItem.link);
                  return (
                    <Link
                      key={`link-${idx}`}
                      href={navItem.link}
                      className={cn(
                        "relative flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200",
                        active
                          ? "text-orange-500 dark:text-orange-400 font-semibold"
                          : "text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white",
                      )}
                    >
                      <span className="block sm:hidden">{navItem.icon}</span>
                      <span className="hidden sm:block">{navItem.name}</span>

                      {/* Underline slider for active page link */}
                      {active && (
                        <motion.div
                          layoutId="activeTab"
                          className="absolute bottom-0 inset-x-0 h-0.5 bg-orange-500"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      )}
                    </Link>
                  );
                })}
              </div>
            </>
          )}

          {!isLandingPage && (
            <>
              {/* Divider */}
              <div className="h-5 w-px bg-neutral-200 dark:bg-white/10" />

              {/* CTA Row */}
              <div className="flex items-center gap-3">
                {hydrated && session && user ? (
                  <button
                    onClick={async () => {
                      await logout();
                      router.push("/");
                    }}
                    className="relative rounded-full bg-neutral-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-all hover:bg-neutral-800 hover:shadow-lg hover:shadow-neutral-900/20 dark:bg-white dark:text-black dark:hover:bg-neutral-100 dark:hover:shadow-white/20 cursor-pointer"
                  >
                    <span>Logout</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      router.push("/login");
                    }}
                    className="relative rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-neutral-800 hover:shadow-lg hover:shadow-neutral-900/20 dark:bg-white dark:text-black dark:hover:bg-neutral-100 dark:hover:shadow-white/20 cursor-pointer"
                  >
                    <span>Login</span>
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
