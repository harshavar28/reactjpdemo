import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBBBRKK5bhHliqKoYfDQn-rCNZFaTkciNM",
  authDomain: "reactdemo-f3eb6.firebaseapp.com",
  databaseURL: "https://reactdemo-f3eb6-default-rtdb.firebaseio.com",
  projectId: "reactdemo-f3eb6",
  storageBucket: "reactdemo-f3eb6.firebasestorage.app",
  messagingSenderId: "384655536844",
  appId: "1:384655536844:web:0a4789df732e4c6f844869"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);