import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Firebase-Konfiguration für TSV Peißenberg Eiskunstlauf
const firebaseConfig = {
  apiKey: "AIzaSyCFkjdsZl18_Ba2c_60XxkBbcyE_vs2mIY",
  authDomain: "trainingsplantsvpeissenbergek.firebaseapp.com",
  projectId: "trainingsplantsvpeissenbergek",
  storageBucket: "trainingsplantsvpeissenbergek.firebasestorage.app",
  messagingSenderId: "59253729470",
  appId: "1:59253729470:web:a68436d6705f336a8796ef",
  measurementId: "G-M7C4DVBT1H"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
