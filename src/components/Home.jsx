// Home.jsx
// -----------------------------------------------------------------------------
// This is the logged-in dashboard page.
// It displays the current user's name + email fetched from Firebase Auth.
// -----------------------------------------------------------------------------

import React from "react";
import { getAuth } from "firebase/auth";

const Home = () => {
  const auth = getAuth();

  return (
    <>
      <h1>Sign In Successful!</h1>

      {/* Display user info */}
      <p>User: {auth.currentUser?.displayName || "No Name Provided"}</p>
      <p>Email: {auth.currentUser?.email}</p>
    </>
  );
};

export default Home;
