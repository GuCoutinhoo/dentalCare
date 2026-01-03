
import React from 'react';
import { SERVICES } from '../constants';
import { Page } from '../types';

interface ServicesProps {
  onNavigate: (page: Page) => void;
}

const ServiceIcon = ({ type }: { type: string }) => {
  const base = "w-8 h-8 transition-transform group-hover:scale-110 duration-500";
  switch (type) {
    case 'shield': return <svg className={base} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>;
    case 'sparkles': return <svg className={base} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z"></path></svg>;
    case 'anchor': return <svg className={base} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>;
    case 'layout': return <svg className={base} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>;
    default: return <svg className={base} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>;
  }
};

const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  return (
    <section className="py-40 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-32 gap-12">
          <div className="max-w-2xl">
            <h2 className="text-blue-700 font-bold uppercase tracking-[0.3em] text-[10px] mb-6">Tratamentos Especializados</h2>
            <h3 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-[0.9]">Excelência técnica para <br/>o seu sorriso.</h3>
          </div>
          <button 
            onClick={() => onNavigate('services')}
            className="group flex items-center gap-4 text-[11px] font-black uppercase tracking-[0.2em] text-slate-900 border-b-2 border-slate-900 pb-2 hover:text-blue-700 hover:border-blue-700 transition-all"
          >
            Explorar todas as áreas
            <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="group bg-slate-50 p-12 rounded-[3.5rem] hover:bg-slate-900 transition-all duration-700 shadow-sm hover:shadow-2xl hover:-translate-y-4"
            >
              <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-blue-700 mb-12 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                <ServiceIcon type={service.icon} />
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-6 tracking-tight leading-tight group-hover:text-white transition-colors">{service.title}</h4>
              <p className="text-slate-500 text-base leading-relaxed mb-12 font-light group-hover:text-slate-400 transition-colors">
                {service.description}
              </p>
              <button 
                onClick={() => onNavigate('services')}
                className="inline-flex items-center text-[10px] font-black uppercase tracking-[0.3em] text-blue-700 group-hover:text-blue-400 transition-colors gap-3"
              >
                SAIBA MAIS
                <span className="w-8 h-px bg-blue-200 group-hover:bg-blue-400 transition-all"></span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
