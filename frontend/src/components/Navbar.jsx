/* eslint-disable no-unused-vars */
import React from 'react'
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate("/login");
  };
  return (
    <div>
      <header className="text-gray-600 body-font bg-black px-4 sm:px-20 py-2">
        <div className="container mx-auto flex flex-wrap p-5 items-center justify-between">
          <a className="flex title-font font-medium items-center text-gray-900">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              className="w-10 h-10 text-white p-2 bg-green-600 rounded-full"
              viewBox="0 0 24 24"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
            </svg>
            <span className="ml-3 text-3xl text-green-600">CodeDocs</span>
          </a>
          <button onClick={handleLoginClick} className="inline-flex items-center bg-green-600 py-2 px-3 focus:outline-none hover:bg-gray-900 rounded text-white border-black border-2">
            Login
          </button>
        </div>
      </header>
    </div>
  )
}

export default Navbar
