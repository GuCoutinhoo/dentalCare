
import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import WhyUs from '../components/WhyUs';
import Testimonials from '../components/Testimonials';
import CTASection from '../components/CTASection';
import { Page } from '../types';
import { FAQ as FAQ_DATA, DOCTORS } from '../constants';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="animate-fade-in">
      <Hero onNavigate={onNavigate} />
      
      {/* Authority Stats - Rigor Acadêmico */}
      <section className="bg-white py-20 border-b border-slate-50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center items-center">
            {[
              { label: 'Especialistas PhD', value: '04' },
              { label: 'CRO Ativo & Ético', value: '100%' },
              { label: 'Artigos Publicados', value: '15+' },
              { label: 'Prêmios de Estética', value: '07' }
            ].map((stat, i) => (
              <div key={i} className="reveal-item">
                <p className="text-4xl lg:text-5xl font-black text-slate-900 mb-2 tracking-tighter">
                  {stat.value}
                </p>
                <div className="h-1 w-8 bg-blue-600 mx-auto mb-4"></div>
                <p className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: Clinical Rigor Section - Biossegurança e Autoridade Médica */}
      <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none grayscale">
           <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" alt="Ambiente Clínico Estéril" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-24">
            <div className="lg:w-1/2 reveal-item">
              <h2 className="text-blue-400 font-bold uppercase tracking-[0.4em] text-[10px] mb-8">Padrão de Ouro em Segurança</h2>
              <h3 className="text-5xl md:text-6xl font-black mb-10 leading-[0.95] tracking-tight">
                Rigor clínico que excede as <span className="text-blue-400">normas mundiais.</span>
              </h3>
              <div className="space-y-10">
                 <div className="flex gap-8 group">
                    <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-700 group-hover:bg-blue-600 transition-all shrink-0">
                       <svg className="w-8 h-8 text-blue-400 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                    </div>
                    <div>
                       <h4 className="text-xl font-bold mb-2">Biossegurança Hospitalar</h4>
                       <p className="text-slate-400 font-light leading-relaxed text-sm">Protocolos de esterilização Classe B (Padrão Europeu), garantindo 100% de segurança contra contaminações cruzadas.</p>
                    </div>
                 </div>
                 <div className="flex gap-8 group">
                    <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-700 group-hover:bg-blue-600 transition-all shrink-0">
                       <svg className="w-8 h-8 text-blue-400 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a2 2 0 00-1.96 1.414l-.727 2.903a2 2 0 01-3.566 0l-.727-2.903a2 2 0 00-1.96-1.414l-2.387.477a2 2 0 00-1.022.547l-2.387 2.387a2 2 0 11-2.828-2.828l2.387-2.387a2 2 0 00.547-1.022l.477-2.387a2 2 0 00-1.414-1.96L4.103 8.128a2 2 0 010-3.566l2.903-.727a2 2 0 001.414-1.96L8.128 4.103a2 2 0 013.566 0l.727 2.903a2 2 0 001.96 1.414l2.387-.477a2 2 0 001.022.547l2.387 2.387a2 2 0 112.828 2.828l-2.387-2.387z"></path></svg>
                    </div>
                    <div>
                       <h4 className="text-xl font-bold mb-2">Tecnologia Certificada</h4>
                       <p className="text-slate-400 font-light leading-relaxed text-sm">Equipamentos validados pelos maiores fabricantes globais. Precisão microscópica em todos os procedimentos.</p>
                    </div>
                 </div>
              </div>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-6 reveal-item">
               <div className="p-8 bg-slate-800/50 rounded-3xl border border-slate-700 backdrop-blur-md">
                  <p className="text-3xl font-black text-blue-400 mb-2">0%</p>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Taxa de Infecção</p>
               </div>
               <div className="p-8 bg-slate-800/50 rounded-3xl border border-slate-700 backdrop-blur-md translate-y-8">
                  <p className="text-3xl font-black text-blue-400 mb-2">ISO</p>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Qualidade Médica</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      <Services onNavigate={onNavigate} />

      {/* Featured Specialists - Adição de robustez institucional */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24 reveal-item">
            <h2 className="text-blue-700 font-bold uppercase tracking-[0.4em] text-[10px] mb-6">Corpo Clínico PhD</h2>
            <h3 className="text-5xl font-black text-slate-900 tracking-tight leading-none mb-6">Expertise que faz a <br/>diferença no seu caso.</h3>
            <p className="text-slate-500 font-light text-lg">Mestres e Doutores dedicados à odontologia de alta performance.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {DOCTORS.slice(0, 3).map((doc, i) => (
              <div key={i} className="group reveal-item">
                <div className="aspect-[3/4] rounded-[2.5rem] overflow-hidden mb-8 relative border border-slate-100 shadow-xl group-hover:shadow-2xl transition-all duration-700">
                  <img src={doc.image} alt={doc.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" />
                  <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors"></div>
                </div>
                <h4 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">{doc.name}</h4>
                <p className="text-blue-600 font-bold text-[10px] uppercase tracking-widest mb-4">{doc.specialty}</p>
                <div className="h-px w-full bg-slate-100 mb-4"></div>
                <p className="text-slate-400 text-[10px] uppercase font-medium tracking-widest">{doc.crm}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyUs />

      <Testimonials />
      
      {/* FAQ Section - Transparência e Segurança */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-24 reveal-item">
            <h2 className="text-blue-700 font-bold uppercase tracking-[0.4em] text-[10px] mb-6">Comunicação Transparente</h2>
            <h3 className="text-5xl font-black text-slate-900 tracking-tighter leading-[0.9]">Dúvidas e Protocolos.</h3>
          </div>
          <div className="space-y-6">
            {FAQ_DATA.map((item, i) => (
              <details key={i} className="group bg-slate-50 rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden transition-all duration-300 hover:border-blue-200 reveal-item">
                <summary className="flex justify-between items-center p-10 cursor-pointer list-none outline-none">
                  <h4 className="text-xl font-bold text-slate-900 tracking-tight">{item.q}</h4>
                  <span className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-700 group-open:rotate-180 transition-all duration-300 shadow-sm border border-slate-50">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7"></path></svg>
                  </span>
                </summary>
                <div className="px-10 pb-10 text-slate-500 font-light text-lg leading-relaxed border-t border-slate-100 pt-8 animate-fade-in">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTASection onNavigate={onNavigate} />
    </div>
  );
};

export default Home;
