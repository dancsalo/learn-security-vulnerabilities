const express = require('express');
const app = express();
const PORT = process.env.PORT || 3001;

// FIXED: Escape HTML entities before reflecting user input
function escapeHtml(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return text.replace(/[&<>"']/g, (c) => map[c]);
}

app.get('/', (req, res) => {
  const search = escapeHtml(req.query.q || '');
  res.send(`
    <html>
      <head><title>Search</title></head>
      <body>
        <h1>Product Search</h1>
        <form method="GET">
          <input name="q" value="${search}" placeholder="Search products..." />
          <button type="submit">Search</button>
        </form>
        <div id="results">
          <p>You searched for: ${search}</p>
          <p>No results found.</p>
        </div>
      </body>
    </html>
  `);
});

const comments = [];
app.use(express.urlencoded({ extended: true }));

app.get('/comments', (req, res) => {
  // FIXED: Escape all user-provided content
  const commentHtml = comments.map(c =>
    `<div class="comment"><b>${escapeHtml(c.name)}</b>: ${escapeHtml(c.text)}</div>`
  ).join('');
  res.send(`
    <html><body>
      <h1>Comments</h1>
      ${commentHtml}
      <form method="POST" action="/comments">
        <input name="name" placeholder="Name" />
        <textarea name="text" placeholder="Comment"></textarea>
        <button type="submit">Post</button>
      </form>
    </body></html>
  `);
});

app.post('/comments', (req, res) => {
  comments.push({ name: req.body.name, text: req.body.text });
  res.redirect('/comments');
});

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`listening on http://127.0.0.1:${server.address().port}`);
});
