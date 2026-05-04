import { useState, useEffect } from 'react';
import { Menu, X, Leaf } from 'lucide-react';
import { cn } from '../lib/utils';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#home' },
    { name: 'Tentang Kami', href: '#about' },
    { name: 'Paket Catering', href: '#packages' },
    { name: 'Testimoni', href: '#testimonials' },
    { name: 'Kontak', href: '#contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300',
        scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white">
              <Leaf size={24} />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight text-primary-600 uppercase">
              Dapur<span className="text-primary-600">Sehat</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-neutral-500 hover:text-primary-600 text-sm font-medium uppercase tracking-widest transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#packages"
              className="whatsapp-btn px-5 py-2.5 font-bold uppercase tracking-wider text-xs shadow-sm"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#packages')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Pesan Sekarang
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-primary-600 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden glass-nav absolute top-full left-0 w-full shadow-lg border-t border-earth-200">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
               <a
                key={link.name}
                href={link.href}
                className="block px-3 py-3 rounded-md text-base font-medium text-gray-800 hover:text-primary-600 hover:bg-primary-50"
                onClick={(e) => {
                  e.preventDefault();
                  setIsOpen(false);
                  document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {link.name}
              </a>
            ))}
             <a
              href="#packages"
              className="block mt-4 w-full text-center bg-primary-600 text-white px-5 py-3 rounded-xl font-medium"
              onClick={(e) => {
                e.preventDefault();
                setIsOpen(false);
                document.querySelector('#packages')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Pesan Sekarang
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
