// FIXED: All routes require authentication
const express = require('express');
const app = express();
app.use(express.json());

// Global auth middleware — NOTHING passes without valid credentials
app.use((req, res, next) => {
  const token = req.headers['authorization'];
  if (!token || !validateToken(token)) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  req.user = getUserFromToken(token);
  next();
});
