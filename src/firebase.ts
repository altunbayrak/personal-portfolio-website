import { initializeApp } from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore";

const apiKey = import.meta.env.PUBLIC_FIREBASE_API_KEY;
const projectId = import.meta.env.PUBLIC_FIREBASE_PROJECT_ID;

let db: Firestore | null = null;

if (apiKey && projectId) {
  const firebaseConfig = {
    apiKey,
    authDomain: import.meta.env.PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId,
    storageBucket: import.meta.env.PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.PUBLIC_FIREBASE_APP_ID,
  };
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
}

export { db };
