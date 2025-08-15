const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const dotenv = require('dotenv'); // Add dotenv

dotenv.config(); // Load .env variables

const app = express();
const PORT = 5000;

// MongoDB connection
console.log('Attempting to connect to MongoDB...');
const dbPassword = process.env.DB_PASSWORD;
const mongoUri = `mongodb+srv://msaini07091992:${dbPassword}@cluster0.dpqznlr.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;
mongoose.connect(mongoUri)
.then(() => {
  console.log('MongoDB connection established successfully.');
})
.catch((err) => {
  console.error('MongoDB connection error:', err);
});

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Forward API requests to route.js
const routes = require('./route');
app.use('/api', routes);

// Basic route
app.get('/', (req, res) => {
  res.send('Backend server is running!');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});