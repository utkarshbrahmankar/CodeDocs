
const express = require('express');
const axios = require('axios');
const cors = require('cors');
const dotenv = require('dotenv');


dotenv.config({
  path: './env',
});
const app = express();
const PORT = 3001;

app.use(
  cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
    credentials: true,
  })
);

app.use(express.json()); 

// Route for generating docs
app.post('/api/generate-docs', async (req, res) => {
  console.log("server.js hit");

  const codeText = req.body.code; // Get the code text from the request body

  if (!codeText) {
    return res.status(400).json({ error: "No code provided" });
  }

  try {
    // Forward the code text to the Flask API and expect a file stream in response
    const response = await axios.post('http://localhost:5000/generate-docs', { code: codeText }, {
      headers: { 'Content-Type': 'application/json' },
    });

    // Define the directory and filename for saving the file locally
    if (response.data && response.data.documentation) {
      // console.log(response.data.documentation)
      res.json({ documentation: response.data.documentation });
    } else {
      res.status(500).json({ error: "Failed to get documentation" });
    }

  } catch (error) {
    console.error('Error forwarding request to Flask:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});