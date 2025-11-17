// SignUp.jsx
// -----------------------------------------------------------------------------
// This component handles:
//   - New user registration using Firebase Authentication
//   - Form state management
// -----------------------------------------------------------------------------
// It uses createUserWithEmailAndPassword() from Firebase Auth.
// -----------------------------------------------------------------------------

import React, { useState } from "react";
import { auth } from "../Firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

const SignUp = () => {
  const [signUpDetails, setSignUpDetails] = useState({
    username: "",
    email: "",
    password: "",
  });

  // Handle form submission
  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const user = await createUserWithEmailAndPassword(
        auth,
        signUpDetails.email,
        signUpDetails.password
      );
      console.log("User Registered:", user);
    } catch (error) {
      console.error("Signup Error:", error);
    }
  };

  // Handle input changes
  const onChangeUpdate = (e) => {
    setSignUpDetails({ ...signUpDetails, [e.target.name]: e.target.value });
  };

  return (
    <>
      <h1>Welcome! Please sign up here</h1>

      <form onSubmit={submitHandler}>
        {/* Email */}
        <div className="flex flex-col gap-3">
          <label htmlFor="email">Enter your email</label>
          <input
            type="email"
            name="email"
            id="email"
            value={signUpDetails.email}
            onChange={onChangeUpdate}
            placeholder="john@example.com"
          />

          {/* Username */}
          <label htmlFor="username">Enter your username</label>
          <input
            type="text"
            name="username"
            id="username"
            value={signUpDetails.username}
            onChange={onChangeUpdate}
            placeholder="John Doe"
          />

          {/* Password */}
          <label htmlFor="password">Enter your password</label>
          <input
            type="password"
            name="password"
            id="password"
            value={signUpDetails.password}
            onChange={onChangeUpdate}
            placeholder="••••••••"
          />
        </div>

        <button className="mt-4" type="submit">
          Sign Up
        </button>
      </form>
    </>
  );
};

export default SignUp;
