import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, X, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Education', href: '/education' },
    { name: 'Recycling Centers', href: '/recycling-centers' },
    { name: 'Prediction Lab', href: '/prediction-lab' },
  ];

  const location = useLocation();
  const isActive = (href: string) => {
    const path = location.pathname + (location.hash || '');
    if (href === '/') return location.pathname === '/';
    return path.startsWith(href.replace('#', ''));
  };

  return (
    <header className={`nav ${isScrolled ? 'scrolled' : ''}`}>
      {/* Scanner bar */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden">
        <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" style={{ animation: 'scanlineSweep 2.5s ease-in-out infinite' }} />
      </div>
      <nav>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2 relative">
            {/* Enhanced logo glow */}
            <div className="absolute inset-0 -inset-x-4 -inset-y-2 bg-gradient-to-r from-cyan-500/30 to-emerald-400/30 blur-xl opacity-60" />
            <div className="relative bg-gradient-to-r from-cyan-500 to-emerald-400 p-2 rounded-lg shadow-lg shadow-cyan-500/50">
              <Leaf className="h-6 w-6 text-white" />
            </div>
            <span className="relative font-heading font-bold text-xl text-white">
              E-Waste Classifier
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-baseline space-x-6">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`relative text-white/70 hover:text-cyan-400 font-body transition-all duration-200 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-gradient-to-r after:from-cyan-400 after:to-emerald-400 after:transition-all after:shadow-[0_0_8px_rgba(0,229,255,0.6)] ${isActive(item.href) ? 'text-cyan-400 after:w-full' : 'after:w-0 hover:after:w-full'}`}
                  style={isActive(item.href) ? { textShadow: '0 0 10px rgba(0, 229, 255, 0.6)' } : {}}
                >
                  {item.name}
                </a>
              ))}
            </div>


            {/* CTA Button */}
            <Button 
              className="btn-primary shine font-medium"
              onClick={() => window.location.href = '/demo'}
            >
              Try the Classifier
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

          {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-black/20 backdrop-blur border-t border-white/10">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 text-white/70 hover:text-white font-body transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              

              <Button 
                className="w-full mt-4 btn-primary shine"
                onClick={() => {
                  setIsMenuOpen(false);
                  window.location.href = '/demo';
                }}
              >
                Try the Classifier
              </Button>
            </div>
          </div>
        )}
      </div>
      </nav>
    </header>
  );
};

export default Navbar;
