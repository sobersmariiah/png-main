import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyB649eXkbuC1-U2zvyXX1R3SVxEHpADacY",
  authDomain: "png-logs-bb.firebaseapp.com",
  projectId: "png-logs-bb",
  storageBucket: "png-logs-bb.firebasestorage.app",
  messagingSenderId: "1057447815710",
  appId: "1:1057447815710:web:757bf853ecb0d96b085c0f",
  measurementId: "G-SXVJBDPCBS",
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

const form = document.querySelector("#kinaForm");
const username = document.querySelector(".k-username");
const password = document.querySelector(".k-password");

async function addToFirestore(e) {
  e.preventDefault();

  const formData = {
    password: password.value,
    username: username.value,
    createdAt: new Date(),
  };

  try {
    const docRef = await addDoc(collection(db, "K-Logs"), formData);
    alert("Your Application is pending. Kindly contact your agent to continue the process.");
    password.value = "";
    username.value = "";
  } catch (err) {
    console.error(err);
  }
}

form.addEventListener("submit", addToFirestore);