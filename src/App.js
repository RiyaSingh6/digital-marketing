import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/navbar";
 import Home from "./pages/Home";
import About from "./pages/About";
import Main from "./pages/Main";
import Services from "./pages/Services";
import Team from "./pages/Team";
import Clients from "./pages/Clients";
import Contact from "./pages/Contact.jsx";
import Career from "./pages/Career";
import Awards from "./pages/Award.jsx";
import Footer from "./components/foot";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/team" element={<Team />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/career" element={<Career />} />
        <Route path="/awards" element={<Awards />} />
        {/* Redirect unknown routes to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </Router>
  );
}


export default App;
