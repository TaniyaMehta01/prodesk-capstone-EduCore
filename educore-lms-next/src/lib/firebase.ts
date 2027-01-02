import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDCmYomMiyR_M21F6AS73fnDNTl40W7oE0",
  authDomain: "educore-lms-1b6c8.firebaseapp.com",
  projectId: "educore-lms-1b6c8",
  storageBucket: "educore-lms-1b6c8.firebasestorage.app",
  messagingSenderId: "949385489188",
  appId: "1:949385489188:web:281d1004528b2e52a8a1b1",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export default app;