import { Permission } from "node-appwrite";
import { commentCollection, db } from "../name";
import { databases } from "./config";

export default async function createCommentCollection() {
    // Creating Collection (idempotent)
    try {
        await databases.getCollection(db, commentCollection);
        console.log("Comment collection already exists");
    } catch (err) {
        await databases.createCollection(db, commentCollection, commentCollection, [
            Permission.create("users"),
            Permission.read("any"),
            Permission.read("users"),
            Permission.update("users"),
            Permission.delete("users"),
        ]);
        console.log("Comment collection created");
    }

    // Creating Attributes (ignore conflicts)
    await Promise.all([
        databases.createStringAttribute(db, commentCollection, "content", 10000, true).catch(() => {}),
        databases.createEnumAttribute(db, commentCollection, "type", ["answer", "question"], true).catch(() => {}),
        databases.createStringAttribute(db, commentCollection, "typeId", 50, true).catch(() => {}),
        databases.createStringAttribute(db, commentCollection, "authorId", 50, true).catch(() => {}),
    ]);
    console.log("Comment attributes ensured");
}