import { Router } from 'express';
import { insertAuthors } from './author.service.js';
const router = Router();

// 2. Create an implicit collection by inserting data directly into a new collection named
// “authors”. 
router.post('/authors', async (req, res) => {
    let authorData = req.body;
    let insertAuthorsResult = await insertAuthors(authorData);
    res.json({ message: "Authors inserted successfully", insertAuthorsResult });
})
export default router;
