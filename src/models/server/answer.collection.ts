import { IndexType, Permission } from "node-appwrite";
import { answerCollection, db } from "../name";
import { databases } from "./config";

export default async function createAnswerCollection() {
    // Creating Collection (idempotent)
    try {
        await databases.getCollection(db, answerCollection);
        console.log("Answer collection already exists");
    } catch (err) {
        await databases.createCollection(db, answerCollection, answerCollection, [
            Permission.create("users"),
            Permission.read("any"),
            Permission.read("users"),
            Permission.update("users"),
            Permission.delete("users"),
        ]);
        console.log("Answer collection created");
    }

    // Creating Attributes (ignore conflicts)
    await Promise.all([
        databases.createStringAttribute(db, answerCollection, "content", 10000, true).catch(() => {}),
        databases.createStringAttribute(db, answerCollection, "questionId", 50, true).catch(() => {}),
        databases.createStringAttribute(db, answerCollection, "authorId", 50, true).catch(() => {}),
    ]);
    console.log("Answer attributes ensured");
}