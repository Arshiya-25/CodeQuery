import { db } from "../name";
import createAnswerCollection from "./answer.collection";
import createCommentCollection from "./comment.collection";
import createQuestionCollection from "./question.collection";
import createVoteCollection from "./vote.collection";

import { databases } from "./config";

// Cache database setup promise across hot-reloads in development
const globalForAppwrite = global as unknown as {
  dbSetupPromise?: Promise<any>;
};

export default async function getOrCreateDB() {
  if (!globalForAppwrite.dbSetupPromise) {
    globalForAppwrite.dbSetupPromise = (async () => {
      try {
        await databases.get({
          databaseId: db,
        });
        console.log("Database connection established");
      } catch (error) {
        try {
          await databases.create({
            databaseId: db,
            name: db,
          });
          console.log("Database created");
          //create collections
          await Promise.all([
            createQuestionCollection(),
            createAnswerCollection(),
            createCommentCollection(),
            createVoteCollection(),
          ]);
          console.log("Collections created");
          console.log("Database connection established and configured");
        } catch (innerError) {
          console.error("Error creating database or collections", innerError);
          // If creation fails, clear the promise cache so it retries on the next request
          globalForAppwrite.dbSetupPromise = undefined;
          throw innerError;
        }
      }
      return databases;
    })();
  }

  return globalForAppwrite.dbSetupPromise;
}

