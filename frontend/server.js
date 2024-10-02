import express from 'express';
import axios from 'axios';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';  // Needed to define __dirname

dotenv.config({
  path: './env',
});

// Define __dirname manually in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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
    // Forward the code text to the Flask API and expect a file stream in response
    const response = await axios.post('http://localhost:5000/generate-docs', { code: codeText }, {
      headers: { 'Content-Type': 'application/json' },
      responseType: 'stream', // Expect a file stream in response
    });

    // Define the directory and filename for saving the file locally
    const dirPath = path.join(__dirname, 'generated_docs');
    const fileName = `documentation_${Date.now()}.md`; // Unique filename with timestamp
    const filePath = path.join(dirPath, fileName);

    // Ensure the directory exists
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }

    // Pipe the response data (the file) into a local file
    const writer = fs.createWriteStream(filePath);
    response.data.pipe(writer);

    // Listen for the end of the stream to confirm that the file was saved
    writer.on('finish', () => {
      console.log('File successfully saved:', filePath);
        
      // Respond with the path to the saved file or a success message
      res.json({ message: 'File saved successfully', filePath });
    });

    writer.on('error', (err) => {
      console.error('Error saving file:', err);
      res.status(500).json({ error: 'Error saving file' });
    });

  } catch (error) {
    console.error('Error forwarding request to Flask:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// import express from 'express';
// import axios from 'axios';
// import cors from 'cors';
// import dotenv from 'dotenv';
// import fs from 'fs';
// import path from 'path';
// import { fileURLToPath } from 'url';  // Needed to define __dirname

// dotenv.config({
//   path: './env',
// });

// // Define __dirname manually in ES modules
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const app = express();
// const PORT = 3001;

// // CORS configuration
// app.use(
//   cors({
//     origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
//     credentials: true,
//   })
// );

// // Middleware to parse JSON bodies
// app.use(express.json());  // Support JSON-encoded bodies

// // Serve the 'generated_docs' directory as static files
// app.use('/generated_docs', express.static(path.join(__dirname, 'generated_docs')));

// // Route for generating docs
// app.post('/api/generate-docs', async (req, res) => {
//   console.log("server.js hit");

//   const codeText = req.body.code; // Get the code text from the request body

//   if (!codeText) {
//     return res.status(400).json({ error: "No code provided" });
//   }

//   try {
//     // Forward the code text to the Flask API and expect a file stream in response
//     const response = await axios.post('http://localhost:5000/generate-docs', { code: codeText }, {
//       headers: { 'Content-Type': 'application/json' },
//       responseType: 'stream', // Expect a file stream in response
//     });

//     // Define the directory and filename for saving the file locally
//     const dirPath = path.join(__dirname, 'generated_docs');
//     const fileName = `documentation_${Date.now()}.md`; // Unique filename with timestamp
//     const filePath = path.join(dirPath, fileName);

//     // Ensure the directory exists
//     if (!fs.existsSync(dirPath)) {
//       fs.mkdirSync(dirPath, { recursive: true });
//     }

//     // Pipe the response data (the file) into a local file
//     const writer = fs.createWriteStream(filePath);
//     response.data.pipe(writer);

//     // Listen for the end of the stream to confirm that the file was saved
//     writer.on('finish', () => {
//       console.log('File successfully saved:', filePath);
        
//       // Respond with the path to the saved file or a success message
//       res.json({ message: 'File saved successfully', filePath });
//     });

//     writer.on('error', (err) => {
//       console.error('Error saving file:', err);
//       res.status(500).json({ error: 'Error saving file' });
//     });

//   } catch (error) {
//     console.error('Error forwarding request to Flask:', error.message);
//     res.status(500).json({ error: error.message });
//   }
// });

// // Start the server
// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });