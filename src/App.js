import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { VoiceProvider } from './context/VoiceContext'; // Import the Provider
import './styles/variables.css';
import './App.css';

import Navbar from './components/Navbar/Navbar';
import SiteDiscovery from './sections/SiteDiscovery/SiteDiscovery';
import Feasibility from './sections/Feasibility/Feasibility';
import Execution from './sections/Execution/Execution';
import Completion from './sections/Completion/Completion';
import HomePage from './sections/HomePage/HomePage';
import Footer from "./components/Footer/Footer";
import Contact from "./components/Footer/Contact"; 



function App() {
  return (
    <VoiceProvider> {/* Wrap everything here */}
      <div className="app-wrapper">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/site-discovery" element={<SiteDiscovery />} />
          <Route path="/feasibility" element={<Feasibility />} />
          <Route path="/execution" element={<Execution />} />
          <Route path="/completion" element={<Completion />} />
        </Routes>
        <Contact />

        <Footer />
      </div>
    </VoiceProvider>
  );
}

export default App;