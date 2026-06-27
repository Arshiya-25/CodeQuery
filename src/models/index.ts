import { Models } from "appwrite";

export interface QuestionDocument extends Models.Document {
  title: string;
  content: string;
  authorId: string;
  tags: string[];
  attachmentId?: string;
  totalVotes: number;
  totalAnswers: number;
  author: {
    $id: string;
    name: string;
    reputation: number;
  };
}

export interface AnswerDocument extends Models.Document {
  content: string;
  questionId: string;
  authorId: string;
  author: {
    $id: string;
    name: string;
    reputation: number;
  };
  upvotesDocuments: Models.DocumentList<Models.Document>;
  downvotesDocuments: Models.DocumentList<Models.Document>;
  comments: Models.DocumentList<CommentDocument>;
}

export interface CommentDocument extends Models.Document {
  content: string;
  authorId: string;
  type: "question" | "answer";
  typeId: string;
  author: {
    $id: string;
    name: string;
    reputation: number;
  };
}

export interface VoteDocument extends Models.Document {
  type: "question" | "answer";
  typeId: string;
  voteStatus: "upvoted" | "downvoted";
  votedById: string;
}
