import express from 'express';
import cors from 'cors';
import multer from 'multer';
const app = express();
const PORT = 5000;
 

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });


app.post('/upload', upload.single('resume'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' });
    }
    console.log(req.file);
    
    res.status(200).json({ message: 'File uploaded successfully' });
});

app.get('/', (req, res) => {
    res.send('Hello World!');
});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});