
import React from 'react';
import { WHATSAPP_LINK } from '../constants';

const ContactPage: React.FC = () => {
  return (
    <div className="pt-48 pb-32">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-32">
            <div className="flex-1 reveal-item">
              <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-12 tracking-tighter leading-[0.85]">
                Vamos iniciar <br/><span className="text-gradient">sua mudança.</span>
              </h1>
              <p className="text-2xl text-slate-500 font-light mb-16 leading-relaxed">
                Nossa equipe de atendimento está treinada para oferecer o suporte inicial que você precisa. Agende uma conversa diagnóstica.
              </p>
              
              <div className="space-y-16">
                <div className="flex items-start gap-10 group">
                  <div className="w-16 h-16 bg-blue-50 rounded-[2rem] flex items-center justify-center text-blue-700 flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                    📍
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 uppercase tracking-[0.3em] text-[10px] mb-4">Nossa Sede Prime</h4>
                    <p className="text-xl text-slate-500 font-light leading-relaxed">
                      Av. Paulista, 1000 - 12º Andar<br />Bela Vista, São Paulo - SP<br />CEP 01310-100
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-10 group">
                  <div className="w-16 h-16 bg-blue-50 rounded-[2rem] flex items-center justify-center text-blue-700 flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                    📞
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 uppercase tracking-[0.3em] text-[10px] mb-4">Linha Direta</h4>
                    <p className="text-xl text-slate-500 font-light leading-relaxed">
                      (11) 98765-4321<br />contato@dentalcareplus.com.br
                    </p>
                  </div>
                </div>

                {/* Office Hours - NEW ELEMENT */}
                <div className="p-10 bg-slate-50 rounded-[3rem] border border-slate-100">
                   <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600 mb-6">Horário de Funcionamento</h4>
                   <div className="grid grid-cols-2 gap-4 text-sm font-bold text-slate-900">
                      <div>Segunda a Sexta</div>
                      <div className="text-blue-700">08h às 20h</div>
                      <div>Sábado</div>
                      <div className="text-blue-700">08h às 14h</div>
                   </div>
                </div>
              </div>
            </div>
            
            <div className="flex-1 bg-white p-16 md:p-24 rounded-[4rem] border border-slate-100 shadow-3xl reveal-item">
               <div className="inline-block px-5 py-2 bg-blue-50 text-blue-700 rounded-full font-black text-[9px] uppercase tracking-[0.3em] mb-8">
                  Formulário Prioritário
               </div>
               <h3 className="text-3xl font-black text-slate-900 mb-12 tracking-tight">Conte-nos sobre seu caso.</h3>
               <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <label className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-400 mb-4 block">Nome</label>
                      <input type="text" className="w-full bg-slate-50 border-0 border-b-2 border-slate-100 p-6 focus:outline-none focus:border-blue-700 transition-colors font-medium text-slate-900" placeholder="João da Silva" />
                    </div>
                    <div>
                      <label className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-400 mb-4 block">WhatsApp</label>
                      <input type="text" className="w-full bg-slate-50 border-0 border-b-2 border-slate-100 p-6 focus:outline-none focus:border-blue-700 transition-colors font-medium text-slate-900" placeholder="(11) 98765-4321" />
                    </div>
                  </div>
                  <div>
                    <label className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-400 mb-4 block">Área de Interesse</label>
                    <select className="w-full bg-slate-50 border-0 border-b-2 border-slate-100 p-6 focus:outline-none focus:border-blue-700 transition-colors font-bold text-slate-900 cursor-pointer">
                      <option>Lentes de Contato & Estética</option>
                      <option>Implantes & Carga Imediata</option>
                      <option>Invisalign & Ortodontia</option>
                      <option>Sedação & Fobia Dental</option>
                      <option>Check-up / Manutenção</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-400 mb-4 block">Sua Mensagem (Opcional)</label>
                    <textarea className="w-full bg-slate-50 border-0 border-b-2 border-slate-100 p-6 h-32 focus:outline-none focus:border-blue-700 transition-colors font-medium text-slate-900 resize-none" placeholder="Ex: Gostaria de saber sobre o tempo do tratamento de implantes..."></textarea>
                  </div>
                  <button className="w-full bg-blue-700 hover:bg-slate-900 text-white font-black py-7 rounded-[2rem] uppercase text-[10px] tracking-[0.4em] transition-all shadow-2xl shadow-blue-200 transform hover:-translate-y-2">
                    Enviar Solicitação VIP
                  </button>
               </form>
               
               <p className="mt-10 text-center text-xs text-slate-400 font-light">
                 Suas informações estão seguras sob as normas de biossegurança e LGPD.
               </p>
            </div>
          </div>
        </div>
      </div>

      {/* Map Simulation - ROBUSTNESS */}
      <section className="mt-40 h-[500px] w-full bg-slate-200 relative grayscale hover:grayscale-0 transition-all duration-1000 overflow-hidden rounded-[5rem] mx-auto max-w-[95%]">
         <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
            <div className="text-center">
               <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white mx-auto mb-4 animate-bounce">📍</div>
               <p className="font-bold text-slate-900 uppercase tracking-widest">Mapa Interativo DentalCare Plus</p>
               <p className="text-xs text-slate-400 mt-2">Clique para abrir no Google Maps</p>
            </div>
         </div>
      </section>
    </div>
  );
};

export default ContactPage;
