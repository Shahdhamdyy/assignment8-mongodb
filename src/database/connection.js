import { MongoClient } from 'mongodb';
import { databaseUri } from '../../config/env.service.js';


const client = new MongoClient(databaseUri);
export const db = client.db('assignment8-MongoDB');

export const databaseConnection = async () => {
    await client.connect()
        .then(() => {
            console.log("Connected to MongoDB");
        }).catch((error) => {
            console.error("Error connecting to MongoDB:", error);
        });


}
