// FIXED: Minimal responses, no debug endpoints
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ error: 'Not found' }); // No internal details!
  }
  // FIXED: Only return non-sensitive fields
  res.json({ id: user.id, username: user.username, email: user.email });
});

// FIXED: No debug endpoints in production
// Use: if (process.env.NODE_ENV === 'development') { app.get('/debug/...') }

// FIXED: Generic error handler
app.use((err, req, res, next) => {
  console.error(err.stack); // Log internally
  res.status(500).json({ error: 'Internal server error' }); // Generic to client
});
