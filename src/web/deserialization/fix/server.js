// FIXED: Safe deserialization
const express = require('express');
const app = express();
app.use(express.json());

// FIXED: Use JSON.parse with a schema validator — never eval/Function
const Joi = require('joi'); // or use zod, ajv, etc.

const profileSchema = {
  username: (v) => typeof v === 'string' && v.length < 50,
  role: (v) => ['user', 'admin', 'moderator'].includes(v),
};

function safeDeserialize(data) {
  // Only parse plain JSON (no function revival, no eval)
  const obj = JSON.parse(data);

  // Validate against schema
  for (const [key, validator] of Object.entries(profileSchema)) {
    if (obj[key] !== undefined && !validator(obj[key])) {
      throw new Error(`Invalid value for field: ${key}`);
    }
  }

  // Strip any unexpected fields
  return {
    username: obj.username,
    role: obj.role,
  };
}

app.post('/profile', (req, res) => {
  try {
    const profile = safeDeserialize(req.body.data);
    res.json({ message: 'Profile updated', profile });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});
