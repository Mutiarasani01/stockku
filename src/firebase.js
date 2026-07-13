import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
apiKey: "AIzaSyCgFExWdJv5lF5N5sFWfLPk6B_MfRNfDYw",
  authDomain: "stockku-99da6.firebaseapp.com",
  projectId: "stockku-99da6",
  storageBucket: "stockku-99da6.firebasestorage.app",
  messagingSenderId: "430391739167",
  appId: "1:430391739167:web:d77c9a91b70c069a6d262a",
  measurementId: "G-7QY2NZFPH6"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const auth = getAuth(app);
  
  
  
