import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero3D } from './components/Hero3D';
import { Marquee } from './components/Marquee';
import { About } from './components/About';
import { Services } from './components/Services';
import { Stats } from './components/Stats';
import { Process } from './components/Process';
import { WhyUs } from './components/WhyUs';
import { QHSE } from './components/QHSE';
import { ContactUs } from './components/ContactUs';
import { Footer } from './components/Footer';
import { ToastMessage, ToastStack } from './components/Toast';

export default function App() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback(
    (title: string, description?: string, tone: 'success' | 'info' = 'success') => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev.slice(-2), { id, title, description, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4800);
    },
    [],
  );

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0A0A0A] text-white">
        {/* Global subtle film-grain texture overlay */}
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none fixed inset-0 z-[150] opacity-70"
        />

        <Preloader />
        <CustomCursor />
        <ScrollProgress />
        <Navbar />

        <main id="main-content">
          <Hero3D />
          <Marquee />
          <About />
          <Services />
          <Stats />
          <Process />
          <WhyUs />
          <QHSE />
          <ContactUs onNotify={addToast} />
        </main>

        <Footer onNotify={addToast} />
        <ToastStack toasts={toasts} onDismiss={dismissToast} />
      </div>
    </MotionConfig>
  );
}
