
import React from 'react';
import { Page } from '../types';
import { WHATSAPP_LINK } from '../constants';

interface HeroProps {
  onNavigate: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-28 overflow-hidden bg-white">
      {/* Structural Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50/50 -z-10 rounded-bl-[15rem]"></div>
      
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-1 z-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-12 bg-blue-600"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-600">Referência em Odontologia de Alta Complexidade</span>
            </div>
            
            <h1 className="text-6xl md:text-[5.5rem] font-black text-slate-900 leading-[0.9] mb-8 tracking-tighter">
              A ciência por trás do seu <span className="text-gradient">sorriso perfeito.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-500 mb-12 max-w-xl leading-relaxed font-light">
              Protocolos baseados em evidências científicas, tecnologia digital suíça e uma equipe de especialistas PhD. Onde a saúde encontra a arte.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 mb-16">
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                className="bg-slate-900 hover:bg-blue-700 text-white px-12 py-6 rounded-xl text-[11px] font-black uppercase tracking-[0.3em] transition-all shadow-2xl transform hover:-translate-y-1"
              >
                Agendar Consulta de Especialista
              </a>
              <button 
                onClick={() => onNavigate('about')}
                className="group flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-slate-900 transition-all px-6"
              >
                Conheça a Equipe
                <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
              </button>
            </div>

            {/* Authority Indicators */}
            <div className="flex flex-wrap gap-10 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-700">
               <div className="flex flex-col">
                  <span className="text-xs font-black uppercase tracking-widest text-slate-900">CRO/SP 123.456</span>
                  <span className="text-[9px] font-bold text-slate-400 tracking-widest uppercase">RT: Dr. Ricardo Santos</span>
               </div>
               <div className="w-px h-8 bg-slate-200"></div>
               <img src="https://logodownload.org/wp-content/uploads/2021/01/invisalign-logo.png" className="h-4 object-contain" alt="Invisalign Partner" />
               <img src="https://upload.wikimedia.org/wikipedia/commons/d/df/Straumann_Logo.svg" className="h-4 object-contain" alt="Straumann Partner" />
            </div>
          </div>
          
          <div className="flex-1 relative w-full lg:w-auto">
            <div className="relative group">
              <div className="absolute -inset-10 bg-blue-100 rounded-full blur-3xl opacity-30 group-hover:opacity-50 transition-opacity pulse-slow"></div>
              <div className="relative rounded-[3rem] overflow-hidden border-[1px] border-slate-100 shadow-premium">
                <img 
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000&h=1200" 
                  alt="Tecnologia Clínica de Ponta"
                  className="w-full h-full object-cover transform scale-105 group-hover:scale-110 transition-transform duration-[3s]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
              </div>
              
              {/* Floating Tech Specs */}
              <div className="absolute -left-10 bottom-20 bg-white p-8 rounded-3xl shadow-2xl border border-slate-50 hidden md:block">
                 <p className="text-[10px] font-black uppercase tracking-widest text-blue-600 mb-2">Infraestrutura</p>
                 <p className="text-lg font-black text-slate-900 leading-tight">Scanner Intraoral<br/>3D Laser</p>
                 <div className="mt-4 flex gap-1">
                    {[1,2,3,4,5].map(i => <div key={i} className="w-1 h-1 bg-blue-600 rounded-full"></div>)}
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
