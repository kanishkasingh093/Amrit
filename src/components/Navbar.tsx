import { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, UtensilsCrossed } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Check initial dark mode preference
    if (document.documentElement.classList.contains('dark')) {
      setIsDarkMode(true);
    }
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-cream-100/90 dark:bg-brown-900/90 backdrop-blur-md shadow-md py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="bg-maroon-600 text-saffron-400 p-2 rounded-full group-hover:bg-saffron-500 group-hover:text-maroon-700 transition-colors">
              <UtensilsCrossed size={24} />
            </div>
            <div className="flex flex-col">
              <span className={`font-serif text-2xl font-bold leading-none ${isScrolled ? 'text-maroon-700 dark:text-saffron-400' : 'text-cream-100'}`}>
                Amritsari
              </span>
              <span className={`font-serif text-lg leading-none tracking-[0.2em] ${isScrolled ? 'text-saffron-500' : 'text-saffron-400'}`}>
                HAVELI
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className={`font-medium hover:text-saffron-500 transition-colors ${
                      isScrolled ? 'text-brown-800 dark:text-cream-100' : 'text-cream-100'
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={toggleDarkMode}
                className={`p-2 rounded-full transition-colors ${
                  isScrolled ? 'hover:bg-brown-100 dark:hover:bg-brown-800 text-brown-800 dark:text-cream-100' : 'hover:bg-white/20 text-cream-100'
                }`}
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              
              <a 
                href="#reservation"
                className="bg-maroon-600 hover:bg-maroon-700 text-cream-100 px-6 py-2 rounded-full font-medium transition-all transform hover:scale-105 shadow-lg shadow-maroon-600/30"
              >
                Book Table
              </a>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-4 md:hidden">
            <button 
              onClick={toggleDarkMode}
              className={`p-2 rounded-full ${isScrolled ? 'text-brown-800 dark:text-cream-100' : 'text-cream-100'}`}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 ${isScrolled ? 'text-brown-800 dark:text-cream-100' : 'text-cream-100'}`}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-cream-100 dark:bg-brown-900 border-t border-brown-200 dark:border-brown-800 overflow-hidden"
          >
            <ul className="flex flex-col py-4 px-6 gap-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-lg font-medium text-brown-800 dark:text-cream-100 hover:text-maroon-600 dark:hover:text-saffron-400"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <a 
                  href="#reservation"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-block mt-2 bg-maroon-600 text-cream-100 px-6 py-2 rounded-full font-medium"
                >
                  Book a Table
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
