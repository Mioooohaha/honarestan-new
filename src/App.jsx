import About from './components/About';
import Admission from './components/Admission';
import Contact from './components/Contact';
import Facilities from './components/Facilities';
import Fields from './components/Fields';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import Header from './components/Header';
import Hero from './components/Hero';
import { useReveal } from './hooks/useReveal';

export default function App() {
  useReveal();

  return (
    <>
      <a className="skip-link" href="#main-content">
        رفتن به محتوای اصلی
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Fields />
        <Facilities />
        <Gallery />
        <Admission />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
