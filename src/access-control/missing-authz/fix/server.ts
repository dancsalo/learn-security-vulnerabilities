// FIXED: Authorization middleware
function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden: insufficient privileges' });
    }
    next();
  };
}

// FIXED: Admin endpoints require admin role
app.delete('/admin/users/:id', authenticate, authorize('admin'), (req, res) => {
  // Only reaches here if user has admin role
});

app.post('/admin/settings', authenticate, authorize('admin'), (req, res) => {
  // Protected by role check
});
