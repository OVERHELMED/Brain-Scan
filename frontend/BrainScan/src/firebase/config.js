import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAhgnzANq-WFswMAaIblSUOggF9DdSkSdI",
  authDomain: "brainscan-97ad4.firebaseapp.com",
  projectId: "brainscan-97ad4",
  storageBucket: "brainscan-97ad4.firebasestorage.app",
  messagingSenderId: "71726385653",
  appId: "1:71726385653:web:ee886e5485be77c48678bc",
  measurementId: "G-LXLKP1MNXY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export { auth, googleProvider, analytics };
