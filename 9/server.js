import express from 'express';
import homeRoute from './route/homeRoute.js';

const app = express();
const PORT = process.env.PORT || 3000;
app.get('/', homeRoute);
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
export default app;