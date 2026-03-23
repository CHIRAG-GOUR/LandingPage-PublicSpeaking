import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import SkillsMarquee from './components/SkillsMarquee';
import MythsFacts from './components/MythsFacts';
import Audience from './components/Audience';
import Curriculum from './components/Curriculum';
import Testimonials from './components/Testimonials';
import ValueProp from './components/ValueProp';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import FloatingCTA from './components/FloatingCTA';
import ScrollCurveText from './components/animations/ScrollCurveText';

function App() {
  return (
    <div className="relative">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <SkillsMarquee />
        <MythsFacts />
        <Audience />
        <Curriculum />
        <Testimonials />
        <ValueProp />
        <ScrollCurveText text="OWN THE STAGE • SPEAK WITH CONFIDENCE •" />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}

export default App;
