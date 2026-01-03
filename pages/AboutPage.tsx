
import React from 'react';
import { DOCTORS } from '../constants';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-40 pb-32">
      <div className="container mx-auto px-6">
        <section className="mb-48">
          <div className="flex flex-col lg:flex-row gap-24 items-center">
            <div className="flex-1 reveal-item">
              <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-12 leading-[0.85] tracking-tighter">
                Ética, <br/>Precisão e <br/><span className="text-gradient">Legado.</span>
              </h1>
              <div className="space-y-8 text-xl text-slate-500 font-light leading-relaxed">
                <p>
                  Desde 2012, a DentalCare Plus atua como referência em reabilitação oral de alta complexidade em São Paulo. Nossa fundação baseia-se no conceito de <strong>Odontologia Biológica</strong>, respeitando a harmonia sistêmica do corpo.
                </p>
                <p>
                  Investimos mais de R$ 2.5 milhões em equipamentos de última geração, tornando-nos uma das poucas clínicas no Brasil a oferecer o fluxo 100% digital integrado.
                </p>
              </div>
            </div>
            <div className="flex-1 w-full relative reveal-item">
              <div className="aspect-[4/5] rounded-[5rem] overflow-hidden shadow-3xl border-[20px] border-white relative z-10">
                <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="Clínica" />
              </div>
              <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-blue-100 rounded-full blur-3xl -z-10 opacity-60"></div>
            </div>
          </div>
        </section>

        {/* Values Section - ROBUSTNESS */}
        <section className="mb-48 bg-slate-900 text-white rounded-[5rem] p-16 md:p-32">
           <div className="grid md:grid-cols-3 gap-20">
              {[
                { t: "Nossa Missão", d: "Elevar a autoestima e a saúde sistêmica através de intervenções odontológicas de elite com zero desconforto." },
                { t: "Nossa Visão", d: "Ser reconhecida como o centro de referência número 1 em tecnologia CAD/CAM e estética digital na América Latina." },
                { t: "Nossos Valores", d: "Integridade técnica absoluta, inovação constante e um atendimento genuinamente humano e acolhedor." }
              ].map((val, i) => (
                <div key={i}>
                  <h4 className="text-blue-500 font-black uppercase tracking-[0.3em] text-[10px] mb-8">{val.t}</h4>
                  <p className="text-xl font-light text-slate-300 leading-relaxed">{val.d}</p>
                </div>
              ))}
           </div>
        </section>

        {/* Team Section */}
        <section className="mb-48">
          <div className="text-center mb-32 max-w-3xl mx-auto">
            <h2 className="text-blue-700 font-bold uppercase tracking-[0.3em] text-[10px] mb-6">Corpo Clínico</h2>
            <h3 className="text-5xl font-black text-slate-900 tracking-tight leading-[0.9]">Mentes brilhantes dedicadas <br/>ao seu sorriso.</h3>
            <p className="mt-8 text-slate-500 font-light">Todos os nossos especialistas possuem títulos de Mestre ou Doutor pelas principais instituições do país.</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-16 max-w-7xl mx-auto">
            {DOCTORS.map((doc, i) => (
              <div key={i} className="group reveal-item">
                <div className="aspect-[3/4] bg-slate-50 rounded-[3rem] overflow-hidden mb-10 shadow-xl border-8 border-white group-hover:-translate-y-4 transition-transform duration-700">
                  <img src={doc.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={doc.name} />
                </div>
                <h4 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">{doc.name}</h4>
                <p className="text-blue-700 font-bold uppercase tracking-widest text-[10px] mb-4">{doc.specialty}</p>
                <div className="w-10 h-1 bg-slate-200 group-hover:w-20 group-hover:bg-blue-600 transition-all mb-4"></div>
                <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">{doc.crm}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Gallery Section - ADDING EXTENSION */}
        <section className="mb-20">
           <h2 className="text-blue-700 font-bold uppercase tracking-[0.3em] text-[10px] mb-12 text-center">Nossa Infraestrutura</h2>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map(n => (
                <div key={n} className="aspect-square rounded-[2rem] overflow-hidden shadow-lg group">
                   <img src={`https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=400&h=400&sig=${n+10}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="Galeria" />
                </div>
              ))}
           </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
