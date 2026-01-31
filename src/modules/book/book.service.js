import { bookModel } from '../../database/models/book.model.js';
import { db } from '../../database/connection.js';
// 1. Create an explicit collection named “books” with a validation rule to ensure that each
// document has a non-empty “title” field. using mongodb 
export const createCollection = async () => {
    let createBooksCollection = await db.createCollection("books", {
        validator: {
            $jsonSchema: {
                bsonType: "object",
                required: ["title"],
                properties: {
                    title: {
                        bsonType: "string",
                        minLength: 1,
                        description: "Title must be a non-empty string"
                    }
                }
            }
        }
    })
    return createBooksCollection;
}

// 4. Create an index on the books collection for the title field. (0.5 Grade)
export const createBooksTitleIndex = async () => {
    let createTitleIndex = await bookModel.createIndex({ title: 1 });
    return createTitleIndex;
}

// 5.Insert one document into the books collection. (0.5 Grade)
export const insertOneBook = async (bookData) => {
    let insertBookResult = await bookModel.insertOne(bookData);
    return insertBookResult;
}

// 6. Insert multiple documents into the books collection with at least three records. (0.5 Grade)
export const insertMultipleBooks = async (booksData) => {
    let insertBooksResult = await bookModel.insertMany(booksData);
    return insertBooksResult;
}

// 8. Update the book with title “Future” change the year to be 2022. (0.5 Grade)
export const updateBookYear = async (title, newYear) => {
    let updateResult = await bookModel.updateOne(
        { title: title },
        { $set: { year: newYear } }
    );
    if (updateResult.matchedCount === 0) {
        throw new Error(`No book found with title "${title}"`);
    }

    return updateResult;
}

// 9. Find a Book with title “Brave New World”
export const findBookByTitle = async (title) => {
    let book = await bookModel.findOne({ title: title });
    return book;
}

// 10. Find all books published between 1990 and 2010. (0.5 Grade)
export const findBooksByYearRange = async (fromYear, toYear) => {
    let books = await bookModel.find({
        year: { $gte: fromYear, $lte: toYear }
    }).toArray();
    return books;
}

// 11. Find books where the genre includes "Science Fiction"
export const findBooksByGenre = async (genre) => {
    let books = await bookModel.find({ geners: genre }).toArray();
    return books;
}

// 12. Skip the first two books, limit the results to the next three, sorted by year in descending
// order.
export const findBooksWithSkipLimit = async (skipCount, limitCount) => {
    let books = await bookModel.find()
        //-1 for descending order and 1 for ascending order 
        .sort({ year: -1 })
        .skip(skipCount)
        .limit(limitCount)
        .toArray();
    return books;
}


// 13. Find books where the year field stored as an integer. (0.5 Grade)
export const findBooksByYearTypeInteger = async () => {
    let books = await bookModel.find({ year: { $type: "int" } }).toArray();
    return books;
}


// 14. Find all books where the genres field does not include any of the genres "Horror" or
// "Science Fiction.
export const findBooksExcludingGenres = async (excludedGenres) => {
    let books = await bookModel.find({ geners: { $nin: excludedGenres } }).toArray();
    return books;
}

// 15.Delete all books published before 2000.
export const deleteBooksBeforeYear = async (year) => {
    //law andy year ma3molha store as string msh hattms7
    let deleteResult = await bookModel.deleteMany({ year: { $lt: year } });
    return deleteResult;
}



// 16. Using aggregation Functions, Filter books published after 2000 and sort them by year
// descending. 
export const aggregate1 = async () => {
    let aggregatedBooks = await bookModel.aggregate([
        {
            $match: { year: { $gt: 2000 } }
        },
        {
            $sort: { year: -1 }
        }
    ]).toArray();
    return aggregatedBooks;
}

// 17. Using aggregation functions, Find all books published after the year 2000. For each
// matching book, show only the title, author, and year fields. 
export const aggregate2 = async () => {
    let aggregatedBooks = await bookModel.aggregate(
        [
            {
                $match: { year: { $gt: 2000 } }
            },
            {
                $project: {
                    title: 1,
                    author: 1,
                    year: 1,
                    _id: 0
                }
            }

        ]
    ).toArray();
    return aggregatedBooks;
}

// 18. Using aggregation functions,break an array of genres into separate documents. 
export const aggregate3 = async () => {
    let aggregatedBooks = await bookModel.aggregate(
        [
            {
                //unwind  ashan ahwl el array le documents separate
                $unwind: "$geners"
            }
        ]
    ).toArray();
    return aggregatedBooks;
}




