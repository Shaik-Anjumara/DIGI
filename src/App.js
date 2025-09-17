 import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Main from "./components/Main";
import Gallery from "./components/Gallery";
import Projects from "./components/Projects";   // ✅ Import Projects
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      <div
        className="App"
        style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
      >
        {/* Navbar at the top */}
        <Navbar />

        {/* Main content grows to fill remaining space */}
        <main style={{ flex: 1 }}>
          <Routes>
            {/* Home Page */}
            <Route path="/" element={<Main />} />

            {/* Gallery Page */}
            <Route path="/gallery" element={<Gallery />} />

            {/* Projects Page */}
            <Route path="/projects" element={<Projects />} />   {/* ✅ Added Projects */}

            {/* Certifications Page */}
            <Route path="/certifications" element={<Certifications />} />

            {/* Contact Page */}
            <Route path="/contact" element={<Contact />} />

            {/* Optional: Fallback route */}
            <Route path="*" element={<Main />} />
          </Routes>
        </main>

        {/* Footer always at the bottom */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
