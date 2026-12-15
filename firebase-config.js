// Public Firebase Web Configuration for MCQ Practice Pro
// Replace the placeholder values below with your Firebase project's Web App config
// from Firebase Console -> Project Settings -> Your apps -> Web app.
// Note: Firebase Web API keys are public client identifiers (not server secrets).
// Security is enforced by Firebase Authentication and firestore.rules.

window.MCQ_FIREBASE_CONFIG = {
  apiKey: "AIzaSyA3wxBoTXTkwJ-UDl28xGDWtCRTpkPl1JA",
  authDomain: "mcq-practice-pro.firebaseapp.com",
  projectId: "mcq-practice-pro",
  storageBucket: "mcq-practice-pro.firebasestorage.app",
  messagingSenderId: "989020267349",
  appId: "1:989020267349:web:046bbe45500b32732e05dc"
};

// Domain suffix used to map student usernames (e.g. "kasun01") to Firebase Auth
// email identifiers (e.g. "kasun01@students.mcqpractice.local") without requiring
// real student email addresses or paid Cloud Functions.
window.MCQ_LOGIN_ALIAS_DOMAIN = "students.mcqpractice.local";
