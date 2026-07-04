// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAG1ZTiZtdvdVOxKK2KeZTLTkz8BiY-l5I",
  authDomain: "anime-lab-7a4bb.firebaseapp.com",
  projectId: "anime-lab-7a4bb",
  storageBucket: "anime-lab-7a4bb.firebasestorage.app",
  messagingSenderId: "576605300915",
  appId: "1:576605300915:web:97ae3eb05dd4712b93e8c6",
  measurementId: "G-RRZLB9E28K"
};

// Initialize Firebase　上記情報のfirebaseを使うことを宣言している
const app = initializeApp(firebaseConfig);
// DB機能を使う
export const analytics = getAnalytics(app);
// 接続作成
export const db = getFirestore(app);
//認証機能
export const auth = getAuth(app);