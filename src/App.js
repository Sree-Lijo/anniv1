import React from 'react';
import './styles/global.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MilestonesSection from './components/MilestonesSection';
import StatsSection from './components/StatsSection';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <HeroSection />
      <MilestonesSection />
      <StatsSection />
      <GallerySection />
      <ContactSection />
      <Footer />
    </div>
  );
}
