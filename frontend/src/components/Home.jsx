
import React from 'react'
import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();

  const handleUploadClick = () => {
    navigate("/upload");
  };
  const handleCollaboration = () => {
    navigate("/collab");
  };
  return (

    <div>
       <section class="text-gray-600 body-font bg-black">
        <div class="container mx-auto flex px-5 py-24 items-center justify-center flex-col">
          <div class="text-center lg:w-2/3 w-full">
            <h1 class="title-font sm:text-4xl text-3xl mb-4 font-medium text-orange-600">
              AI-Powered Code Demo Documentation System
            </h1>
            <p class="mb-8 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam
              mollitia voluptate corporis sapiente iure nobis quod! Explicabo
              eius ipsum adipisci id illo enim perspiciatis ducimus inventore
              vel minima, molestiae quia dolore quae rem officiis quibusdam,
              dignissimos maxime cumque expedita laboriosam?Lorem ipsum dolor
              sit amet consectetur adipisicing elit. Autem, aliquid.
            </p>
            <div class="flex justify-center">
              <button
                onClick={handleUploadClick}
                class="inline-flex text-white bg-orange-500 border-0 py-2 px-4 focus:outline-none hover:bg-orange-700 rounded text-lg"
              >
                Generate Document
              </button>
              <button
                onClick={handleCollaboration}
                class="ml-4 inline-flex text-gray-700 bg-gray-100 border-0 py-2 px-6 focus:outline-none hover:bg-gray-200 rounded text-lg"
              >
                Code Here!
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home;
