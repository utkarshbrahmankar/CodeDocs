const express = require('express');
const axios = require('axios');
const router = express.Router();
const bodyParser = require('body-parser');

const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const port = 3001;
app.use(
  cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
    credentials: true,
  })
);
// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/Pulzion', { useNewUrlParser: true, useUnifiedTopology: true });

// Define a schema and model for the data you want to store
const DataSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String
});

const User = mongoose.model('Users', DataSchema);

// API route to store data
app.post('/api/register', async (req, res) => {
  try {
    const { username, email, password } = req.body; // Receive data as object
    console.log(username, email, password); // Log to verify data
    const newUser = new User({ username, email, password }); // Create a new user
    await newUser.save(); // Save to database
    res.status(201).json({ message: 'Data stored successfully!' }); // Respond with success
  } catch (error) {
    res.status(500).json({ error: 'Error storing data', details: error }); // Handle errors
  }
});


// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
