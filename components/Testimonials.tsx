
import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section id="depoimentos" className="py-32 bg-slate-900 text-white rounded-[4rem] mx-4 md:mx-6 mb-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-24 gap-12">
          <div className="text-center md:text-left">
            <h2 className="text-blue-400 font-bold uppercase tracking-[0.3em] text-[10px] mb-4">A Voz dos Pacientes</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold tracking-tighter leading-tight">Histórias que nos inspiram <br/>a fazer sempre o melhor.</h3>
          </div>
          <div className="flex items-center gap-6 bg-slate-800/50 p-6 rounded-[2rem] border border-slate-700">
            <div className="text-center">
              <p className="text-4xl font-black text-blue-400">4.9</p>
              <div className="flex text-blue-400 text-xs mb-1">★★★★★</div>
              <p className="text-[9px] uppercase tracking-widest font-black text-slate-500">Google Reviews</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="bg-slate-800/30 p-10 rounded-[3rem] border border-slate-800 backdrop-blur-sm transition-all hover:bg-slate-800/50 group">
              <div className="mb-8 text-blue-500 opacity-20 group-hover:opacity-100 transition-opacity">
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C15.4647 8 15.017 8.44772 15.017 9V12C15.017 12.5523 14.5693 13 14.017 13H12.017V21H14.017ZM5.017 21L5.017 18C5.017 16.8954 5.91243 16 7.017 16H10.017C10.5693 16 11.017 15.5523 11.017 15V9C11.017 8.44772 10.5693 8 10.017 8H7.017C6.46472 8 6.017 8.44772 6.017 9V12C6.017 12.5523 5.56929 13 5.017 13H3.017V21H5.017Z"></path></svg>
              </div>
              <p className="text-slate-300 text-base leading-relaxed mb-10 font-light italic">"{t.content}"</p>
              <div className="flex items-center gap-4 border-t border-slate-700 pt-8">
                <img src={t.avatar} className="w-12 h-12 rounded-full object-cover border-2 border-slate-700" alt={t.name} />
                <div>
                  <h4 className="font-bold text-white text-sm tracking-wide">{t.name}</h4>
                  <p className="text-[10px] text-blue-400 uppercase tracking-widest font-black">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
