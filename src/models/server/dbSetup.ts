import { db } from "../name";
import createAnswerCollection from "./answer.collection";
import createCommentCollection from "./comment.collection";
import createQuestionCollection from "./question.collection";
import createVoteCollection from "./vote.collection";

import { databases } from "./config";

export default async function getOrCreateDB(){
  try {
    await databases.get(db)
    console.log("Database connected")
  } catch (error) {
    try {
      await databases.create(db, db)
      console.log("database created")
    } catch (error) {
      console.error("Error creating database", error)
    }
  }

  // Ensure collections exist (idempotent)
  try {
    await Promise.all([
      createQuestionCollection(),
      createAnswerCollection(),
      createCommentCollection(),
      createVoteCollection(),
    ])
    console.log("Collections ensured")
  } catch (error) {
    console.error("Error ensuring collections", error)
  }

  return databases
}