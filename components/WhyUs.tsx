
import React from 'react';
import { BENEFITS } from '../constants';

const WhyUs: React.FC = () => {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          <div className="lg:w-1/2 relative">
             <div className="relative z-10 rounded-[4rem] overflow-hidden shadow-3xl">
                <img 
                  src="https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&q=80&w=1200&h=1200" 
                  className="w-full aspect-square object-cover" 
                  alt="Tecnologia Clínica" 
                />
             </div>
             {/* Stats Overlay */}
             <div className="absolute -right-12 top-1/2 -translate-y-1/2 bg-slate-900 text-white p-10 rounded-[3rem] shadow-2xl hidden xl:block z-20">
                <div className="space-y-8">
                   <div className="text-center">
                      <p className="text-3xl font-extrabold text-blue-400">98%</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Satisfação</p>
                   </div>
                   <div className="w-full h-px bg-slate-800"></div>
                   <div className="text-center">
                      <p className="text-3xl font-extrabold text-blue-400">12k+</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Casos Clínicos</p>
                   </div>
                </div>
             </div>
          </div>
          
          <div className="lg:w-1/2">
            <h2 className="text-blue-700 font-bold uppercase tracking-[0.3em] text-[10px] mb-4">Nosso Diferencial</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-10 tracking-tighter leading-tight">
              Excelência além do óbvio. Sua saúde em <span className="italic font-light">boas mãos.</span>
            </h3>
            
            <div className="grid gap-8">
              {BENEFITS.map((benefit, index) => (
                <div key={index} className="flex gap-6 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-700 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2 tracking-tight group-hover:text-blue-700 transition-colors">{benefit.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed font-light">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
