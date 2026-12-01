// Firebase setup: connects this app to your Firebase project
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Config values come from the .env file (never hard-code keys or push .env to GitHub).
// In Vite, env variables must start with VITE_ and are read with import.meta.env
const app = initializeApp({
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: import.meta.env.VITE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_PROJECT_ID,
  appId: import.meta.env.VITE_APP_ID,
});

// Auth object used for signup, login, logout across the app
export const auth = getAuth(app);
