// import React, { useState } from 'react';

// function ProjectForm() {
//   const [category, setCategory] = useState('');

//   const handleCategoryChange = (event) => {
//     setCategory(event.target.value);
//   };

//   return (
//     <div>
//       <section className="text-gray-300 bg-black body-font relative min-h-screen">
//         <div className="container px-5 py-12 mx-auto">
//           <div className="flex flex-col text-center w-full mb-10">
//             <h1 className="sm:text-4xl text-3xl font-medium title-font mb-4 text-green-600">Add New Project</h1>
//           </div>
//           <div className="lg:w-1/2 md:w-2/3 mx-auto">
//             <div className="flex flex-wrap -m-2">
//               <div className="p-2 w-full sm:w-1/2 mx-auto">
//                 <div className="relative">
//                   <label htmlFor="name" className="leading-7 text-sm text-gray-300">Project Name</label>
//                   <input
//                     type="text"
//                     id="name"
//                     name="name"
//                     className="w-full bg-gray-800 bg-opacity-50 rounded border border-gray-700 focus:border-green-500 focus:bg-gray-800 focus:ring-2 focus:ring-green-500 text-base outline-none text-gray-100 py-2 px-4 leading-8 transition-colors duration-200 ease-in-out"
//                     placeholder="Enter project name"
//                   />
//                 </div>
//               </div>
//               <div className="p-2 w-full sm:w-1/2 mx-auto">
//                 <div className="relative">
//                   <label htmlFor="category" className="leading-7 text-sm text-gray-300">Category</label>
//                   <select
//                     id="category"
//                     name="category"
//                     value={category}
//                     onChange={handleCategoryChange}
//                     className="w-full bg-gray-800 bg-opacity-50 rounded border border-gray-700 focus:border-green-500  focus:bg-gray-800  focus:ring-2 focus:ring-green-500 text-base outline-none text-gray-100 py-2 px-4 leading-8 transition-colors duration-200 ease-in-out"
//                   >
//                     <option value="" disabled>Select a category</option>
//                     <option value="web development">Web Development</option>
//                     <option value="data science">Data Science</option>
//                     <option value="mobile apps">Mobile Apps</option>
//                     <option value="machine learning">Machine Learning</option>
//                   </select>
//                 </div>
//               </div>
//               <div className="p-2 w-full">
//                 <div className="relative">
//                   <label htmlFor="message" className="leading-7 text-sm text-gray-300">Description</label>
//                   <textarea
//                     id="message"
//                     name="message"
//                     className="w-full bg-gray-800 bg-opacity-50 rounded border border-gray-700 focus:border-green-500 focus:bg-gray-800  focus:ring-2 focus:ring-green-500 h-32 text-base outline-none text-gray-100 py-2 px-4 resize-none leading-6 transition-colors duration-200 ease-in-out"
//                     placeholder="Describe the project..."
//                   ></textarea>
//                 </div>
//               </div>
//               <div className="p-2 w-full">
//                 <button className="flex mx-auto text-white bg-green-500 border-0 py-2 px-8 focus:outline-none hover:bg-green-600 rounded text-lg">
//                   Add Project
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

// export default ProjectForm;

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // For navigating to /home after submission

function ProjectForm() {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: ''
  });

  const navigate = useNavigate(); // React Router's hook for navigation

  // Handling form data change
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Submitting the form
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission behavior

    try {
      // Post form data to the backend route
      const response = await axios.post('/createNewRepo', {
        projectName: formData.name,
        description: formData.description
        // You can also pass other fields as needed
      });

      if (response.status === 200) {
        // If successfully created, navigate to the /home route
        navigate('/home');
      } else {
        alert('Error creating the project. Please try again.');
      }
    } catch (error) {
      console.error('There was an error submitting the form:', error);
      alert('Error creating the project. Please try again.');
    }
  };

  return (
    <div>
      <section className="text-gray-300 bg-black body-font relative min-h-screen">
        <div className="container px-5 py-12 mx-auto">
          <div className="flex flex-col text-center w-full mb-10">
            <h1 className="sm:text-4xl text-3xl font-medium title-font mb-4 text-green-600">Add New Project</h1>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="lg:w-1/2 md:w-2/3 mx-auto">
              <div className="flex flex-wrap -m-2">
                <div className="p-2 w-full sm:w-1/2 mx-auto">
                  <div className="relative">
                    <label htmlFor="name" className="leading-7 text-sm text-gray-300">Project Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800 bg-opacity-50 rounded border border-gray-700 focus:border-green-500 focus:bg-gray-800 focus:ring-2 focus:ring-green-500 text-base outline-none text-gray-100 py-2 px-4 leading-8 transition-colors duration-200 ease-in-out"
                      placeholder="Enter project name"
                    />
                  </div>
                </div>
                <div className="p-2 w-full sm:w-1/2 mx-auto">
                  <div className="relative">
                    <label htmlFor="category" className="leading-7 text-sm text-gray-300">Category</label>
                    <select
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800 bg-opacity-50 rounded border border-gray-700 focus:border-green-500  focus:bg-gray-800  focus:ring-2 focus:ring-green-500 text-base outline-none text-gray-100 py-2 px-4 leading-8 transition-colors duration-200 ease-in-out"
                    >
                      <option value="" disabled>Select a category</option>
                      <option value="web development">Web Development</option>
                      <option value="data science">Data Science</option>
                      <option value="mobile apps">Mobile Apps</option>
                      <option value="machine learning">Machine Learning</option>
                    </select>
                  </div>
                </div>
                <div className="p-2 w-full">
                  <div className="relative">
                    <label htmlFor="description" className="leading-7 text-sm text-gray-300">Description</label>
                    <textarea
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800 bg-opacity-50 rounded border border-gray-700 focus:border-green-500 focus:bg-gray-800  focus:ring-2 focus:ring-green-500 h-32 text-base outline-none text-gray-100 py-2 px-4 resize-none leading-6 transition-colors duration-200 ease-in-out"
                      placeholder="Describe the project..."
                    ></textarea>
                  </div>
                </div>
                <div className="p-2 w-full">
                  <button className="flex mx-auto text-white bg-green-500 border-0 py-2 px-8 focus:outline-none hover:bg-green-600 rounded text-lg">
                    Add Project
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

export default ProjectForm;
