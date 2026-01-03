
import React, { useState, useEffect } from 'react';
import { Page } from './types';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import Footer from './components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  // Smooth scroll to top on page change with delay for transition
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home onNavigate={setCurrentPage} />;
      case 'services': return <ServicesPage />;
      case 'about': return <AboutPage />;
      case 'contact': return <ContactPage />;
      default: return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <main className="transition-opacity duration-700 ease-in-out overflow-hidden">
        {renderPage()}
      </main>

      <Footer onNavigate={setCurrentPage} />
      
      {/* Dynamic Floating Action Button - ENHANCED UX */}
      <a 
        href="https://wa.me/5511999999999" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-10 right-10 z-[99] bg-green-500 hover:bg-slate-900 text-white p-5 rounded-full shadow-[0_30px_60px_-15px_rgba(34,197,94,0.5)] transition-all hover:scale-110 flex items-center justify-center group"
      >
        <div className="absolute right-full mr-4 bg-slate-900 text-white px-6 py-3 rounded-2xl opacity-0 group-hover:opacity-100 transition-all translate-x-10 group-hover:translate-x-0 pointer-events-none whitespace-nowrap shadow-2xl">
           <p className="text-[10px] font-black uppercase tracking-[0.2em]">Agendamento Prioritário</p>
        </div>
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.539 1.965 2.023-.53c.939.519 2.103.864 3.265.865h.001c3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.587-5.766-5.769-5.766zm3.426 8.313c-.145.405-.851.758-1.205.805-.354.046-.75.056-1.233-.102-.34-.112-1.399-.54-2.39-1.425-.822-.734-1.374-1.64-1.534-1.916-.16-.276-.017-.424.121-.563.125-.125.276-.322.415-.483.14-.161.186-.276.28-.459.095-.182.046-.344-.023-.482-.069-.138-.621-1.498-.851-2.05-.224-.537-.45-.464-.621-.473-.16-.008-.344-.01-.529-.01-.184 0-.485.069-.738.344-.253.275-.965.941-.965 2.294 0 1.353.988 2.659 1.126 2.842.138.183 1.944 2.969 4.706 4.16.657.284 1.17.453 1.571.58.659.209 1.258.179 1.733.108.53-.079 1.631-.666 1.861-1.307.23-.641.23-1.192.161-1.307-.069-.115-.253-.183-.529-.322z"/></svg>
      </a>
    </div>
  );
}

export default App;
