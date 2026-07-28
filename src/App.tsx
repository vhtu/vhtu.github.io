import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Teaching from './components/Teaching';
import Research from './components/Research';
import Statistics from './components/Statistics';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-primary-500 selection:text-white">
      <Header />
      <main className="overflow-hidden">
        <Hero />
        <About />
        <Teaching />
        <Research />
        <Statistics />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App;
