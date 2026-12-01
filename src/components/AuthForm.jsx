// AuthForm: one form used for both login and signup
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Turns Firebase error codes into messages a user can understand
const friendly = (code) =>
  ({
    "auth/email-already-in-use": "This email is already registered. Log in instead.",
    "auth/invalid-credential": "Email or password is incorrect.",
    "auth/user-not-found": "No account found with this email.",
    "auth/wrong-password": "Email or password is incorrect.",
    "auth/too-many-requests": "Too many attempts. Try again later.",
  }[code] || "Something went wrong. Please try again.");

export default function AuthForm({ mode }) {
  const isSignup = mode === "signup"; // decides which version of the form to show
  const { signup, login } = useAuth(); // auth functions from the context
  const navigate = useNavigate(); // used to change page after success

  // ---------- STATE ----------
  // Controlled inputs: React state is the single source of truth for input values
  const [form, setForm] = useState({ email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({}); // validation + Firebase error messages
  const [submitting, setSubmitting] = useState(false); // disables the button while waiting

  // ---------- INPUT HANDLER ----------
  // One handler for all inputs: uses the input's "name" attribute as the key
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // ---------- VALIDATION ----------
  // Returns an object of error messages (empty object = form is valid)
  const validate = () => {
    const err = {};

    // Email: required + must look like an email
    if (!form.email.trim()) err.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Enter a valid email.";

    // Password: required + Firebase needs at least 6 characters
    if (!form.password) err.password = "Password is required.";
    else if (form.password.length < 6) err.password = "Use at least 6 characters.";

    // Confirm password: only checked on the signup form
    if (isSignup && form.confirm !== form.password)
      err.confirm = "Passwords do not match.";

    return err;
  };

  // ---------- SUBMIT ----------
  const handleSubmit = async (e) => {
    e.preventDefault(); // stop the browser from reloading the page

    // Validate first, before sending anything to Firebase
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length) return; // errors found -> stop here

    setSubmitting(true);
    try {
      // Call Firebase signup or login depending on the mode
      if (isSignup) await signup(form.email, form.password);
      else await login(form.email, form.password);
      navigate("/dashboard"); // success -> go to the dashboard
    } catch (error) {
      // Firebase rejected it (wrong password, email taken, etc.)
      setErrors({ firebase: friendly(error.code) });
    } finally {
      setSubmitting(false); // always re-enable the button
    }
  };

  // ---------- REUSABLE FIELD ----------
  // Builds a label + controlled input + error message
  const field = (name, label, type = "text") => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-stone-700 mb-1">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={form[name]} // value comes from state
        onChange={handleChange} // state updates on every keystroke
        className={`w-full rounded-md border px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700 ${
          errors[name] ? "border-red-600" : "border-stone-300" // red border when invalid
        }`}
      />
      {errors[name] && <p className="text-sm text-red-700 mt-1">{errors[name]}</p>}
    </div>
  );

  // ---------- UI ----------
  return (
    <main className="min-h-screen flex items-center justify-center bg-stone-100 px-4">
      {/* noValidate turns off browser popups so our own validation messages are used */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-sm bg-white rounded-lg border border-stone-200 p-6 space-y-4"
      >
        <h1 className="text-2xl font-semibold text-stone-900">
          {isSignup ? "Create your account" : "Log in to Study Planner"}
        </h1>

        {field("email", "Email", "email")}
        {field("password", "Password", "password")}
        {/* Confirm password only appears when signing up */}
        {isSignup && field("confirm", "Confirm password", "password")}

        {/* Error coming from Firebase (not from our validation) */}
        {errors.firebase && (
          <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md p-2">
            {errors.firebase}
          </p>
        )}

        {/* Submit button: disabled while the request is running */}
        <button
          disabled={submitting}
          className="w-full rounded-md bg-emerald-800 hover:bg-emerald-900 disabled:opacity-60 text-white py-2 font-medium"
        >
          {submitting ? "Please wait..." : isSignup ? "Create account" : "Log in"}
        </button>

        {/* Link to switch between login and signup pages */}
        <p className="text-sm text-stone-600 text-center">
          {isSignup ? "Already have an account?" : "New here?"}{" "}
          <Link
            to={isSignup ? "/login" : "/signup"}
            className="text-emerald-800 font-medium underline"
          >
            {isSignup ? "Log in" : "Create an account"}
          </Link>
        </p>
      </form>
    </main>
  );
}
