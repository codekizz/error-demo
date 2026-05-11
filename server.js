const express = require('express');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const port = 3000;

app.use(express.json());

// Success route
app.get('/success', (req, res) => {
  res.json({
    success: true,
    message: 'Route works properly'
  });
});

// Error route
app.get('/error', (req, res, next) => {
  const err = new Error('Something went wrong');
  err.status = 500;
  next(err);
});

// Validation example
app.get('/users/:id', (req, res, next) => {
  const id = req.params.id;

  if (isNaN(id)) {
    const err = new Error('User ID must be a number');
    err.status = 400;
    return next(err);
  }

  res.json({
    success: true,
    userId: id
  });
});

// 404 fallback
app.use((req, res, next) => {
  const err = new Error('Page Not Found');
  err.status = 404;
  next(err);
});

// Error middleware
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});