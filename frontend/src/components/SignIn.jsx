import React from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function SignIn() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLoginClick = () => {
    
  };

  const handleRegisterClick = () => {
    navigate("/register");
  };
  
  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <div className="w-full max-w-md p-8 space-y-6 bg-gray-800 border-gray-500 rounded-md shadow-lg">
        <h2 className="text-2xl font-bold text-center  text-green-500">Sign in to your account</h2>

        <form className="mt-8 space-y-6" method="post">
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label htmlFor="email-address" className="sr-only">
                Email address
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
                placeholder="Email address"
              />
            </div>

            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
                placeholder="Password"
              />
            </div>
          </div>

          {/* <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-300">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <a href="#" className="font-medium text-green-600 hover:text-green-500">
                Forgot password?
              </a>
            </div>
          </div> */}

          <div className="flex items-center justify-between">
           
            <button 
              type="submit"
              onClick={handleLoginClick}
              className="w-1/3 px-auto flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              Sign in
            </button>
            <div className="text-sm text-green-400">
              Don't have an account? &nbsp;
            <button onClick={handleRegisterClick} href="#" className="font-medium text-lg text-green-600 hover:text-green-500">
                 Register
              </button>
              
            </div>
            
          </div>
        </form>
      

        {/* <div className="mt-6">
          <p className="text-center text-sm text-gray-300">Or continue with</p>
          <div className="mt-2 flex justify-center space-x-4">
            <button className="flex items-center justify-center w-full py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
             
              Google
            </button>
            <button className="flex items-center justify-center w-full py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
              <img
                src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png"
                alt="GitHub"
                className="w-5 h-5 mr-2"
              />
              GitHub
            </button>
          </div>
        </div> */}
      </div>
    </div>
  );
}

export default SignIn;

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const LoginForm = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [errorMessage, setErrorMessage] = useState("");
//   const navigate = useNavigate();

//   const handleLoginClick = async (e) => {
//     e.preventDefault();

//     try {
//       const response = await fetch("/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ email, password }),
//       });
//       console.log(data)
//       const data = await response.json();

//       if (response.ok) {
//         // Successful login, you can redirect to another page or store the token
//         navigate("/dashboard"); // Replace with your desired route after login
//       } else {
//         // Display error message
//         setErrorMessage(data.message || "Login failed");
//       }
//     } catch (error) {
//       console.error("Error logging in:", error);
//       setErrorMessage("Something went wrong. Please try again.");
//     }
//   };

//   const handleRegisterClick = (e) => {
//     e.preventDefault();
//     navigate("/register"); // Navigate to register page
//   };

//   return (
//     <form className="mt-8 space-y-6" method="post" onSubmit={handleLoginClick}>
//       <div className="rounded-md shadow-sm space-y-4">
//         <div>
//           <label htmlFor="email-address" className="sr-only">
//             Email address
//           </label>
//           <input
//             id="email-address"
//             name="email"
//             type="email"
//             autoComplete="email"
//             required
//             className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
//             placeholder="Email address"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//         </div>

//         <div>
//           <label htmlFor="password" className="sr-only">
//             Password
//           </label>
//           <input
//             id="password"
//             name="password"
//             type="password"
//             autoComplete="current-password"
//             required
//             className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />
//         </div>
//       </div>

//       <div className="flex items-center justify-between">
//         <button
//           type="submit"
//           className="w-1/3 px-auto flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
//         >
//           Sign in
//         </button>
//         <div className="text-sm text-green-400">
//           Don't have an account? &nbsp;
//           <button
//             onClick={handleRegisterClick}
//             className="font-medium text-lg text-green-600 hover:text-green-500"
//           >
//             Register
//           </button>
//         </div>
//       </div>

//       {/* Error message display */}
//       {errorMessage && <p className="text-red-500 text-sm">{errorMessage}</p>}
//     </form>
//   );
// };

// export default LoginForm;
