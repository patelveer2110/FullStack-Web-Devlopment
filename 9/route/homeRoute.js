import express from 'express';

const homeRoute = express.Router();

homeRoute.get('/', (req, res) => {
    res.send('Welcome to the Home Page!');
});

export default homeRoute;