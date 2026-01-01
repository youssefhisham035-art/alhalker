import { initializeApp } from "firebase/app";
import { getFirestore, enableIndexedDbPersistence } from "firebase/firestore";

// TODO: Replace with your actual Firebase configuration
const firebaseConfig = {
    apiKey: "FIXME_API_KEY",
    authDomain: "FIXME_PROJECT_ID.firebaseapp.com",
    projectId: "FIXME_PROJECT_ID",
    storageBucket: "FIXME_PROJECT_ID.appspot.com",
    messagingSenderId: "FIXME_SENDER_ID",
    appId: "FIXME_APP_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Enable offline persistence
try {
    enableIndexedDbPersistence(db).catch((err) => {
        if (err.code == 'failed-precondition') {
            console.warn('Firebase persistence failed: Multiple tabs open');
        } else if (err.code == 'unimplemented') {
            console.warn('Firebase persistence not supported by browser');
        }
    });
} catch (e) {
    console.warn('Error enabling persistence:', e);
}

export { db };
