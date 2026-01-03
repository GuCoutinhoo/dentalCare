
import React from 'react';
import { SERVICES, WHATSAPP_LINK } from '../constants';

const ServicesPage: React.FC = () => {
  return (
    <div className="pt-48 pb-40 bg-white">
      <div className="container mx-auto px-6">
        <header className="max-w-4xl mb-40 text-center mx-auto">
          <div className="inline-block px-6 py-2 bg-blue-50 text-blue-700 rounded-full font-black text-[10px] uppercase tracking-[0.3em] mb-8">
            Especialidades de Elite
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-12 tracking-tighter leading-[0.85]">
            Excelência <br/><span className="text-gradient">sem concessões.</span>
          </h1>
          <p className="text-2xl text-slate-500 font-light leading-relaxed">
            Unimos o conhecimento acadêmico de ponta às ferramentas digitais mais avançadas do mercado global para entregar resultados que desafiam o tempo.
          </p>
        </header>

        <div className="grid gap-32">
          {SERVICES.map((service, i) => (
            <div key={service.id} className={`flex flex-col lg:flex-row gap-20 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="flex-1 reveal-item">
                <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center text-white mb-10 shadow-xl shadow-blue-200">
                  <span className="text-2xl font-black">0{i+1}</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 tracking-tight">{service.title}</h2>
                <p className="text-xl text-slate-500 font-light leading-relaxed mb-10 border-l-4 border-blue-600 pl-8">
                  {service.details}
                </p>
                
                <ul className="space-y-4 mb-14">
                  {["Precisão Microscópica", "Protocolo Indolor", "Garantia Estendida"].map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-4 text-slate-600 font-medium">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  className="inline-flex items-center bg-slate-900 hover:bg-blue-700 text-white px-14 py-7 rounded-[2rem] text-[11px] font-black uppercase tracking-[0.3em] transition-all shadow-2xl"
                >
                  Agendar Procedimento
                  <svg className="w-6 h-6 ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </a>
              </div>
              <div className="flex-1 w-full relative group reveal-item">
                 <div className="aspect-[16/10] bg-slate-100 rounded-[4rem] overflow-hidden shadow-2xl border-[15px] border-white">
                    <img src={`https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=1200&h=800&sig=${i}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={service.title} />
                 </div>
                 {/* Floating badge for tech */}
                 <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-[2.5rem] shadow-2xl border border-slate-50">
                    <p className="text-[10px] font-black uppercase tracking-widest text-blue-600 mb-2">Padrão Ouro</p>
                    <p className="text-lg font-bold text-slate-900 leading-none">Tecnologia Digital</p>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Comparison Section - ADDING ROBUSTNESS */}
      <section className="mt-40 bg-slate-50 py-32 rounded-[5rem]">
         <div className="container mx-auto px-6 max-w-5xl">
            <div className="text-center mb-24">
               <h3 className="text-4xl font-black text-slate-900 mb-4">Por que o nosso método é superior?</h3>
               <p className="text-slate-500 font-light">Comparamos os padrões convencionais com a DentalCare Plus.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-12">
               <div className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-sm">
                  <h4 className="text-xl font-bold text-slate-400 mb-8 uppercase tracking-widest">Método Comum</h4>
                  <ul className="space-y-6">
                     {["Moldagens desconfortáveis com massa", "Tratamentos longos e várias sessões", "Pós-operatório lento e dolorido", "Materiais de baixo custo"].map((item, idx) => (
                        <li key={idx} className="flex items-center gap-4 text-slate-400 font-light line-through">
                           <span className="text-red-400">✕</span> {item}
                        </li>
                     ))}
                  </ul>
               </div>
               <div className="bg-blue-600 p-12 rounded-[3rem] shadow-2xl text-white">
                  <h4 className="text-xl font-bold text-blue-200 mb-8 uppercase tracking-widest">Método DentalCare</h4>
                  <ul className="space-y-6">
                     {["Scanner 3D Digital Ultra-preciso", "Finalização em tempo recorde (CEREC)", "Cirurgias guiadas sem dor ou cortes", "Marcas Premium Internacionais"].map((item, idx) => (
                        <li key={idx} className="flex items-center gap-4 text-white font-medium">
                           <span className="text-blue-300 font-black">✓</span> {item}
                        </li>
                     ))}
                  </ul>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default ServicesPage;
