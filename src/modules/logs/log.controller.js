import { Router } from 'express';
import { createCappedLogsCollection, insertLog, aggregate4 } from './log.service.js';

const router = Router();



// 3. Create a capped collection named “logs” with a size limit of 1MB. (0.5 Grade)
router.post('/capped', async (req, res) => {
    let createLogsCollection = await createCappedLogsCollection();
    res.json({ message: "Capped logs collection created" });
})

//7. Insert a new log into the logs collection. (0.5 Grade)
router.post('/newLog', async (req, res) => {
    let logData = req.body;
    let insertLogResult = await insertLog(logData);
    res.json({ message: "Log inserted successfully", insertLogResult });
})

// 19. Using aggregation functions, Join the books collection with the logs collection. 
router.get('/aggregate4', async (req, res) => {
    let aggregatedLogs = await aggregate4();
    res.json({ message: "Logs joined with books collection", aggregatedLogs });
});
export default router;