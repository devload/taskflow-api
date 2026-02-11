import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { getUser, createUser } from '../store.js';

const router = Router();

function generateToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  );
}

function sanitizeUser(user) {
  const { password, ...rest } = user;
  return rest;
}

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const user = getUser(email);
  if (!user || user.password !== password) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const token = generateToken(user);
  res.json({ token, user: sanitizeUser(user) });
});

router.post('/register', (req, res) => {
  const { email, password, name } = req.body;
  if (!email || !password || !name) {
    return res.status(400).json({ error: 'Email, password, and name are required' });
  }

  const user = createUser({ email, password, name, role: 'member' });
  if (!user) {
    return res.status(409).json({ error: 'Email already registered' });
  }

  const token = generateToken(user);
  res.status(201).json({ token, user: sanitizeUser(user) });
});

export default router;
