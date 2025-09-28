

import { useEffect } from 'react';
import './i18n';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import GoToTop from './components/GoToTop'; // Add this import
import useLanguage from './hooks/useLanguage';

function App() {
  const { isRTL } = useLanguage();

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  }, [isRTL]);

  return (
    <div className={isRTL ? 'rtl-direction' : ''}>
      <Header />
      <Hero />
      <Services />
      <About />
      <Portfolio />
      <Blog />
      <Contact />
      <Footer /> 
      <GoToTop />
    </div>
  );
}

export default App;
