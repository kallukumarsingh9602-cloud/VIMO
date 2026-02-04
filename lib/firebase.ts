import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAsQ_s-wVM6ExA9LACpiQN0p6vjc1BlT6o",
  authDomain: "vimo-4429c.firebaseapp.com",
  projectId: "vimo-4429c",
  storageBucket: "vimo-4429c.appspot.com",
  messagingSenderId: "102294685320",
  appId: "1:102294685320:web:4f709c7c89e23d8435c13d"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);