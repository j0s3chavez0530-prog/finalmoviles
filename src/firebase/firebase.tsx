import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDc7JcjebpkryRdcldYyEThjZTusVGjU3M",
  authDomain: "proydelivery.firebaseapp.com",
  projectId: "proydelivery",
  storageBucket: "proydelivery.firebasestorage.app",
  messagingSenderId: "596130822695",
  appId: "1:596130822695:web:4c97308264e98144d1ac02"
};

const app=initializeApp(firebaseConfig);
const auth=getAuth(app);
const db=getFirestore(app);

export { auth, db };
