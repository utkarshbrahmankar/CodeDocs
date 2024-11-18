import React, { useState, useEffect } from "react";
import axios from "axios";
import MarkdownDisplay from "./MarkdownDisplay"; 
import { useParams } from "react-router-dom";

function Project() {
  const [currentStep, setCurrentStep] = useState(1);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newStepTitle, setNewStepTitle] = useState("");
  const [pages, setPages] = useState([]);
  const [mdContent, setMdContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { repo_id } = useParams();

  const handleMarkdownChange = (e) => {
    setMdContent(e.target.value);
  };

  const handleAddStep = async () => {
    if (newStepTitle.trim()) {
      try {
        setShowAddForm(false); 
        
        const response = await axios.post('http://localhost:3001/api/project/addFile', {
          projectId: repo_id,
          filePath: newStepTitle
        }, {
          withCredentials: true,
        });
        setPages([...pages, newStepTitle]);
        setNewStepTitle(""); 
        
        alert('Data stored successfully!');
      } catch (error) {
        console.error('Error storing data:', error);
        alert('Failed to store data');
      }
      
    }
  };

  const handleNext = () => {
    if (currentStep < pages.length) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  useEffect(() => {
    const fetchPages = async () => {
      setLoading(true);
      try {
        const response = await axios.post("http://localhost:3001/api/retrive/listpages", {
          repo_id: repo_id,  
        }, {
          withCredentials: true,
        });
        setPages(response.data.pages);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPages();
  }, [repo_id]);

  useEffect(() => {
    const fetchMdContent = async () => {
      if (pages.length > 0) {
        try {
          const response = await axios.post("http://localhost:3001/api/project/getFileContent", 
            { 
              projectId: repo_id, 
              filePath: pages[currentStep - 1] 
            },  
            { withCredentials: true }
          );
          console.log(response.data.content)
          setMdContent(response.data.content);
        } catch (error) {
          setError(error.message);
        }
      }
    };
    fetchMdContent();
  }, [currentStep, pages, repo_id]);

  const updatePage = async () => {
    console.log("hit")
      try {
        const response = await axios.put("http://localhost:3001/api/project/updateFile", 
          { 
            projectId: repo_id, 
            filePath: pages[currentStep - 1],
            content: mdContent 
          },  
          { withCredentials: true }
        );
        alert('Data stored successfully!');
      } catch (error) {
        console.log('errorhit')
        setError(error.message);
      }
    
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([mdContent], { type: "text/markdown" });
    element.href = URL.createObjectURL(file);
    element.download = `${pages[currentStep - 1]}.md`;
    document.body.appendChild(element); // Required for Firefox
    element.click();
    document.body.removeChild(element);
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">Error: {error}</p>;

  return (
    <div className="flex min-h-screen bg-slate-900">
      {/* Sidebar */}
      <aside className="w-64 h-screen fixed top-0 left-0 bg-slate-950 border-r-4 border-slate-800 shadow-lg p-4 overflow-y-auto flex flex-col justify-between">
        <div className="mt-2"> 
          <h1 className="text-green-600 text-2xl text-center font-bold bg-slate-900 p-2 mb-6">Project Name</h1>
          <ul className="space-y-2">
            {pages.map((step, index) => (
              <li
                key={index}
                className={`cursor-pointer p-2 rounded ${
                  currentStep === index + 1
                    ? "border-l-4 border-green-600 text-green-600 font-bold bg-green-50"
                    : "text-gray-400"
                }`}
                onClick={() => setCurrentStep(index + 1)}
              >
                {index + 1}. {step}
              </li>
            ))}
          </ul>
          
        
        </div>

        {/* Author and Last Updated Section */}
        <div className="mt-0 text-gray-800">
            {/* Add More Button/Form - Positioned Above Author Section */}
            <div className="mt-4">
            { showAddForm ? (
                <div className="flex flex-col items-center px-6 py-2">
                  <input
                    type="text"
                    value={newStepTitle}
                    onChange={(e) => setNewStepTitle(e.target.value)}
                    placeholder="Enter new page name"
                    className="p-2 border border-gray-300 rounded mb-2 w-full"
                  />
                  <button
                    onClick={handleAddStep}
                    className="px-4 py-2 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 focus:outline-none"
                  >
                    Add Page
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAddForm(true)}
                  className="flex mb-4 items-center px-2 py-2 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-600 transition duration-200"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  Add More
                </button>
              )
            }
          </div>
          
          <div className="flex items-center mb-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="green"
              className="w-5 h-5 mr-2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 9V5.25a3.75 3.75 0 00-7.5 0V9M6 11.25V19.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 19.5v-8.25M9.75 14.25h4.5"
              />
            </svg>
            <span className="text-sm text-green-600">Written by John Doe</span>
          </div>

          <div className="flex items-center mt-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="green"
              className="w-5 h-5 mr-2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 3v1.5m7.5-1.5V4.5m-7.5 0h7.5m-7.5 0H5.25A2.25 2.25 0 003 6.75v12A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75v-12A2.25 2.25 0 0018.75 4.5h-2.25m-7.5 0V3m7.5 9H9"
              />
            </svg>
            <span className="text-sm text-green-600">Last updated: Oct 2, 2024</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1 flex flex-col p-8 border-l-4 border-slate-800 overflow-y-auto relative">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl text-green-500 font-bold">
            {currentStep}. {pages[currentStep - 1]}
          </h1>
         
         <div className="flex space-x-4"> 
          <button
            className="flex items-center px-4 py-2 bg-red-600 text-white rounded-full shadow-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-600 transition duration-200"
          >
            Delete File
          </button>
          <button
            onClick={updatePage}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 transition duration-200"
          >
            Update File
          </button>
          
          </div>
         
        </div>
        
        {/* Editor and Preview */}
        <div className="flex-1 flex space-x-4">
          {/* Markdown Editor */}
          <div className="w-1/2 h-full flex flex-col">
            <textarea
              value={mdContent}
              onChange={handleMarkdownChange}
              className="flex-1 p-4 border-2 border-gray-600 rounded-md resize-none bg-slate-800 text-white" placeholder="Write your markdown here..."
            />
          </div>

          {/* Markdown Preview */}
       <div className="w-1/2 h-full p-4 border-2 border-gray-600 bg-slate-800 rounded-md flex flex-col overflow-y-auto overflow-x-hidden break-all">
  <MarkdownDisplay mdcontent={mdContent} />
</div>

        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          {currentStep > 1 && (
            <button className="px-4 py-2 rounded bg-gray-300 text-gray-800" onClick={handleBack}>
              Back
            </button>
          )}
          {currentStep < pages.length && (
            <button className="px-4 py-2 rounded bg-green-600 text-white" onClick={handleNext}>
              Next
            </button>
          )}
        </div>

        {/* Download Markdown Button */}
        {/* <button
          onClick={handleDownload}
          className="absolute bottom-8 right-40 flex items-center px-4 py-2 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 transition duration-200"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 12l5 5m0 0l5-5m-5 5V4"
            />
          </svg>
          Download Markdown
        </button> */}
      </main>
    </div>
  );
}

export default Project;
