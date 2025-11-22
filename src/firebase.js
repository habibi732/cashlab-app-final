import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBAQXlV5xjh_1aAfOqG4XhNkSst0YokDmo",
  authDomain: "laboratorio-9dcfe.firebaseapp.com",
  projectId: "laboratorio-9dcfe",
  storageBucket: "laboratorio-9dcfe.appspot.com",
  messagingSenderId: "372108294348",
  appId: "1:372108294348:web:1c2128c3eb09a59895aa69",
  measurementId: "G-GPP4L5909Y"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Exportar Firestore y Storage
export const db = getFirestore(app);
export const storage = getStorage(app);
