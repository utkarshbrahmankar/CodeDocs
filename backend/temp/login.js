const express = require('express');
const bcrypt = require('bcryptjs'); // for password hashing
const axios = require('axios');
const router = express.Router();
const jwt = require('jsonwebtoken'); // for generating tokens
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
    password: String
});

const User = mongoose.model('Users', DataSchema);

// API route for login
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        // Find the user by username
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ message: 'User not found' });
        }

        // Compare the plain text password with the hashed password in the database
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Create a token (JWT)
        const token = jwt.sign(
            { userId: user._id },
            'secret_key', // Replace with a secure key
            { expiresIn: '1h' }
        );

        res.status(200).json({ token });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Something went wrong' });
    }
});



// Start the server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
