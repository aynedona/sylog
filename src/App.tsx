import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/pages/Home';
import Features from './components/pages/Features';
import Pricing from './components/pages/Pricing';
import About from './components/pages/About';
import Contact from './components/pages/Contact';
import Dashboard from './components/pages/Dashboard';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#F7FAFC]">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/funcionalidades" element={<Features />} />
          <Route path="/planos" element={<Pricing />} />
          <Route path="/sobre" element={<About />} />
          <Route path="/contato" element={<Contact />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}
