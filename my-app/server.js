// 1. Change your imports to look like this 👇
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors({
  origin: 'http://localhost:5173', // Vite's origin
  credentials: true
}));

app.use(express.json());

const MOCK_USER = {
  email: 'user@example.com',
  password: 'password123' 
};

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Please enter all fields' });
  }

  if (email === MOCK_USER.email && password === MOCK_USER.password) {
    return res.status(200).json({ 
      message: 'Login successful!',
      token: 'dummy-jwt-token-abcdef123456' 
    });
  } else {
    return res.status(401).json({ message: 'Invalid email or password' });
  }
});

app.listen(5000, '127.0.0.1', () => {
  console.log('Server running explicitly on http://127.0.0.1:5000');
});
