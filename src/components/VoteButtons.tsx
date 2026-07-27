"use client";

import { databases } from "@/models/client/config";
import { db, voteCollection } from "@/models/name";
import { useAuthStore } from "@/store/Auth";
import { cn } from "@/lib/utils";
import {
  IconCaretUpFilled,
  IconCaretDownFilled,
  IconCheck,
  IconMessage2,
} from "@tabler/icons-react";
import { ID, Models, Query } from "appwrite";
import { useRouter } from "next/navigation";
import React from "react";

import { VoteDocument } from "@/models";

/**
 * VoteButtons displays voting carets for questions/answers.
 */
const VoteButtons = ({
  type,
  id,
  upvotes,
  downvotes,
  className,
  authorId,
  commentCount,
}: {
  type: "question" | "answer";
  id: string;
  upvotes: Models.DocumentList<Models.Document>;
  downvotes: Models.DocumentList<Models.Document>;
  className?: string;
  authorId?: string;
  commentCount?: number;
}) => {
  const [votedDocument, setVotedDocument] =
    React.useState<VoteDocument | null>(); // undefined means not fetched yet
  const [voteResult, setVoteResult] = React.useState<number>(
    upvotes.total - downvotes.total,
  );

  const { user } = useAuthStore();
  const router = useRouter();

  React.useEffect(() => {
    (async () => {
      if (user) {
        const response = await databases.listDocuments(db, voteCollection, [
          Query.equal("type", type),
          Query.equal("typeId", id),
          Query.equal("votedById", user.$id),
        ]);
        setVotedDocument(
          () => (response.documents[0] as unknown as VoteDocument) || null,
        );
      }
    })();
  }, [user, id, type]);

  const toggleUpvote = async () => {
    if (!user) return router.push("/login");

    if (votedDocument === undefined) return;

    try {
      const response = await fetch(`/api/vote`, {
        method: "POST",
        body: JSON.stringify({
          votedById: user.$id,
          voteStatus: "upvoted",
          type,
          typeId: id,
        }),
      });

      const data = await response.json();

      if (!response.ok) throw data;

      setVoteResult(() => data.data.voteResult);
      setVotedDocument(() => data.data.document);
    } catch (error: any) {
      window.alert(error?.message || "Something went wrong");
    }
  };

  const toggleDownvote = async () => {
    if (!user) return router.push("/login");

    if (votedDocument === undefined) return;

    try {
      const response = await fetch(`/api/vote`, {
        method: "POST",
        body: JSON.stringify({
          votedById: user.$id,
          voteStatus: "downvoted",
          type,
          typeId: id,
        }),
      });

      const data = await response.json();

      if (!response.ok) throw data;

      setVoteResult(() => data.data.voteResult);
      setVotedDocument(() => data.data.document);
    } catch (error: any) {
      window.alert(error?.message || "Something went wrong");
    }
  };

  // Check if current user is viewing their own question post
  const isOwnPost = type === "question" && user?.$id === authorId;

  if (isOwnPost) {
    return (
      <div
        className={cn(
          "flex shrink-0 flex-col items-center justify-start gap-y-4 py-2 text-neutral-400",
          className,
        )}
      >
        {/* Helpful Count (Read-only stats) */}
        <div
          className="flex flex-col items-center gap-1.5"
          title="Marked as helpful by others"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500">
            <IconCheck className="h-5 w-5" />
          </span>
          <span className="text-[11px] font-bold text-neutral-300 mt-1 text-center leading-tight">
            {voteResult}
            <br />
            helpful
          </span>
        </div>

        {/* Comment Count (Read-only stats) */}
        <div
          className="flex flex-col items-center gap-1.5 mt-2"
          title="Total answers/comments"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-500">
            <IconMessage2 className="h-5 w-5" />
          </span>
          <span className="text-[11px] font-bold text-neutral-300 mt-1 text-center leading-tight">
            {commentCount || 0}
            <br />
            comments
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex shrink-0 flex-col items-center justify-start gap-y-4",
        className,
      )}
    >
      <button
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-full border p-1 duration-200 hover:bg-white/10 cursor-pointer",
          votedDocument && votedDocument.voteStatus === "upvoted"
            ? "border-orange-500 text-orange-500"
            : "border-white/30",
        )}
        onClick={toggleUpvote}
      >
        <IconCaretUpFilled />
      </button>
      <span className="font-semibold">{voteResult}</span>
      <button
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-full border p-1 duration-200 hover:bg-white/10 cursor-pointer",
          votedDocument && votedDocument.voteStatus === "downvoted"
            ? "border-orange-500 text-orange-500"
            : "border-white/30",
        )}
        onClick={toggleDownvote}
      >
        <IconCaretDownFilled />
      </button>
    </div>
  );
};

export default VoteButtons;
