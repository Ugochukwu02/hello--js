require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Middleware: JSON parsing
app.use(express.json());

// Middleware: Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Custom Middleware: Log all requests
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
});

// GET / - Welcome endpoint
app.get('/', (req, res) => {
  res.json({ message: "My Week 2 API!" });
});

// POST /user - Create user
app.post('/user', (req, res) => {
  const { name, email } = req.body;

  // Error handling: Check for missing data
  if (!name || !email) {
    return res.status(400).json({ 
      error: 'Missing required fields: name and email' 
    });
  }

  res.json({ message: `Hello, ${name}!`, email: email });
});

// GET /user/:id - Get user profile
app.get('/user/:id', (req, res) => {
  const { id } = req.params;
  res.json({ message: `User ${id} profile` });
});

// Error handling middleware (catch-all)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

// Start the server
app.listen(port, () => {
  console.log(`Express app listening on port ${port}`);
});
