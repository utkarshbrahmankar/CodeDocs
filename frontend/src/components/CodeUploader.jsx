// /* eslint-disable no-unused-vars */
// //CodeUploader.jsx
// import React, { useState } from "react";
// import axios from "axios";
// import DocDisplay from "./DocDisplay";
// import { useNavigate } from "react-router-dom";
// import MarkdownDisplay from "./MarkdownDisplay";
// const CodeUploader = () => {
//   const [codeText, setCodeText] = useState("");
//   const [filePath, setFilePath] = useState('');
//   // Handle text area change
//   const handleTextChange = (event) => {
//     setCodeText(event.target.value);
//   };

//   // Handle form submission
//   // const handleSubmit = async (event) => {
//   //   event.preventDefault();
//   //   console.log("handleSubmit");

//   //   try {
//   //     const response = await axios.post(
//   //       "http://localhost:3001/api/generate-docs",
//   //       { code: codeText }, // Send codeText as the request body
//   //       {
//   //         headers: { "Content-Type": "application/json" }, // JSON request header
//   //         withCredentials: true, // Include credentials
//   //       }
//   //     );
//   //     console.log("Documentation generated:", response.data.message);
//   //     callDoc(response.data.filePath);
//   //   } catch (error) {
//   //     console.error("Error generating documentation:", error);
//   //   }
//   // };
//   const navigate = useNavigate();
//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     console.log("handleSubmit");

//     // Initialize navigate hook

//     try {
//       const response = await axios.post(
//         "http://localhost:3001/api/generate-docs",
//         { code: codeText }, // Send codeText as the request body
//         {
//           headers: { "Content-Type": "application/json" }, // JSON request header
//           withCredentials: true, // Include credentials
//         }
//       );

//       console.log("Documentation generated:", response.data.message);
//       setFilePath(response.data.filePath);
//     } catch (error) {
//       console.error("Error generating documentation:", error);
//     }
//   };

//   return (
//     <div>
//       <h2 className="text-2xl text-red-500 font-bold mb-4">
//         Paste Code to Generate Documentation
//       </h2>
//       <form onSubmit={handleSubmit}>
//         <textarea
//           rows="10"
//           cols="50"
//           value={codeText}
//           onChange={handleTextChange}
//           placeholder="Paste your code here..."
//         />
//         <br />
//         <button type="submit">Generate Docs</button>
//       </form>
//       {filePath ? (
//         <MarkdownDisplay filePath={filePath} />
//       ) : (
//         <p>Click the button to generate documentation.</p>
//       )}
//     </div>
//   );
// };

// export default CodeUploader;
/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import axios from "axios";
import MarkdownDisplay from "./MarkdownDisplay";

const CodeUploader = () => {
  const [codeText, setCodeText] = useState("");
  const [filePath, setFilePath] = useState("");

  // Handle textarea change
  const handleTextChange = (event) => {
    setCodeText(event.target.value);
    setSelectedFile(null); // Clear any selected file when text is entered
  };

  // Handle file selection
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setIsUploading(true);
      const reader = new FileReader();
      reader.onload = (e) => {
        setCodeText(e.target.result);
        setSelectedFile(file);
        setIsUploading(false);
      };
      reader.onerror = (e) => {
        console.error('Error reading file:', e);
        setIsUploading(false);
      };
      reader.readAsText(file);
    }
  };

  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log('handleSubmit');

    try {
      const payload = { code: codeText };
      const headers = { 'Content-Type': 'application/json' };

      // If a file was uploaded, you might want to handle it differently
      // For this example, we're sending the code as text
      const response = await axios.post(
        'http://localhost:3001/api/generate-docs',
        payload,
        {
          headers,
          withCredentials: true,
        }
      );

      console.log("Documentation generated:", response.data.message);
      const fullPath = response.data.filePath; // e.g., C:\Users\padol\OneDrive\Desktop\Pulzion Git Repo\frontend\generated_docs\documentation_1727729470631.md
      const fileName = fullPath.split("\\").pop(); // Use '\\' for Windows paths
      setFilePath(`http://localhost:3001/generated_docs/${fileName}`);
    } catch (error) {
      console.error('Error generating documentation:', error);
      alert('Failed to generate documentation. Please try again.');
    }
  };

  return (
    <div>
      <h2 className="text-2xl text-red-500 font-bold mb-4">
        Paste Code to Generate Documentation
      </h2>
      <form onSubmit={handleSubmit}>
        <textarea
          rows="10"
          cols="50"
          value={codeText}
          onChange={handleTextChange}
          placeholder="Paste your code here..."
        />
        <br />
        <button type="submit">Generate Docs</button>
      </form>
      {filePath ? (
        <MarkdownDisplay filePath={filePath} />
      ) : (
        <p>Click the button to generate documentation.</p>
      )}
    </div>
  );
}

export default CodeUploader;
