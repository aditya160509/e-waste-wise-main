import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/motion';
import { useEffect } from 'react';

const Hero = () => {
  useEffect(() => {
    const handleScroll = () => {
      const heroShift = Math.min(60, window.scrollY / 20);
      document.documentElement.style.setProperty('--heroShift', `${heroShift}px`);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-[#05070E] to-[#0F192E] text-white min-h-screen flex items-center">
      {/* Cyberpunk background layers */}
      <div className="pointer-events-none absolute inset-0 crazy-aurora" />
      <div className="pointer-events-none absolute inset-0 crazy-grid" />
      <div className="pointer-events-none absolute inset-0 crazy-noise" />
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[400px] rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full bg-cyan-400/15 blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-magenta-400/10 blur-3xl" style={{ animation: 'glowPulse 6s ease-in-out infinite' }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <motion.div 
          className="text-center max-w-4xl mx-auto" 
          variants={fadeInUp} 
          initial="initial" 
          whileInView="animate" 
          viewport={{ once: true, amount: .2 }}
        >
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            <span className="glitch-text bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent inline-block" data-text="Building India's E-Waste Future.">
              Building India's E-Waste Future.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-white/75 mb-8">
            Discover smarter recycling, explore credible education, and drive change through data.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="btn-primary shine shadow-lg px-8 py-4 text-lg"
              onClick={() => window.location.href = '/demo'}
            >
              Try the Classifier
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              className="btn-secondary neon-outline px-8 py-4 text-lg backdrop-blur-sm" 
              onClick={() => window.location.href = '/education'}
            >
              Explore Education
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
