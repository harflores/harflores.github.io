import Header from './components/Header';
import Hero, { People } from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Project from './components/Project';
import Contact from './components/Contact';
import { useEffect } from 'react';
import './depth.css';


function App() {
  useEffect(() => {
    const anchor = window.location.hash.slice(1);
    if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: 'instant' });
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const layers = Array.from(document.querySelectorAll<HTMLElement>('[data-depth]'));
    let frame = 0;
    function update() {
      frame = 0;
      const height = window.innerHeight;
      const scale = window.innerWidth < 768 ? 0.35 : 1;
      const positions = layers.map(layer => layer.getBoundingClientRect());
      layers.forEach((layer, i) => {
        const box = positions[i];
        if (box.bottom < 0 || box.top > height || !box.height) return;
        const progress = (height - 2 * box.top - box.height) / (height + box.height);
        const offset = progress * Number(layer.dataset.depth) * scale;
        layer.style.setProperty('--drift', offset.toFixed(2) + 'px');
      });
    }
    function schedule() {
      if (!frame && !motion.matches) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    motion.addEventListener('change', schedule);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', schedule);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Project />
        <People />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-6 text-center">
          <p>&copy; {new Date().getFullYear()} - Todos los derechos reservados</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
