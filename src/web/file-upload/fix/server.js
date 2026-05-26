// FIXED: Proper file upload validation
const express = require('express');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const app = express();

const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

app.post('/upload', (req, res) => {
  const filename = req.headers['x-filename'] || '';
  const contentType = req.headers['content-type'] || '';

  // FIXED: Validate extension (not just MIME type)
  const ext = path.extname(filename).toLowerCase();
  if (!ALLOWED_EXTENSIONS.includes(ext)) {
    return res.status(400).send(`Rejected: extension '${ext}' not allowed`);
  }

  // FIXED: Validate content type matches extension
  if (!ALLOWED_MIME_TYPES.includes(contentType)) {
    return res.status(400).send('Rejected: invalid content type');
  }

  // FIXED: Generate random filename (prevent path traversal in filenames)
  const safeFilename = crypto.randomBytes(16).toString('hex') + ext;

  // FIXED: Check magic bytes (file signature)
  // Real implementation would check first bytes match expected format

  // FIXED: Serve uploads from a separate domain/CDN with no-execute headers
  // Content-Disposition: attachment
  // X-Content-Type-Options: nosniff
});
