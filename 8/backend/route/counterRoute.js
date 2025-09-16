import express from 'express';
import fs from 'fs';
import path from 'path';

const counterRoute = express.Router();
const filePath = path.join(process.cwd(), 'counter.json');

// Helper: read count from file
function readCounter() {
    try {
        if (fs.existsSync(filePath)) {
            const data = fs.readFileSync(filePath, 'utf-8');
            return JSON.parse(data);
        } else {
            return { count: 0 };
        }
    } catch (err) {
        console.error('Error reading counter file:', err);
        return { count: 0 };
    }
}

// Helper: write count to file
function writeCounter(data) {
    try {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    } catch (err) {
        console.error('Error writing counter file:', err);
    }
}

// GET: return current count
counterRoute.get('/', (req, res) => {
    const counterData = readCounter();
    res.json(counterData);
});

// POST: update count
counterRoute.post('/update', (req, res) => {
    const { count } = req.body;
    if (typeof count === 'number') {
        const counterData = { count };
        writeCounter(counterData);
        res.json(counterData);
    } else {
        res.status(400).json({ error: 'Invalid count value' });
    }
});

export default counterRoute;
