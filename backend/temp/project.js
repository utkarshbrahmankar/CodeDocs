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
const projectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  category: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: false
  },
  
  pages: [
    {
      type: String
    }
  ]
});

const Project = mongoose.model('Project', projectSchema);
module.exports = { Project };

// API route to store data

app.post('/api/createNewRepo', async (req, res) => {
 
  try {
      // Check if a project with the same name already exists
      const { name, category, description } = req.body;
      console.log(name,category,description);

      let existingProject = await Project.findOne({ name: name });
      if (existingProject) {
          return res.status(400).json({ message: 'Project already exists with the same name' });
      }
      // Create a new project and save it to the database
      const newProject = new Project({
          name: name,
          category,
          description,
          pages: []
      });

      await newProject.save(); // Save the project to the MongoDB collection

      res.status(200).json({ message: 'Project created successfully', data: newProject });
  } catch (error) {
      res.status(500).json({ message: 'Error creating project', error: error.message });
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
