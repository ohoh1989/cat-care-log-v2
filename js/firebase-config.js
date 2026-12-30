// Firebase v11 Modular SDK (CDN, zero build tools)
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

// Public Web App config (Security is enforced via Firebase Auth + Firestore Security Rules)
const firebaseConfig = {
  apiKey: "AIzaSyAvPvJQoZwk-Hz5tDTB_KTuxNndTWJvVfg",
  authDomain: "jasonli-apps.firebaseapp.com",
  projectId: "jasonli-apps",
  storageBucket: "jasonli-apps.firebasestorage.app",
  messagingSenderId: "578685198968",
  appId: "1:578685198968:web:11f575278f585fb4cb038d"
};

const app = initializeApp(firebaseConfig);

// Auth setup
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

// Firestore with IndexedDB persistent local cache (replaces manual offline queue)
export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({
    tabManager: persistentMultipleTabManager()
  })
});

export function loginWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export function logoutUser() {
  return signOut(auth);
}

export function subscribeAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

