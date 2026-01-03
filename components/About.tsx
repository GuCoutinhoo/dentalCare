
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-24 bg-white border-t border-slate-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://picsum.photos/seed/clinic-team/800/600" 
              className="rounded-3xl shadow-2xl" 
              alt="Nossa Equipe"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-blue-600 font-bold uppercase tracking-wider text-sm mb-3">Nossa Clínica</h2>
            <h3 className="text-3xl font-extrabold text-blue-950 mb-6 leading-tight">Excelência técnica com alma brasileira e coração acolhedor.</h3>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                A DentalCare Plus nasceu do desejo de humanizar a odontologia. Entendemos que muitos pacientes chegam até nós com inseguranças e medos, por isso criamos um ambiente onde o respeito e o cuidado vêm em primeiro lugar.
              </p>
              <p>
                Nossa missão é promover saúde e autoestima através de sorrisos saudáveis e bonitos. Nossos valores são pautados na transparência, ética e na constante atualização tecnológica.
              </p>
              <div className="pt-4 flex gap-8">
                <div>
                  <h5 className="text-2xl font-extrabold text-blue-600">10+</h5>
                  <p className="text-xs font-bold uppercase tracking-tighter text-slate-400">Anos de Experiência</p>
                </div>
                <div>
                  <h5 className="text-2xl font-extrabold text-blue-600">5k+</h5>
                  <p className="text-xs font-bold uppercase tracking-tighter text-slate-400">Pacientes Atendidos</p>
                </div>
                <div>
                  <h5 className="text-2xl font-extrabold text-blue-600">4</h5>
                  <p className="text-xs font-bold uppercase tracking-tighter text-slate-400">Especialistas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
