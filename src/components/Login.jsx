// Login.jsx
// -----------------------------------------------------------------------------
// This component handles:
// 1. Email/Password login
// 2. Google OAuth login
// 3. Navigation to Signup screen
// -----------------------------------------------------------------------------
// It uses Firebase Authentication + React Router for navigation.
// -----------------------------------------------------------------------------

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../Firebase";

// Firebase Auth Methods
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";

const Login = () => {
  // Local state for form inputs
  const [loginDetails, setLoginDetails] = useState({
    username: "",
    password: "",
  });

  const navigate = useNavigate();

  // ---------------------------------------------------------------------------
  // Login using Google OAuth Popup
  // ---------------------------------------------------------------------------
  const googleClick = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      navigate("/home");
    } catch (error) {
      console.error("Google Sign-In Error:", error);
    }
  };

  // ---------------------------------------------------------------------------
  // Login using Email and Password
  // ---------------------------------------------------------------------------
  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const signIn = await signInWithEmailAndPassword(
        auth,
        loginDetails.username,
        loginDetails.password
      );
      console.log("Login Successful:", signIn);
      navigate("/home");
    } catch (error) {
      console.error("Email/Pass Login Error:", error);
    }
  };

  // Update form input state
  const changeEffect = (e) => {
    setLoginDetails({
      ...loginDetails,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <h1>Enter your details to login</h1>

      <form onSubmit={submitHandler}>
        {/* Username / Email Input */}
        <div className="flex flex-col gap-3">
          <label htmlFor="username">Please enter your username or email</label>
          <input
            type="text"
            name="username"
            id="username"
            value={loginDetails.username}
            onChange={changeEffect}
            placeholder="john@example.com"
          />
        </div>

        {/* Password Input */}
        <div className="flex flex-col gap-3 mt-4">
          <label htmlFor="password">Please enter your Password</label>
          <input
            type="password"
            name="password"
            id="password"
            value={loginDetails.password}
            onChange={changeEffect}
            placeholder="••••••••"
          />
        </div>

        <button className="mt-4" type="submit">
          Login
        </button>
      </form>

      {/* Google Sign-In */}
      <div onClick={googleClick} className="mt-4">
        <button>Sign In with Google</button>
      </div>

      {/* Signup Redirect */}
      <div className="flex flex-row gap-2 mt-6">
        <h2>Don't have an account?</h2>
        <button onClick={() => navigate("/signup")}>Sign up</button>
      </div>
    </>
  );
};

export default Login;
