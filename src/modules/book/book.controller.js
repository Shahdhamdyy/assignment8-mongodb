import { Router } from 'express';
import {
    createCollection, createBooksTitleIndex,
    insertOneBook, insertMultipleBooks, updateBookYear,
    findBookByTitle, findBooksByYearRange, findBooksByGenre,
    findBooksWithSkipLimit, findBooksByYearTypeInteger,
    findBooksExcludingGenres, deleteBooksBeforeYear, aggregate1, aggregate2, aggregate3
} from './book.service.js';
const router = Router();
//1. Create an explicit collection named “books” with a validation rule to ensure that each
// document has a non-empty “title” field. 
router.post('/createCollection', async (req, res) => {
    let createBooksCollection = await createCollection()
    res.json({ message: "Books collection created with validation rule", createBooksCollection });
})
// 4. Create an index on the books collection for the title field. (0.5 Grade)
router.post('/index', async (req, res) => {
    let createTitleIndex = await createBooksTitleIndex();
    res.json({ message: "Index on books title created", createTitleIndex });
})

// 5.Insert one document into the books collection. (0.5 Grade)
router.post('/insertOneBook', async (req, res) => {
    let bookData = req.body;
    let insertBookResult = await insertOneBook(bookData);
    res.json({ message: "Book inserted successfully", insertBookResult });
})


// 6. Insert multiple documents into the books collection with at least three records. (0.5 Grade)
router.post('/insertMultipleBooks', async (req, res) => {
    let booksData = req.body;
    let insertBooksResult = await insertMultipleBooks(booksData);
    res.json({ message: "Multiple books inserted successfully", insertBooksResult });
})

// 8. Update the book with title “Future” change the year to be 2022. (0.5 Grade)
router.patch('/updateBook/:title', async (req, res) => {
    let title = req.params.title;
    let newYear = req.body.year;
    let updateResult = await updateBookYear(title, newYear);

    res.json({ message: "Book year updated successfully", updateResult });
});

// 9. Find a Book with title “Brave New World”
router.get('/FindBookWithTitle', async (req, res) => {
    let title = req.query.title;
    let book = await findBookByTitle(title);
    res.json({ message: "Book found", book });
});

// 10. Find all books published between 1990 and 2010. (0.5 Grade)
router.get('/findBooksByYearRange', async (req, res) => {
    let fromYear = parseInt(req.query.from);
    let toYear = parseInt(req.query.to);
    let books = await findBooksByYearRange(fromYear, toYear);
    res.json({ message: `Books published between ${fromYear} and ${toYear}`, books });

})
// 11. Find books where the genre includes "Science Fiction"
router.get('/findBooksByGenre', async (req, res) => {
    let genre = req.query.genre;
    let books = await findBooksByGenre(genre);
    res.json({ message: `Books with genre ${genre}`, books });
})


// 12. Skip the first two books, limit the results to the next three, sorted by year in descending
// order.
router.get('/skip-limit', async (req, res) => {
    let skipCount = parseInt(req.query.skipCount) || 2
    let limitCount = parseInt(req.query.limitCount) || 3

    let books = await findBooksWithSkipLimit(skipCount, limitCount);
    res.json({
        message: `Books skipped ${skipCount}, limited to ${limitCount}, sorted by year descending`,
        books
    });
});

// 13. Find books where the year field stored as an integer. (0.5 Grade)
router.get('/year-integer', async (req, res) => {
    let books = await findBooksByYearTypeInteger();
    res.json({ message: "Books where year field is stored as an integer", books });
});


// 14. Find all books where the genres field does not include any of the genres "Horror" or
// "Science Fiction". 
router.get('/exclude-genres', async (req, res) => {
    //amlna split 3ashan a5od kaza genre mn query param akhleha []
    let genresToExclude = req.query.genres.split(',')
    let books = await findBooksExcludingGenres(genresToExclude);
    //join 3ashan a3mel string mn el array w a3rf a3rdha fl json
    res.json({ message: `Books excluding genres: ${genresToExclude.join(', ')}`, books });
});
// 15.Delete all books published before 2000.
router.delete('/before-year', async (req, res) => {
    let year = parseInt(req.query.year);
    let deleteResult = await deleteBooksBeforeYear(year);
    res.json({ message: `Books published before ${year} deleted`, deleteResult });
});



// 16. Using aggregation Functions, Filter books published after 2000 and sort them by year
// descending. 
router.get('/aggregate1', async (req, res) => {
    let aggregatedBooks = await aggregate1();
    res.json({ message: "Books published after 2000 sorted by year descending", aggregatedBooks });
});

// 17. Using aggregation functions, Find all books published after the year 2000. For each
// matching book, show only the title, author, and year fields.
router.get('/aggregate2', async (req, res) => {
    let aggregatedBooks = await aggregate2();
    res.json({ message: "Books published after 2000 with title, author, and year fields", aggregatedBooks });
});


// 18. Using aggregation functions,break an array of genres into separate documents. (0.5 Grade)
router.get('/aggregate3', async (req, res) => {
    let aggregatedBooks = await aggregate3();
    res.json({ message: "Books with genres broken into separate documents", aggregatedBooks });
});




export default router;
