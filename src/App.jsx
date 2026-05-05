import Header from './components/Header';
import Hero from './components/Hero';
import Positioning from './components/Positioning';
import Features from './components/Features';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import ArchitectsSection from './components/ArchitectsSection';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import AnalyticsInstructions from './components/AnalyticsInstructions';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <AnalyticsInstructions />
      <Header />
      <main>
        <Hero />
        <Positioning />
        <Features />
        <Services />
        <Portfolio />
        <ArchitectsSection />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
