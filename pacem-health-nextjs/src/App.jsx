import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Homepage from './pages/Homepage';
import AboutPacem from './pages/AboutPacem';
import Careers from './pages/Careers';
import Foundation from './pages/Foundation';
import Sustainability from './pages/Sustainability';
import Services from './pages/Services';
import CoreHealthSolutions from './pages/CoreHealthSolutions';
import AdvancedSystemSolutions from './pages/AdvancedSystemSolutions';
import Products from './pages/Products';
import Support from './pages/Support';
import Shop from './pages/Shop';
import TermsOfService from './pages/TermsOfService';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <main className="pt-32">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/home" element={<Homepage />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/core-health" element={<CoreHealthSolutions />} />
            <Route path="/services/advanced-systems" element={<AdvancedSystemSolutions />} />
            <Route path="/products" element={<Products />} />
            <Route path="/support" element={<Support />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/about" element={<AboutPacem />} />
            <Route path="/about/about-pacem" element={<AboutPacem />} />
            <Route path="/about/careers" element={<Careers />} />
            <Route path="/about/foundation" element={<Foundation />} />
            <Route path="/about/sustainability" element={<Sustainability />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/careers" element={<Careers />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

