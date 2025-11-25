import Hero from './components/Hero';
import Context from './components/Context';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Prototype from './components/Prototype';
import Footer from './components/Footer';

function App() {
  return (
    <main className="w-full min-h-screen bg-aura-gray selection:bg-aura-accent selection:text-white">
      <Hero />
      <Context />
      <Features />
      <HowItWorks />
      <Prototype />
      <Footer />
    </main>
  );
}

export default App;
