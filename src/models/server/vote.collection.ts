import { Permission } from "node-appwrite";
import { db, voteCollection } from "../name";
import { databases } from "./config";

export default async function createVoteCollection() {
    // Creating Collection (idempotent)
    try {
        await databases.getCollection(db, voteCollection);
        console.log("Vote collection already exists");
    } catch (err) {
        await databases.createCollection(db, voteCollection, voteCollection, [
            Permission.create("users"),
            Permission.read("any"),
            Permission.read("users"),
            Permission.update("users"),
            Permission.delete("users"),
        ]);
        console.log("Vote collection created");
    }

    // Creating Attributes (ignore conflicts)
    await Promise.all([
        databases.createEnumAttribute(db, voteCollection, "type", ["question", "answer"], true).catch(() => {}),
        databases.createStringAttribute(db, voteCollection, "typeId", 50, true).catch(() => {}),
        databases.createEnumAttribute(
            db,
            voteCollection,
            "voteStatus",
            ["upvoted", "downvoted"],
            true
        ).catch(() => {}),
        databases.createStringAttribute(db, voteCollection, "votedById", 50, true).catch(() => {}),
    ]);
    console.log("Vote attributes ensured");
}