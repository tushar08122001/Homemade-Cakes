import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Basic health check endpoint
app.get('/api/status', (req, res) => {
  res.json({ status: 'success', message: 'Backend is running correctly!' });
});

// Mock Customer Login
app.post('/api/auth/customer/login', (req, res) => {
  const { email, password } = req.body;
  if (email && password) {
    if (!email.endsWith('@gmail.com')) {
      return res.status(401).json({ status: 'error', message: 'Only @gmail.com emails are allowed for customers.' });
    }
    return res.json({ status: 'success', token: 'mock-customer-token', role: 'customer' });
  }
  return res.status(401).json({ status: 'error', message: 'Invalid credentials' });
});

// Mock Admin Login
app.post('/api/auth/admin/login', (req, res) => {
  const { email, password } = req.body;
  if (email === 'admin@rashmicakes.com' && password === 'admin123') {
    return res.json({ status: 'success', token: 'mock-admin-token', role: 'admin' });
  }
  return res.status(401).json({ status: 'error', message: 'Invalid admin credentials' });
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
