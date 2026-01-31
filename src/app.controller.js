import express from 'express';
import { databaseConnection } from './database/connection.js';
import bookRouter from './modules/book/book.controller.js';
import authorRouter from './modules/author/author.controller.js';
import logRouter from './modules/logs/log.controller.js';
export const bootstrap = async (req, res) => {
    const app = express();
    app.use(express.json());

    await databaseConnection()
    app.use('/collection/books', bookRouter);
    app.use('/collection/author', authorRouter);
    app.use('/collection/logs', logRouter);
    app.use((error, req, res, next) => {
        res.json({ message: error.message });
    });

    app.listen(3000, () => {
        console.log("Server is running on port 3000");
    })
}