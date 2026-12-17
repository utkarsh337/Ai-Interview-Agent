
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-54a2e.firebaseapp.com",
  projectId: "interviewiq-54a2e",
  storageBucket: "interviewiq-54a2e.firebasestorage.app",
  messagingSenderId: "35307356442",
  appId: "1:35307356442:web:2ae4dc5403f684da39eca3"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}