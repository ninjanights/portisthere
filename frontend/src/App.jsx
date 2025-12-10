import React from "react";
import NavBar from "./components/NavBarX";

import {
  BrowserRouter as Router,
  NavLink,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Home from "./components/Home";
import Profile from "./components/Profile";
import Login from "./components/Login";
import Signup from "./components/Signup";

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-neutral-400 md:items-center dark:bg-neutral-900">
      <Router>
        <NavBar />
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />}></Route>
          <Route path="/home" element={<Home />}></Route>
          <Route path="/profile" element={<Profile />}></Route>

          <Route path="/login" element={<Login />}></Route>
          <Route path="/signup" element={<Signup />}></Route>
        </Routes>
      </Router>

      <p className="">Here</p>
    </div>
  );
}

export default App;
