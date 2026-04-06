import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import HomePage from './pages/HomePage.jsx';
import FCFSPage from './pages/FCFSPage.jsx';
import SJFPage from './pages/SJFPage.jsx';
import RoundRobinPage from './pages/RoundRobinPage.jsx';
import ComparisonPage from './pages/ComparisonPage.jsx';
import SimulatorPage from './pages/SimulatorPage.jsx';
import { Toaster } from "./components/ui/sonner";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/fcfs" element={<FCFSPage />} />
        <Route path="/sjf" element={<SJFPage />} />
        <Route path="/round-robin" element={<RoundRobinPage />} />
        <Route path="/comparison" element={<ComparisonPage />} />
        <Route path="/simulator" element={<SimulatorPage />} />
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;
