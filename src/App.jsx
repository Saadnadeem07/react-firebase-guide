// App.jsx
// -----------------------------------------------------------------------------
// Root-level routing for the entire React application.
// This file defines available pages and their respective components.
// -----------------------------------------------------------------------------

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import SignUp from "./components/SignUp";
import Home from "./components/Home";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Login as default route */}
          <Route path="/" element={<Login />} />

          {/* Register new user */}
          <Route path="/signup" element={<SignUp />} />

          {/* After successful login */}
          <Route path="/home" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
