// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";


const firebaseConfig = {
  apiKey: "AIzaSyCFnJOJpdz3vx-dspuQKV8UDE0Kr7K0vxg",
  authDomain: "online-code-editor-69343.firebaseapp.com",
  projectId: "online-code-editor-69343",
  storageBucket: "online-code-editor-69343.appspot.com",
  messagingSenderId: "157337669139",
  appId: "1:157337669139:web:f2bf07319fd82295e7f9e6",
  measurementId: "G-FR8R5RZCJJ"
};


const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database };