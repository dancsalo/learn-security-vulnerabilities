// FIXED: Verify ownership before access
app.get('/api/accounts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const account = accounts.find(a => a.id === id);
  if (!account) return res.status(404).json({ error: 'Not found' });

  // FIXED: Verify the authenticated user owns this account
  if (account.owner !== req.user.username) {
    return res.status(403).json({ error: 'Access denied: not your account' });
  }
  res.json(account);
});
