// FIXED: Verify ownership
app.get('/files/:user/:filename', authenticate, (req, res) => {
  const path = `${req.params.user}/${req.params.filename}`;
  const file = files[path];
  if (!file) return res.status(404).json({ error: 'Not found' });

  // FIXED: Check ownership
  if (file.owner !== req.user.username && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied: not your file' });
  }
  res.json({ path, content: file.content });
});
