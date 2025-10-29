import React from 'react';
import Navbar from './components/Navbar';
import ProfileCard from './components/ProfileCard';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import Footer from './components/Footer';
import PortfolioSection from './components/Portofolio';
import ContactSection from './components/ContactSection';

function App() {
  return (
    <div className="font-sans bg-gray-50 min-h-screen pt-16 md:pt-[88px]">
      <Navbar />
      <ProfileCard />
      <AboutSection />
      <SkillsSection />
      <PortfolioSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
