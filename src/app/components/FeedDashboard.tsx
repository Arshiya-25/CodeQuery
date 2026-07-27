"use client";

import React from "react";
import Link from "next/link";
import slugify from "@/utils/slugify";
import QuestionCard from "@/components/QuestionCard";
import { QuestionDocument } from "@/models";
import { getPlacementDetails } from "@/utils/mockPlacement";
import {
  IconSearch,
  IconChevronDown,
  IconX,
  IconTrendingUp,
  IconMessage2,
  IconFilter,
  IconPlus,
} from "@tabler/icons-react";

interface FeedDashboardProps {
  initialQuestions: QuestionDocument[];
}

/**
 * FeedDashboard serves as the client-side hub for placement-preparation discussions.
 * Renders the search, filter bar dropdowns, post cards list, and sidebars.
 */
export default function FeedDashboard({
  initialQuestions,
}: FeedDashboardProps) {
  // 1. Filter States
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCompany, setSelectedCompany] = React.useState("");
  const [selectedRoundType, setSelectedRoundType] = React.useState("");
  const [selectedRole, setSelectedRole] = React.useState("");
  const [selectedCycle, setSelectedCycle] = React.useState("");

  // 2. Resolve Mock / Real Details for all posts
  const postsWithDetails = React.useMemo(() => {
    return initialQuestions.map((q) => {
      const details = {
        company:
          (q as any).company || getPlacementDetails(q.$id, q.tags).company,
        roundType:
          (q as any).roundType || getPlacementDetails(q.$id, q.tags).roundType,
        role: (q as any).role || getPlacementDetails(q.$id, q.tags).role,
        placementCycle:
          (q as any).placementCycle ||
          getPlacementDetails(q.$id, q.tags).placementCycle,
      };
      return { ...q, details };
    });
  }, [initialQuestions]);

  // 3. Dynamic Filter Options collected from available posts
  const companies = React.useMemo(() => {
    const set = new Set<string>();
    postsWithDetails.forEach((p) => set.add(p.details.company));
    return Array.from(set).sort();
  }, [postsWithDetails]);

  const roles = React.useMemo(() => {
    const set = new Set<string>();
    postsWithDetails.forEach((p) => set.add(p.details.role));
    return Array.from(set).sort();
  }, [postsWithDetails]);

  const cycles = React.useMemo(() => {
    const set = new Set<string>();
    postsWithDetails.forEach((p) => set.add(p.details.placementCycle));
    return Array.from(set).sort();
  }, [postsWithDetails]);

  const roundTypes = ["OA", "Interview", "HR", "Resume Review", "General"];

  // 4. Filtering Logic
  const filteredPosts = React.useMemo(() => {
    return postsWithDetails.filter((post) => {
      const matchesSearch =
        searchQuery.trim() === "" ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCompany =
        selectedCompany === "" ||
        (selectedCompany === "Questions"
          ? !post.details.company
          : post.details.company === selectedCompany);
      const matchesRoundType =
        selectedRoundType === "" ||
        post.details.roundType === selectedRoundType;
      const matchesRole =
        selectedRole === "" || post.details.role === selectedRole;
      const matchesCycle =
        selectedCycle === "" || post.details.placementCycle === selectedCycle;

      return (
        matchesSearch &&
        matchesCompany &&
        matchesRoundType &&
        matchesRole &&
        matchesCycle
      );
    });
  }, [
    postsWithDetails,
    searchQuery,
    selectedCompany,
    selectedRoundType,
    selectedRole,
    selectedCycle,
  ]);

  // 5. Sidebar Data: Trending Companies
  const trendingCompanies = React.useMemo(() => {
    const counts: Record<string, number> = {};
    postsWithDetails.forEach((p) => {
      const companyName = p.details.company
        ? p.details.company.trim()
        : "Questions";
      counts[companyName] = (counts[companyName] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [postsWithDetails]);

  // 6. Sidebar Data: Recently Active Discussions
  const recentlyActive = React.useMemo(() => {
    return postsWithDetails.slice(0, 5);
  }, [postsWithDetails]);

  // 7. Reset Filters Helper
  const hasActiveFilters =
    searchQuery !== "" ||
    selectedCompany !== "" ||
    selectedRoundType !== "" ||
    selectedRole !== "" ||
    selectedCycle !== "";

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCompany("");
    setSelectedRoundType("");
    setSelectedRole("");
    setSelectedCycle("");
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
      {/* LEFT COLUMN: Filter Bar & Feed */}
      <div className="space-y-6 lg:col-span-3">
        {/* Filter Bar Panel */}
        <div className="space-y-4 rounded-xl border border-white/10 bg-neutral-950 p-4 shadow-md">
          <div className="flex items-center gap-2 text-sm font-semibold text-neutral-300">
            <IconFilter className="h-4.5 w-4.5 text-orange-500" />
            <span>Filter Discussions</span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
            {/* Search Input */}
            <div className="relative col-span-1 sm:col-span-2 md:col-span-4">
              <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <IconSearch className="h-4.5 w-4.5 text-neutral-500" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by keywords or title..."
                className="w-full rounded-lg border border-white/10 bg-neutral-900/60 py-2 pl-10 pr-4 text-sm text-neutral-200 placeholder:text-neutral-500 focus:border-orange-500/50 focus:outline-none focus:ring-1 focus:ring-orange-500/50 transition-colors duration-200"
              />
            </div>

            {/* Company Dropdown */}
            <div className="relative">
              <select
                value={selectedCompany}
                onChange={(e) => setSelectedCompany(e.target.value)}
                className="w-full cursor-pointer appearance-none rounded-lg border border-white/10 bg-neutral-900/60 py-2 pl-3 pr-8 text-sm text-neutral-300 focus:border-orange-500/50 focus:outline-none focus:ring-1 focus:ring-orange-500/50 transition-colors duration-200"
              >
                <option value="">All Companies</option>
                {companies.map((company) => (
                  <option key={company} value={company}>
                    {company}
                  </option>
                ))}
              </select>
              <span className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                <IconChevronDown className="h-4 w-4 text-neutral-500" />
              </span>
            </div>

            {/* Round Type Dropdown */}
            <div className="relative">
              <select
                value={selectedRoundType}
                onChange={(e) => setSelectedRoundType(e.target.value)}
                className="w-full cursor-pointer appearance-none rounded-lg border border-white/10 bg-neutral-900/60 py-2 pl-3 pr-8 text-sm text-neutral-300 focus:border-orange-500/50 focus:outline-none focus:ring-1 focus:ring-orange-500/50 transition-colors duration-200"
              >
                <option value="">All Round Types</option>
                {roundTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              <span className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                <IconChevronDown className="h-4 w-4 text-neutral-500" />
              </span>
            </div>

            {/* Role Dropdown */}
            <div className="relative">
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full cursor-pointer appearance-none rounded-lg border border-white/10 bg-neutral-900/60 py-2 pl-3 pr-8 text-sm text-neutral-300 focus:border-orange-500/50 focus:outline-none focus:ring-1 focus:ring-orange-500/50 transition-colors duration-200"
              >
                <option value="">All Roles</option>
                {roles.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
              <span className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                <IconChevronDown className="h-4 w-4 text-neutral-500" />
              </span>
            </div>

            {/* Placement Cycle Dropdown */}
            <div className="relative">
              <select
                value={selectedCycle}
                onChange={(e) => setSelectedCycle(e.target.value)}
                className="w-full cursor-pointer appearance-none rounded-lg border border-white/10 bg-neutral-900/60 py-2 pl-3 pr-8 text-sm text-neutral-300 focus:border-orange-500/50 focus:outline-none focus:ring-1 focus:ring-orange-500/50 transition-colors duration-200"
              >
                <option value="">All Cycles</option>
                {cycles.map((cycle) => (
                  <option key={cycle} value={cycle}>
                    {cycle}
                  </option>
                ))}
              </select>
              <span className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                <IconChevronDown className="h-4 w-4 text-neutral-500" />
              </span>
            </div>
          </div>

          {/* Active Filter Badges (text-sm) */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 border-t border-white/5 pt-3 mt-1 text-sm">
              <span className="font-medium text-neutral-500">
                Active filters:
              </span>

              {searchQuery && (
                <span className="inline-flex items-center gap-1 rounded bg-white/5 px-2 py-0.5 text-neutral-300 border border-white/10">
                  Search: &ldquo;{searchQuery}&rdquo;
                  <button
                    onClick={() => setSearchQuery("")}
                    className="hover:text-orange-400"
                  >
                    <IconX className="h-3.5 w-3.5" />
                  </button>
                </span>
              )}
              {selectedCompany && (
                <span className="inline-flex items-center gap-1 rounded bg-blue-500/10 px-2 py-0.5 text-blue-400 border border-blue-500/20">
                  Company: {selectedCompany}
                  <button
                    onClick={() => setSelectedCompany("")}
                    className="hover:text-white"
                  >
                    <IconX className="h-3.5 w-3.5" />
                  </button>
                </span>
              )}
              {selectedRoundType && (
                <span className="inline-flex items-center gap-1 rounded bg-emerald-500/10 px-2 py-0.5 text-emerald-400 border border-emerald-500/20">
                  Round: {selectedRoundType}
                  <button
                    onClick={() => setSelectedRoundType("")}
                    className="hover:text-white"
                  >
                    <IconX className="h-3.5 w-3.5" />
                  </button>
                </span>
              )}
              {selectedRole && (
                <span className="inline-flex items-center gap-1 rounded bg-purple-500/10 px-2 py-0.5 text-purple-400 border border-purple-500/20">
                  Role: {selectedRole}
                  <button
                    onClick={() => setSelectedRole("")}
                    className="hover:text-white"
                  >
                    <IconX className="h-3.5 w-3.5" />
                  </button>
                </span>
              )}
              {selectedCycle && (
                <span className="inline-flex items-center gap-1 rounded bg-amber-500/10 px-2 py-0.5 text-amber-400 border border-amber-500/20">
                  Cycle: {selectedCycle}
                  <button
                    onClick={() => setSelectedCycle("")}
                    className="hover:text-white"
                  >
                    <IconX className="h-3.5 w-3.5" />
                  </button>
                </span>
              )}

              <button
                onClick={handleResetFilters}
                className="ml-auto text-orange-400 hover:text-orange-500 font-medium transition-colors"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* Post Feed */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm text-neutral-400 px-1">
            <span>
              Showing {filteredPosts.length} of {postsWithDetails.length}{" "}
              discussions
            </span>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="rounded-xl border border-white/5 bg-neutral-900/10 py-16 text-center shadow-inner">
              <IconSearch className="mx-auto h-12 w-12 text-neutral-600 mb-3" />
              <h3 className="text-base font-semibold text-neutral-300">
                No active discussions found
              </h3>
              <p className="mt-1 text-sm text-neutral-500 max-w-sm mx-auto">
                No experiences match your filter parameters. Try clearing some
                filters or write a post about it!
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-4 rounded-lg bg-white/5 border border-white/10 px-4 py-1.5 text-sm text-neutral-300 hover:bg-white/10 hover:text-white transition-all"
              >
                Reset all filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredPosts.map((post) => (
                <QuestionCard key={post.$id} ques={post} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: SIDEBAR */}
      <div className="space-y-6 lg:col-span-1">
        {/* Action Button */}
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
                <button
                  key={c.name}
                  onClick={() => setSelectedCompany(c.name)}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-sm font-medium transition-all duration-200 cursor-pointer ${
                    selectedCompany === c.name
                      ? "bg-orange-500/10 text-orange-400 border border-orange-500/20"
                      : "text-neutral-400 hover:bg-white/5 hover:text-neutral-200 border border-transparent"
                  }`}
                >
                  <span>{c.name}</span>
                  <span className="rounded-md bg-white/5 border border-white/10 px-1.5 py-0.5 text-xs text-neutral-400">
                    {c.count} {c.count === 1 ? "post" : "posts"}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar: Recently Active Discussions */}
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
