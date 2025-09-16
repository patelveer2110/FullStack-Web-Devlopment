import express from 'express';
import cors from 'cors';


const app = express();
const PORT = 3000;
 app.use(cors());
// Helper function to validate inputs
const validateNumbers = (req, res, next) => {
  const { num1, num2 } = req.query;

  const isValidNumber = (val) => {
    // Must not contain alphabets
    if (/[a-zA-Z]/.test(val)) return false;
    // Must be a valid number
    return !isNaN(val) && val.trim() !== '';
  };

  if (!isValidNumber(num1) || !isValidNumber(num2)) {
    return res.status(400).json({ error: 'Invalid input. Please enter valid numbers.' });
  }

  req.num1 = Number(num1);
  req.num2 = Number(num2);
  next();
};


app.get('/add', validateNumbers, (req, res) => {
  const result = req.num1 + req.num2;
  res.json({ result });
});

app.get('/subtract', validateNumbers, (req, res) => {
  const result = req.num1 - req.num2;
  res.json({ result });
});

app.get('/multiply', validateNumbers, (req, res) => {
  const result = req.num1 * req.num2;
  res.json({ result });
});

app.get('/divide', validateNumbers, (req, res) => {
  if (req.num2 === 0) {
    return res.status(400).json({ error: 'Cannot divide by zero' });
  }
  const result = req.num1 / req.num2;
  res.json({ result });
});

app.listen(PORT, () => {
  console.log(`The Server is running on http://localhost:${PORT}`);
});

export default app;
