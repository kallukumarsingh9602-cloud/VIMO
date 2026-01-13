import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAsQ_s-wVM6ExA9LACpiQN0p6vjc1BlT6o",
  authDomain: "vimo-4429c.firebaseapp.com",
  projectId: "vimo-4429c",
  storageBucket: "vimo-4429c.firebasestorage.app",
  messagingSenderId: "102294685320",
  appId: "1:102294685320:web:4f709c7c89e23d8435c13d",
  measurementId: "G-3H1B09YXGP"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export default app;
