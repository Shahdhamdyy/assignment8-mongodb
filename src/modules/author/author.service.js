import { db } from '../../database/connection.js';
import { authorModel } from '../../database/models/author.model.js';
// 2. Create an implicit collection by inserting data directly into a new collection named
// “authors”. 
export const insertAuthors = async (authorData) => {
    let insertAuthorsResult = await authorModel.insertMany(authorData);
    return insertAuthorsResult;
}