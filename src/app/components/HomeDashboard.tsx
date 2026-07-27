"use client";

import React from "react";
import Link from "next/link";
import slugify from "@/utils/slugify";
import QuestionCard from "@/components/QuestionCard";
import { QuestionDocument } from "@/models";
import { getPlacementDetails } from "@/utils/mockPlacement";
import {
  IconTrendingUp,
  IconMessage2,
  IconPlus,
  IconArrowRight,
} from "@tabler/icons-react";
import { useAuthStore } from "@/store/Auth";

interface HomeDashboardProps {
  initialQuestions: QuestionDocument[];
}

/**
 * HomeDashboard renders the lighter Home/Landing Page dashboard view:
 * - Keeps the Placement Hub header and sidebars.
 * - Displays a preview of 2-3 recent post cards only.
 * - Displays a clear "Explore All Discussions" button below the preview cards.
 */
export default function HomeDashboard({ initialQuestions }: HomeDashboardProps) {
  const { user } = useAuthStore();
  const firstName = user?.name ? user.name.split(" ")[0] : "there";
  // Resolve mock / custom tags for placement details
  const postsWithDetails = React.useMemo(() => {
    return initialQuestions.map((q) => {
      const details = {
        company: (q as any).company || getPlacementDetails(q.$id, q.tags).company,
        roundType: (q as any).roundType || getPlacementDetails(q.$id, q.tags).roundType,
        role: (q as any).role || getPlacementDetails(q.$id, q.tags).role,
        placementCycle: (q as any).placementCycle || getPlacementDetails(q.$id, q.tags).placementCycle,
      };
      return { ...q, details };
    });
  }, [initialQuestions]);

  // Sidebar Data: Trending Companies (linking to questions filtered list)
  const trendingCompanies = React.useMemo(() => {
    const counts: Record<string, number> = {};
    postsWithDetails.forEach((p) => {
      const companyName = p.details.company ? p.details.company.trim() : "Questions";
      counts[companyName] = (counts[companyName] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [postsWithDetails]);

  // Sidebar Data: Recently Active Discussions (top 5 list)
  const recentlyActive = React.useMemo(() => {
    return postsWithDetails.slice(0, 5);
  }, [postsWithDetails]);

  // Preview List: Show only 2 to 3 cards
  const previewPosts = React.useMemo(() => {
    return postsWithDetails.slice(0, 3);
  }, [postsWithDetails]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
      {/* LEFT COLUMN: Header & Preview Feed */}
      <div className="space-y-6 lg:col-span-3">

        {/* Welcome Section */}
        <div className="space-y-1 py-2">
          <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
            Welcome back, {firstName}
          </h1>
          <p className="text-sm text-neutral-400">
            Here&apos;s what the community&apos;s been discussing.
          </p>
        </div>

        {/* Discussions Preview */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-neutral-200 px-1 border-l-2 border-orange-500 pl-2">
            Recent Discussions Preview
          </h2>

          <div className="space-y-4">
            {previewPosts.length === 0 ? (
              <p className="text-sm text-neutral-500">No discussions yet.</p>
            ) : (
              previewPosts.map((post) => (
                <QuestionCard key={post.$id} ques={post} />
              ))
            )}
          </div>

          {/* Explore All Link Button */}
          <div className="pt-4 text-center sm:text-left">
            <Link href="/questions" className="inline-block">
              <button className="flex items-center gap-2 rounded-xl border border-orange-500/30 bg-orange-500/10 hover:bg-orange-500/20 px-6 py-3 font-semibold text-orange-400 hover:text-white transition-all cursor-pointer">
                <span>Explore All Discussions</span>
                <IconArrowRight className="h-4 w-4" />
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: SIDEBAR */}
      <div className="space-y-6 lg:col-span-1">

        {/* Action button */}
        <Link href="/questions/ask" className="block w-full">
          <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-3 font-semibold text-white shadow-lg shadow-orange-950/20 duration-300 hover:bg-orange-500 hover:shadow-orange-500/20 transition-all cursor-pointer">
            <IconPlus className="h-5 w-5" />
            <span>Share Experience</span>
          </button>
        </Link>

        {/* Sidebar: Trending Companies */}
        <div className="rounded-xl border border-white/10 bg-neutral-950 p-5 shadow-md space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-neutral-200 border-b border-white/5 pb-2">
            <IconTrendingUp className="h-4.5 w-4.5 text-orange-500" />
            <span>Trending Companies</span>
          </div>
          {trendingCompanies.length === 0 ? (
            <p className="text-sm text-neutral-500">No active companies.</p>
          ) : (
            <div className="space-y-2.5">
              {trendingCompanies.map((c) => (
                <Link
                  key={c.name}
                  href={`/questions?company=${c.name}`}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-sm font-medium text-neutral-400 hover:bg-white/5 hover:text-neutral-200 border border-transparent transition-all"
                >
                  <span>{c.name}</span>
                  <span className="rounded-md bg-white/5 border border-white/10 px-1.5 py-0.5 text-xs text-neutral-400">
                    {c.count} {c.count === 1 ? "post" : "posts"}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar: Active Discussions */}
        <div className="rounded-xl border border-white/10 bg-neutral-950 p-5 shadow-md space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-neutral-200 border-b border-white/5 pb-2">
            <IconMessage2 className="h-4.5 w-4.5 text-blue-500" />
            <span>Active Discussions</span>
          </div>
          {recentlyActive.length === 0 ? (
            <p className="text-sm text-neutral-500">No discussions yet.</p>
          ) : (
            <div className="space-y-3">
              {recentlyActive.map((post) => (
                <div key={post.$id} className="space-y-1 group">
                  <Link
                    href={`/questions/${post.$id}/${slugify(post.title)}`}
                    className="block text-sm font-medium text-neutral-300 group-hover:text-orange-400 transition-colors line-clamp-2 leading-relaxed"
                  >
                    {post.title}
                  </Link>
                  <div className="flex items-center justify-between text-xs text-neutral-500">
                    <span>{post.author.name}</span>
                    <span>{post.totalAnswers} comments</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
