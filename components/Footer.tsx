
import React from 'react';
import { Page } from '../types';
import { WHATSAPP_LINK } from '../constants';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-950 text-white pt-32 pb-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-20 mb-32">
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-4 mb-10">
              <div className="w-10 h-10 bg-blue-700 rounded-2xl flex items-center justify-center">
                <span className="text-white font-black text-lg">D</span>
              </div>
              <span className="font-extrabold text-2xl tracking-tighter">
                DentalCare<span className="text-blue-500 font-light italic">Plus</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed font-light mb-8 max-w-xs">
              Redefinindo os padrões da odontologia moderna através de tecnologia digital e atendimento centrado no paciente.
            </p>
            <div className="flex gap-4">
               {['fb', 'ig', 'tw'].map(s => (
                 <div key={s} className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 hover:text-white hover:bg-blue-700 transition-all cursor-pointer uppercase text-[10px] font-bold">{s}</div>
               ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500 mb-10">Localização</h4>
            <div className="space-y-6 text-sm font-light text-slate-300">
              <p className="leading-relaxed">
                Av. Paulista, 1000 - 12º Andar<br />Bela Vista, São Paulo - SP
              </p>
              <div className="flex flex-col gap-2">
                <span className="text-white font-bold">(11) 98765-4321</span>
                <span className="text-blue-400">contato@dentalcareplus.com.br</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500 mb-10">Navegação</h4>
            <ul className="space-y-4 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
              <li><button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">Início</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-white transition-colors">Tratamentos</button></li>
              <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">A Clínica</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">Contato</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500 mb-10">Atendimento</h4>
            <p className="text-xs font-light text-slate-400 mb-8 leading-relaxed">Pronto para transformar seu sorriso? Inicie uma conversa agora.</p>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              className="inline-block w-full text-center bg-blue-700 hover:bg-white hover:text-slate-950 text-white font-black py-5 px-6 rounded-2xl transition-all shadow-2xl text-[10px] uppercase tracking-[0.3em]"
            >
              WhatsApp Direto
            </a>
          </div>
        </div>
        
        <div className="pt-12 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.3em] text-center md:text-left">
            © 2024 DentalCare Plus. RT: Dr. Marcos Silveira - CRO/SP 123.456
          </p>
          <div className="flex gap-8 text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em]">
             <span className="hover:text-white cursor-pointer transition-colors">Privacidade</span>
             <span className="hover:text-white cursor-pointer transition-colors">Termos</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
