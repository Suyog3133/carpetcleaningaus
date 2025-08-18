import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Commercial from "./pages/Commercial"; // ✅ Import Commercial page
import UpholsteryCleaning from "./pages/upholsterycleaning";
import CarpetSteamCleaning from "./pages/carpetsteamcleaning";
import MattressSteamCleaning from "./pages/mattresssteamcleaning";
import FloodDamageRestoration from "./pages/flooddamagerestoration";


function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white text-gray-900">
        {/* Navbar appears on all pages */}
        <Navbar />

        {/* Page Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/commercial" element={<Commercial />} />
          <Route path="/services/upholstery-cleaning" element={<UpholsteryCleaning />} />
          <Route path="/services/carpetsteam-cleaning" element={<CarpetSteamCleaning />} />
          <Route path="/services/mattresssteam-cleaning" element={<MattressSteamCleaning />} />
          <Route path="/services/flooddamagerestoration" element={<FloodDamageRestoration />} />

        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
