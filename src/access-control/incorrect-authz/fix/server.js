// FIXED: Role derived from server-side session, not client headers
const jwt = require('jsonwebtoken'); // Use signed tokens

app.use((req, res, next) => {
  const token = req.headers['authorization']?.replace('Bearer ', '');
  try {
    // Role comes from a SIGNED token that the client cannot forge
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch(e) {
    res.status(401).json({ error: 'Invalid token' });
  }
});
