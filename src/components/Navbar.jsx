import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-500 text-white p-4 flex justify-between">
      <h1 className="font-bold text-xl">Your BestFriend Site</h1>
      <div className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/gratitude">Gratitude Journal</Link>
        <Link to="/success">Success Journal</Link>
        <Link to="/productivity">Productivity Planner</Link>
        <Link to="/about">About</Link>
      </div>
    </nav>
  );
};

export default Navbar;