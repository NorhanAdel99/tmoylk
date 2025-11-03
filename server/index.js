require('dotenv').config();  // Load environment variables from .env file
const express = require('express');
const compression = require('compression');
const app = express();

app.use(compression());

app.all('*', (req, res) => {
  res.send('Hello, world!');
});

// Use process.env.PORT with dotenv
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
