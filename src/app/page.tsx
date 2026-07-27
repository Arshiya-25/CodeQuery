import { databases, users } from "@/models/server/config";
import {
  answerCollection,
  db,
  voteCollection,
  questionCollection,
} from "@/models/name";
import { Query } from "node-appwrite";
import React from "react";
import HomeContainer from "./components/HomeContainer";
import { UserPrefs } from "@/store/Auth";

/**
 * Home page redesigned to serve the placement preparation discussion landing board.
 * Queries up to 100 recent posts from Appwrite, populates author reputation/profile details,
 * comments/answers counts, and helpful/upvote counts. Converts items to plain JS objects
 * and renders HomeContainer (switches between LandingPage and HomeDashboard client-side).
 */
export default async function Home() {
  // Fetch latest questions from the Appwrite database
  const questions = await databases.listDocuments(db, questionCollection, [
    Query.orderDesc("$createdAt"),
    Query.limit(100),
  ]);

  // Resolve author, comments, and votes stats for each document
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

  // JSON serialization/deserialization to guarantee only plain objects pass to Client Components
  const plainQuestions = JSON.parse(JSON.stringify(resolvedDocuments));

  // Render container to handle Client-side auth checks (switching Landing/Dashboard)
  return <HomeContainer initialQuestions={plainQuestions} />;
}
