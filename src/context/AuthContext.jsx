// AuthContext: keeps the logged-in user and auth functions in one place
// so any component can use them without passing props down.
import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { auth } from "../firebase";

// 1. Create the context (an empty shared "box")
const AuthContext = createContext(null);

// 2. Custom hook so components can write: const { user } = useAuth();
export const useAuth = () => useContext(AuthContext);

// 3. Provider component that fills the box and wraps the app
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // current logged-in user (or null)
  const [loading, setLoading] = useState(true); // true until Firebase checks the session

  // Firebase notifies us whenever the user logs in or out.
  // It also restores the session after a page refresh.
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsubscribe; // cleanup: stop listening when the component unmounts
  }, []);

  // Auth actions (each returns a promise)
  const signup = (email, password) =>
    createUserWithEmailAndPassword(auth, email, password);
  const login = (email, password) =>
    signInWithEmailAndPassword(auth, email, password);
  const logout = () => signOut(auth);

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {/* Wait until Firebase checks the session, so logged-in users don't flash the login page */}
      {!loading && children}
    </AuthContext.Provider>
  );
}
