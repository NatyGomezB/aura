import Hero from './components/Hero';
import Context from './components/Context';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Prototype from './components/Prototype';
import Packaging from './components/Packaging';
import ProjectLink from './components/ProjectLink';
import Footer from './components/Footer';

function App() {
  return (
    <main className="w-full min-h-screen bg-aura-gray selection:bg-aura-accent selection:text-white">
      <Hero />
      <Context />
      <Features />
      <HowItWorks />
      <Prototype />
      <Packaging />
      <ProjectLink />
      <Footer />
    </main>
  );
}

export default App;
