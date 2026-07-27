"use client";

import React from "react";
import { BorderBeam } from "./magicui/border-beam";
import Link from "next/link";
import slugify from "@/utils/slugify";
import { avatars } from "@/models/client/config";
import convertDateToRelativeTime from "@/utils/relativeTime";
import { QuestionDocument } from "@/models";
import { getPlacementDetails } from "@/utils/mockPlacement";
import { IconCheck, IconMessage2 } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

/**
 * QuestionCard displays a single post/question in the feed.
 */
const QuestionCard = ({ ques }: { ques: QuestionDocument }) => {
  const [height, setHeight] = React.useState(0);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (ref.current) {
      setHeight(ref.current.clientHeight);
    }
  }, [ref]);

  // Extract placement details from prefixed tags to support form submissions without database schema change.
  const details = getPlacementDetails(ques.$id, ques.tags);

  const category = (() => {
    if (ques.tags.includes("category:advice")) {
      return "Advice / Prep";
    }
    const roundTag = ques.tags.find((t) => t.startsWith("roundType:"));
    if (roundTag) {
      const val = roundTag.substring("roundType:".length);
      if (val === "OA") return "OA Experience";
      if (val === "Interview") return "Interview Experience";
      if (val === "HR") return "HR Round Experience";
      if (val === "Resume Review") return "Resume Review";
    }
    return "General Question";
  })();

  // Strip markdown and HTML tags to generate a clean preview
  const previewText = React.useMemo(() => {
    if (!ques.content) return "";
    return ques.content
      .replace(/#+\s+/g, "") // Strip headers
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // Strip markdown links
      .replace(/[*_~`]/g, "") // Strip styles/code blocks
      .replace(/^\s*[-*+]\s+/gm, "") // Strip lists
      .replace(/<[^>]*>/g, "") // Strip html tags
      .replace(/\s+/g, " ") // Collapse whitespace
      .trim();
  }, [ques.content]);

  return (
    <div
      ref={ref}
      className="relative flex flex-col gap-4 overflow-hidden rounded-xl border border-white/10 bg-neutral-950/60 p-5 duration-300 hover:bg-neutral-900/30 hover:border-white/20 hover:shadow-lg hover:shadow-black/50"
    >
      <BorderBeam size={height} duration={12} delay={9} />

      {/* Tier 1: Badges/pills on one line (Legible text-sm and semi-bold) */}
      <div className="relative z-10 flex flex-wrap items-center gap-2 text-xs font-semibold">
        {/* Render Category Badge */}
        <span
          className={cn(
            "inline-flex items-center rounded-full px-3 py-0.5 border font-semibold",
            category === "Advice / Prep" &&
              "bg-orange-500/10 text-orange-400 border-orange-500/20",
            category !== "Advice / Prep" &&
              "bg-teal-500/10 text-teal-400 border-teal-500/20",
          )}
        >
          {category}
        </span>

        {details.company && (
          <span className="inline-flex items-center rounded-full bg-blue-500/10 px-3 py-0.5 text-blue-400 border border-blue-500/20">
            {details.company}
          </span>
        )}
        {details.roundType && (
          <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-0.5 text-emerald-400 border border-emerald-500/20">
            {details.roundType}
          </span>
        )}
        {details.role && (
          <span className="inline-flex items-center rounded-full bg-purple-500/10 px-3 py-0.5 text-purple-400 border border-purple-500/20">
            {details.role}
          </span>
        )}
        {details.placementCycle && (
          <span className="inline-flex items-center rounded-full bg-amber-500/10 px-3 py-0.5 text-amber-400 border border-amber-500/20">
            {details.placementCycle}
          </span>
        )}

        {/* Render custom tags that are not metadata prefixed */}
        {ques.tags &&
          ques.tags
            .filter(
              (t) =>
                !t.startsWith("company:") &&
                !t.startsWith("role:") &&
                !t.startsWith("roundType:") &&
                !t.startsWith("cycle:") &&
                t !== "category:advice",
            )
            .map((t) => (
              <span
                key={t}
                className="inline-flex items-center rounded-full bg-neutral-800 px-3 py-0.5 text-neutral-300 border border-white/5 font-medium"
              >
                #{t}
              </span>
            ))}
      </div>

      {/* Tier 2: Title & Preview */}
      <div className="relative z-10 space-y-2">
        <Link
          href={`/questions/${ques.$id}/${slugify(ques.title)}`}
          className="group block"
        >
          <h2 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors duration-200">
            {ques.title}
          </h2>
        </Link>
        {previewText && (
          <p className="text-sm text-neutral-400 line-clamp-2 leading-relaxed">
            {previewText}
          </p>
        )}
      </div>

      {/* Tier 3: Footer Row */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/5 pt-3 mt-1 text-sm text-neutral-300">
        {/* Left: Author + Time */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <picture>
              <img
                src={avatars.getInitials(ques.author.name, 20, 20)}
                alt={ques.author.name}
                className="h-5 w-5 rounded-full object-cover border border-white/10"
              />
            </picture>
            <Link
              href={`/users/${ques.author.$id}/${slugify(ques.author.name)}`}
              className="font-medium text-neutral-300 hover:text-white transition-colors duration-200"
            >
              {ques.author.name}
            </Link>
            <span className="font-semibold text-orange-400" title="Reputation">
              ({ques.author.reputation})
            </span>
          </div>
          <span>•</span>
          <span>{convertDateToRelativeTime(new Date(ques.$createdAt))}</span>
        </div>

        {/* Right: Helpful Count + Comment Count */}
        <div className="flex items-center gap-4 text-neutral-300">
          <div className="flex items-center gap-1" title="Marked as helpful">
            <IconCheck className="h-4.5 w-4.5 text-emerald-500" />
            <span>{ques.totalVotes} helpful</span>
          </div>
          <div className="flex items-center gap-1" title="Discussions/Comments">
            <IconMessage2 className="h-4.5 w-4.5 text-blue-400" />
            <span>{ques.totalAnswers} comments</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
