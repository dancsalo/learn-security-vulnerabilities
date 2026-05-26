// FIXED: Safe expression evaluation
const express = require('express');
const app = express();

// FIXED: Use a math expression parser instead of eval()
// Libraries: math.js, expr-eval, or a custom parser
function safeEvaluate(expr) {
  // Only allow numbers and basic operators
  if (!/^[0-9+\-*/().\s]+$/.test(expr)) {
    throw new Error('Invalid expression: only numbers and +,-,*,/,() allowed');
  }
  // Use Function in a restricted scope (still not ideal, but demonstrates the whitelist concept)
  // Best: use a proper expression parser library
  return Function('"use strict"; return (' + expr + ')')();
}

app.get('/calc', (req, res) => {
  try {
    const result = safeEvaluate(req.query.expr || '0');
    res.json({ result });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// FIXED: Use a proper template engine with auto-escaping (Handlebars, EJS)
// Never use Function() or eval() for template rendering
