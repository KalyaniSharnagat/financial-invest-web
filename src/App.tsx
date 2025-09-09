import React from 'react';
import Header from './components/Header';
import HeroAttractive from './components/HeroAttractive';
import Features from './components/Features';
import About from './components/About';
import Screenshots from './components/Screenshots';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroAttractive />
      <Features />
      <About />
      <Screenshots />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;