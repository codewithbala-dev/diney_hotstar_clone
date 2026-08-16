import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCVRqtHgWGT8duYA05MY1IlSJmwRduSxRc",
  authDomain: "disney-clone-ce359.firebaseapp.com",
  projectId: "disney-clone-ce359",
  storageBucket: "disney-clone-ce359.firebasestorage.app",
  messagingSenderId: "728432935069",
  appId: "1:728432935069:web:bd1c0b44a8045adf175474",
  measurementId: "G-D1R23JNJWZ"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

// Analytics
const analytics = getAnalytics(firebaseApp);

// Firebase services
const db = getFirestore(firebaseApp);
const auth = getAuth(firebaseApp);

// Google Authentication Provider
const provider = new GoogleAuthProvider();

// Storage
const storage = getStorage(firebaseApp);

export { auth, provider, storage };
export default db;