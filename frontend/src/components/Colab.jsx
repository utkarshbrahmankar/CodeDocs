// /* eslint-disable no-unused-vars */
// import React, { useState } from "react";
// import {
//   ChakraProvider,
//   Box,
//   Heading,
//   Center,
//   extendTheme,
//   Image,
// } from "@chakra-ui/react";
// import CodeEditor from "./CodeEditor";
// import Login from "../Login";
// import { Toaster } from "react-hot-toast";

// const theme = extendTheme({
//   styles: {
//     global: {
//       body: {
//         bg: "gray.900",
//         color: "white",
//       },
//     },
//   },
// });

// const Colab = () => {
//   const [login, setlogin] = useState(true);
//   const [username, setusername] = useState("");
//   const [roomid, setroomid] = useState("");
//   return (
//     <ChakraProvider theme={theme}>
//       <Toaster />

//       {login ? (
//         <div className="login">
//           <Login
//             setlogin={setlogin}
//             username={username}
//             roomid={roomid}
//             setusername={setusername}
//             setroomid={setroomid}
//           />
//         </div>
//       ) : (
//         <Box p={4}>
//           <Center mb={4}>
//             <div className="logo">
//               <Image src="xcode.png" boxSize="100px" alt="" srcSet="" />

//               <Heading>X-Code Editor</Heading>
//             </div>
//           </Center>
//           <CodeEditor roomid={roomid} username={username} />
//         </Box>
//       )}
//     </ChakraProvider>
//   );
// };

// export default Colab;

/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import {
  ChakraProvider,
  Box,
  Heading,
  Center,
  extendTheme,
  Image,
  Button,
} from "@chakra-ui/react";
import CodeEditor from "./CodeEditor";
import Login from "../Login";
import { Toaster } from "react-hot-toast";

const theme = extendTheme({
  styles: {
    global: {
      body: {
        bg: "gray.900",
        color: "white",
      },
    },
  },
});

const Colab = () => {
  const [login, setlogin] = useState(true);
  const [username, setusername] = useState("");
  const [roomid, setroomid] = useState("");

  // Function to handle skipping login
  const skipLogin = () => {
    setlogin(false);
    setusername("Guest"); // Set a default username when skipping login
    setroomid("default-room"); // Set a default room id when skipping login
  };

  return (
    <ChakraProvider theme={theme}>
      <Toaster />
      {login ? (
        <div className="login">
          <Login
            setlogin={setlogin}
            username={username}
            roomid={roomid}
            setusername={setusername}
            setroomid={setroomid}
          />
          {/* Add a skip button here */}
          <Center mt={4}>
            <Button onClick={skipLogin} colorScheme="teal">
              Skip to Code Editor
            </Button>
          </Center>
        </div>
      ) : (
        <Box p={4}>
          <Center mb={4}>
            <div className="logo">
              <Image src="xcode.png" boxSize="100px" alt="" />
              <Heading>X-Code Editor</Heading>
            </div>
          </Center>
          <CodeEditor roomid={roomid} username={username} />
        </Box>
      )}
    </ChakraProvider>
  );
};

export default Colab;
