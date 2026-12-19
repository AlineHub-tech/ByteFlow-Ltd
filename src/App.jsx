import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

import Home from './pages/Home';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import About from './pages/About';
import Team from './pages/Team';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import SeoMetadata from './components/SeoMetadata';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    window.requestAnimationFrame(() => {
      const target = hash ? document.getElementById(hash.slice(1)) : null;
      if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
    });
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <div className="app">
      <Navbar />
      <ScrollToTop />
      <SeoMetadata />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/our-work" element={<Portfolio />} />
          <Route path="/portfolio" element={<Navigate replace to="/our-work" />} />
          <Route path="/our-work/graphic-design" element={<Portfolio view="graphics" />} />
          <Route path="/our-work/client-designs" element={<Portfolio view="clients" />} />
          <Route path="/our-work/web-projects" element={<Portfolio view="projects" />} />
          <Route path="/our-work/reels-videos" element={<Portfolio view="reels" />} />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
        </Routes>
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}

export default App;
