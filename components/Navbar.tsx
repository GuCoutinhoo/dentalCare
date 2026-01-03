
import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import { WHATSAPP_LINK } from '../constants';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; value: Page }[] = [
    { label: 'Início', value: 'home' },
    { label: 'Tratamentos', value: 'services' },
    { label: 'A Clínica', value: 'about' },
    { label: 'Contato', value: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
      isScrolled ? 'py-4 glass-nav border-b border-slate-200/50 shadow-xl' : 'py-8 bg-transparent'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <button 
          onClick={() => onNavigate('home')} 
          className="flex items-center space-x-4 group outline-none"
        >
          <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:bg-blue-700 group-hover:rotate-12 shadow-2xl">
            <span className="text-white font-black text-xl">D</span>
          </div>
          <span className="font-extrabold text-2xl tracking-tighter text-slate-900 group-hover:text-blue-700 transition-colors">
            DentalCare<span className="text-blue-700 font-light italic">Plus</span>
          </span>
        </button>
        
        <div className="hidden lg:flex items-center space-x-12">
          {navLinks.map((link) => (
            <button
              key={link.value}
              onClick={() => onNavigate(link.value)}
              className={`text-[11px] uppercase tracking-[0.3em] font-black transition-all relative py-2 ${
                currentPage === link.value ? 'text-blue-700' : 'text-slate-400 hover:text-slate-900'
              }`}
            >
              {link.label}
              {currentPage === link.value && (
                <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-blue-700 rounded-full"></span>
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            className="hidden sm:flex bg-slate-900 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.25em] transition-all shadow-2xl items-center gap-3 transform hover:-translate-y-1"
          >
            Agendar Agora
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
