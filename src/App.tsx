import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Portfolio from "./pages/Portfolio";

const App: React.FC = () => {
  return (
    <div className="appContainer">
      <nav className="navbar">
        <Link to="/" className="navLink">Home</Link>
        <Link to="/portfolio" className="navLink">Portfolio</Link>
      </nav>
      <main className="mainContent">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
