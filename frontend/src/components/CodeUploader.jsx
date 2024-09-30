/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import axios from "axios";

const CodeUploader = () => {
  const [codeText, setCodeText] = useState("");

  // Handle text area change
  const handleTextChange = (event) => {
    setCodeText(event.target.value);
  };

  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log("handleSubmit");

    try {
      const response = await axios.post(
        "http://localhost:3001/api/generate-docs",
        { code: codeText }, // Send codeText as the request body
        {
          headers: { "Content-Type": "application/json" }, // JSON request header
          withCredentials: true, // Include credentials
        }
      );
      console.log("Documentation generated:", response.data.message);
    } catch (error) {
      console.error("Error generating documentation:", error);
    }
  };

  return (
    <div>
      <h2 className="text-2xl text-red-500 font-bold mb-4">Paste Code to Generate Documentation</h2>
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
    </div>
  );
};

export default CodeUploader;
