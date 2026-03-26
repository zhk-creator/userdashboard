import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./Dashboard";
// import UserDetails from ".UserDetails";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        {/* <Route path="/user/:id" element={<UserDetails />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
