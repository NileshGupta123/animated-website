import './App.css';
import { useScrollProgress } from './hooks/useScrollProgress';
import { HeroSequence } from './components/hero/HeroSequence';
import { ParallaxOverlay } from './components/hero/ParallaxOverlay';
import { Features } from './components/sections/Features';
import { DataCore } from './components/sections/DataCore';
import { GlobalNetwork } from './components/sections/GlobalNetwork';
import { FooterCTA } from './components/sections/FooterCTA';

function App() {
  const progress = useScrollProgress();

  return (
    <div className="app-container">
      {/* 
        This is our sticky container that holds the viewport constant 
        while the parent scrolls to generate the `progress` values.
      */}
      <div className="hero-sticky-container">
        <HeroSequence progress={progress} />
        <ParallaxOverlay progress={progress} />
      </div>

      {/* Post-Hero Main Content Sections */}
      <main className="content-main">
        <Features />
        <DataCore />
        <GlobalNetwork />
      </main>

      <FooterCTA />
    </div>
  );
}

export default App;
