import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SignUpModal from './components/SignUpModal';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen" style={{ background: '#050508' }}>
      {/* Sticky Navbar */}
      <Navbar onGetStarted={() => setModalOpen(true)} />

      {/* Page Sections */}
      <main>
        <Hero onGetStarted={() => setModalOpen(true)} />
        <Features />
        <Testimonials />
        <Pricing />
        <FAQ />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sign Up Modal */}
      <SignUpModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />

      {/* Scroll to top button */}
      <ScrollToTop />
    </div>
  );
}
