import React from 'react';
import Header from './sections/Header';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import About from './sections/About';
import Services from './sections/Services';
import Process from './sections/Process';
import WhyChooseUs from './sections/WhyChooseUs';
import Routes from './sections/Routes';
import CTA from './sections/CTA';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="app-wrapper">
      <Header />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Process />
        <WhyChooseUs />
        <Routes />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
