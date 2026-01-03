
import React from 'react';
import { Page } from '../types';

interface CTASectionProps {
  onNavigate?: (page: Page) => void;
}

const CTASection: React.FC<CTASectionProps> = ({ onNavigate }) => {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="bg-slate-900 rounded-[4rem] p-16 md:p-32 text-center text-white relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(15,23,42,0.3)]">
          <div className="absolute top-0 left-0 w-full h-full opacity-[0.05] pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs><pattern id="grid-pattern" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1"/></pattern></defs>
              <rect width="100%" height="100%" fill="url(#grid-pattern)" />
            </svg>
          </div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold mb-10 leading-[1.1] tracking-tighter">Elevamos o padrão da sua <br/><span className="text-blue-500 font-light italic">saúde oral.</span></h2>
            <p className="text-slate-400 text-xl mb-16 font-light leading-relaxed">
              Junte-se a milhares de pacientes que descobriram o prazer de sorrir com segurança. Nossos especialistas estão prontos para desenhar seu novo sorriso.
            </p>
            <div className="flex flex-col items-center gap-8">
              <button 
                onClick={() => onNavigate && onNavigate('contact')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-16 py-7 rounded-2xl text-xs font-bold uppercase tracking-[0.3em] transition-all transform hover:-translate-y-2 shadow-[0_25px_50px_-12px_rgba(37,99,235,0.5)]"
              >
                Solicitar avaliação clínica
              </button>
              <div className="flex items-center gap-4 text-slate-500 text-[10px] uppercase font-bold tracking-[0.2em]">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Suporte ativo via WhatsApp
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
