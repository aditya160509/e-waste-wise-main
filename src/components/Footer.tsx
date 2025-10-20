import { Leaf, Github, Shield, FileText } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-[#0F192E] to-[#05070E] text-white border-t border-cyan-400/30 shadow-[0_-4px_20px_rgba(0,229,255,0.1)]">
      {/* Grid backdrop */}
      <div className="pointer-events-none absolute inset-0 crazy-grid opacity-30" />
      {/* Top neon divider */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_10px_rgba(0,229,255,0.5)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-2">
            <div className="footer-logo-wrap flex items-center space-x-2 mb-4">
              <div className="bg-gradient-to-r from-cyan-500 to-emerald-400 p-2 rounded-lg shadow-lg shadow-cyan-500/50">
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <span className="font-heading font-bold text-xl text-white" style={{ textShadow: '0 0 10px rgba(0, 229, 255, 0.3)' }}>
                E-Waste Classifier
              </span>
            </div>
            <p className="font-body text-white/70 mb-4 leading-relaxed">
              AI-powered e-waste classification tool helping Indians make responsible recycling decisions. 
              Built with privacy and environmental consciousness at its core.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2 font-body text-sm">
              <li>
                <a href="/" className="footer-link text-white/70 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/education" className="footer-link text-white/70 hover:text-white transition-colors">
                  Education
                </a>
              </li>
              <li>
                <a href="/recycling-centers" className="footer-link text-white/70 hover:text-white transition-colors">
                  Recycling Centers
                </a>
              </li>
              <li>
                <a href="/prediction-lab" className="footer-link text-white/70 hover:text-white transition-colors">
                  Prediction Lab
                </a>
              </li>
            </ul>
          </div>

          {/* Legal and Resources */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4 text-white">Resources</h3>
            <ul className="space-y-2 font-body text-sm">
              <li>
                <a href="#" className="footer-link text-white/70 hover:text-white transition-colors flex items-center">
                  <Github className="mr-2 h-4 w-4" />
                  GitHub Repository
                </a>
              </li>
              <li>
                <a href="#" className="footer-link text-white/70 hover:text-white transition-colors flex items-center">
                  <Shield className="mr-2 h-4 w-4" />
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="footer-link text-white/70 hover:text-white transition-colors flex items-center">
                  <FileText className="mr-2 h-4 w-4" />
                  Terms of Service
                </a>
              </li>
              <li>
                <button 
                  className="text-white/70 hover:text-white transition-colors text-left text-sm"
                  onClick={() => {
                    // Mock delete image functionality
                    alert('Image deletion requested');
                  }}
                >
                  Delete My Image
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="divider mt-8" />
        <div className="mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="font-body text-white/60 text-sm">
              © {currentYear} E-Waste Classifier. Built for a sustainable future.
            </p>
            <p className="font-body text-white/60 text-sm mt-2 md:mt-0">
              Powered by AI • Made in India 🇮🇳
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
