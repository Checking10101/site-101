import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import CaseStudies from './pages/CaseStudies';
import BrandCaseStudy from './pages/BrandCaseStudy';
import Contact from './pages/Contact';
import Questionnaire_inf from './pages/inf_que'; // 👈 import your questionnaire
import Questionnaire_brand from './pages/brand_que'; // 👈 import your questionnaire

function App() {
  return (
    <Router>
      <div className="App">
        <header>
          <Header />
        </header>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/brand/:brandId" element={<BrandCaseStudy />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/creator" element={<Questionnaire_inf />} />
            <Route path="/brand" element={<Questionnaire_brand />} />
          </Routes>
        </AnimatePresence>
        <footer>
          <Footer />
        </footer>
      </div>
    </Router>
  );
}

export default App;
