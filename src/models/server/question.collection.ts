import { IndexType, Permission } from 'node-appwrite'

import {db,questionCollection} from '../name';
import {databases} from './config'

export default async function createQuestionCollection() {
    // create question collection (idempotent)
    try {
        await databases.getCollection(db, questionCollection);
        console.log('Question collection already exists');
    } catch (err) {
        await databases.createCollection(db, questionCollection, questionCollection, [
            Permission.read('any'),
            Permission.read('users'),
            Permission.create('users'),
            Permission.update('users'),
            Permission.delete('users'),
        ]);
        console.log('Question collection created');
    }

    // create attributes (ignore conflicts)
    await Promise.all([
        databases.createStringAttribute(db, questionCollection, 'title', 255, true).catch(() => {}),
        databases.createStringAttribute(db, questionCollection, 'content', 10000, true).catch(() => {}),
        databases.createStringAttribute(db, questionCollection, 'tags', 1000, true, undefined, true).catch(() => {}),
        databases.createStringAttribute(db, questionCollection, 'attachmentId', 50, false).catch(() => {}),
        databases.createStringAttribute(db, questionCollection, 'authorId', 255, true).catch(() => {}),
    ]);
    console.log('Question collection attributes ensured');

    // create indexes (ignore conflicts)
    await Promise.all([
        databases.createIndex(db, questionCollection, 'title', IndexType.Fulltext, ['title'], ['asc']).catch(() => {}),
        databases.createIndex(db, questionCollection, 'content', IndexType.Fulltext, ['content'], ['asc']).catch(() => {}),
    ]);
    console.log('Question collection indexes ensured');
}
        