// import express from 'express';
// import axios from 'axios';
// import cors from 'cors';
// import dotenv from 'dotenv';
// import multer from 'multer';  // Multer for file handling
// import fs from 'fs';
// import FormData from 'form-data';

// dotenv.config({
//   path: './env',
// });

// const app = express();
// const PORT = 3001;

// // CORS configuration
// app.use(
//   cors({
//     origin: 'http://localhost:5173',
//     credentials: true,
//   })
// );

// // Multer configuration to store uploaded files temporarily in memory
// const upload = multer({ dest: 'uploads/' });

// // Route for generating docs
// app.post('/api/generate-docs', upload.single('code'), async (req, res) => {
//     console.log("server.js hit");

//     if (!req.file) {
//         return res.status(400).json({ error: "No file uploaded" });
//     }

//     try {
//         // Create a new FormData instance to append the file data
//         const formData = new FormData();
//         formData.append('code', fs.createReadStream(req.file.path));  // Read the uploaded file

//         // Proxying the request to the Flask API
//         const response = await axios.post('http://localhost:5000/generate-docs', formData, {
//             headers: { ...formData.getHeaders() },  // Include multipart form data headers
//         });

//         // Remove the file after forwarding it
//         fs.unlinkSync(req.file.path);

//         // Send response back to the client
//         res.json(response.data);
//     } catch (error) {
//         console.error('Error forwarding request to Flask:', error.message);
//         res.status(500).json({ error: error.message });
//     }
// });

// // Start the server
// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });


import express from 'express';
import axios from 'axios';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config({
  path: './env',
});

const app = express();
const PORT = 3001;

// CORS configuration
app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  })
);

// Middleware to parse JSON bodies
app.use(express.json());  // Support JSON-encoded bodies

// Route for generating docs
app.post('/api/generate-docs', async (req, res) => {
  console.log("server.js hit");

  const codeText = req.body.code; // Get the code text from the request body

  if (!codeText) {
    return res.status(400).json({ error: "No code provided" });
  }

  try {
    // Forward the code text to the Flask API
    const response = await axios.post('http://localhost:5000/generate-docs', { code: codeText }, {
      headers: { 'Content-Type': 'application/json' },
    });

    // Send response back to the client
    res.json(response.data);
  } catch (error) {
    console.error('Error forwarding request to Flask:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
