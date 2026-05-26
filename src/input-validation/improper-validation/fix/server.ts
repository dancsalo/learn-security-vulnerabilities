// FIXED: Proper input validation
app.post('/order', (req, res) => {
  const { item, quantity, email } = req.body;

  // FIXED: Validate all inputs
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 999) {
    return res.status(400).json({ error: 'Quantity must be between 1 and 999' });
  }
  if (!['widgets', 'gadgets'].includes(item)) {
    return res.status(400).json({ error: 'Invalid item' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }
  // Proceed safely...
});
