import { databases, users } from "@/models/server/config";
import {
  answerCollection,
  db,
  voteCollection,
  questionCollection,
} from "@/models/name";
import { Query } from "node-appwrite";
import React from "react";
import Link from "next/link";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import FeedDashboard from "../components/FeedDashboard";
import { UserPrefs } from "@/store/Auth";

/**
 * Questions page route updated in ITEM 3 to render the FeedDashboard.
 * Reuses the dashboard layout to provide the interactive filter bar (Company, Round, Role, Cycle)
 * and sidebar. Fetches up to 100 questions, resolves metadata, and serializes safely.
 */
const Page = async () => {
  // Query up to 100 recent discussions to display in the filterable feed
  const questions = await databases.listDocuments(db, questionCollection, [
    Query.orderDesc("$createdAt"),
    Query.limit(100),
  ]);

  // Resolve metadata (author, answer counts, helpful/vote counts)
  const resolvedDocuments = await Promise.all(
    questions.documents.map(async (ques) => {
      const [author, answers, votes] = await Promise.all([
        users.get<UserPrefs>(ques.authorId),
        databases.listDocuments(db, answerCollection, [
          Query.equal("questionId", ques.$id),
          Query.limit(1), // for optimization
        ]),
        databases.listDocuments(db, voteCollection, [
          Query.equal("type", "question"),
          Query.equal("typeId", ques.$id),
          Query.limit(1), // for optimization
        ]),
      ]);

      return {
        ...ques,
        totalAnswers: answers.total,
        totalVotes: votes.total,
        author: {
          $id: author.$id,
          reputation: author.prefs?.reputation ?? 0,
          name: author.name,
        },
      };
    })
  );

  // Convert Appwrite null-prototype documents to plain JS objects for React 19 serialization
  const plainQuestions = JSON.parse(JSON.stringify(resolvedDocuments));

  return (
    <div className="container mx-auto px-4 pb-20 pt-36">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white">All Discussions</h1>
      </div>
      
      {/* Interactive dashboard layout and filter bar */}
      <FeedDashboard initialQuestions={plainQuestions} />
    </div>
  );
};

export default Page;
