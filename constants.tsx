
import { Service, Testimonial, Benefit, Doctor, FAQItem } from './types';

export const WHATSAPP_LINK = "https://wa.me/5511999999999?text=Olá! Gostaria de agendar uma consulta diagnóstica com um especialista na DentalCare Plus.";

export const SERVICES: Service[] = [
  {
    id: "preventiva",
    title: "Odontologia Biológica & Preventiva",
    description: "Protocolo de biossegurança hospitalar e diagnóstico precoce por imagem digital.",
    details: "Utilizamos o sistema SOPROLIFE®, integrando fluorescência para detecção de tecidos infectados em estágio sub-clínico, garantindo a preservação máxima da estrutura dental natural.",
    icon: "shield"
  },
  {
    id: "estetica",
    title: "Reabilitação Estética de Elite",
    description: "Facetas de porcelana pura e Design Digital do Sorriso (DSD) assistido por IA.",
    details: "Nossas cerâmicas são fresadas em sistema robótico (CAD/CAM), proporcionando uma adaptação marginal micrométrica e biocompatibilidade total com os tecidos gengivais.",
    icon: "sparkles"
  },
  {
    id: "implantes",
    title: "Implantodontia Tecnológica Suíça",
    description: "Sistemas Straumann® com carga imediata e cirurgia guiada por computador.",
    details: "Especialistas em reabilitação de alta complexidade. Planejamento tomográfico 3D que elimina a necessidade de grandes cortes e acelera a osseointegração em até 4x.",
    icon: "anchor"
  },
  {
    id: "ortodontia",
    title: "Invisalign® Platinum Provider",
    description: "Correção ortodôntica invisível com previsibilidade digital absoluta.",
    details: "Fluxo digital completo com Scanner iTero® 5D Plus. Como Invisalign Platinum Provider, entregamos planejamentos customizados para casos complexos com precisão de 0.1mm.",
    icon: "layout"
  },
  {
    id: "sedacao",
    title: "Odontologia sob Monitoramento",
    description: "Tratamentos realizados com sedação endovenosa assistida por anestesiologista.",
    details: "Segurança total para pacientes com fobia dental ou procedimentos extensos. Monitoramento multiparamétrico em ambiente clínico de alto padrão tecnológico.",
    icon: "activity"
  },
  {
    id: "urgencia",
    title: "Canal de Urgência Prioritário",
    description: "Atendimento clínico imediato para traumas, dores agudas ou quebras estéticas.",
    details: "Protocolo de resposta rápida para pacientes cadastrados. Equipe de plantão com acesso a exames de imagem e laboratório de prótese instantâneo.",
    icon: "clock"
  }
];

export const BENEFITS: Benefit[] = [
  {
    title: "Corpo Clínico Pós-Graduado",
    description: "Especialistas, Mestres e Doutores com atuação acadêmica e vasta experiência clínica."
  },
  {
    title: "Certificação de Biossegurança",
    description: "Protocolos rígidos que seguem as diretrizes da ADA (American Dental Association)."
  },
  {
    title: "Fluxo 100% Digital",
    description: "Do escaneamento à impressão 3D, garantimos resultados previsíveis e superiores."
  },
  {
    title: "Garantia por Contrato",
    description: "Segurança jurídica e clínica para todos os nossos procedimentos de reabilitação."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Dr. André Villas-Bôas",
    role: "Médico Cardiologista",
    content: "A DentalCare Plus opera com um rigor técnico que raramente vejo em clínicas odontológicas. A tecnologia de diagnóstico deles é impecável.",
    avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    name: "Dra. Carolina Mendes",
    role: "Advogada Especialista em Direito Médico",
    content: "O que me conquistou foi a transparência nos protocolos de segurança e a clareza nas explicações científicas sobre meu caso.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    name: "Gustavo Ferreira",
    role: "CEO Tech Solutions",
    content: "Eficiência tecnológica de primeiro mundo. O fluxo digital deles me economizou meses de tratamento convencional.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150"
  }
];

export const DOCTORS: Doctor[] = [
  {
    name: "Dr. Ricardo Santos, PhD",
    specialty: "Implantodontia e Reabilitação Oral",
    crm: "CRO/SP 123.456 - Doutorado em Biotecnologia",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400&h=500"
  },
  {
    name: "Dra. Heloísa Mendes, MSc",
    specialty: "Ortodontia Estética e Facial",
    crm: "CRO/SP 234.567 - Mestrado em Odontologia Digital",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400&h=500"
  },
  {
    name: "Dr. André Villas, PhD",
    specialty: "Endodontia Microscópica",
    crm: "CRO/SP 345.678 - Doutor pela UNICAMP",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400&h=500"
  }
];

export const FAQ: FAQItem[] = [
  {
    q: "Como a clínica garante a segurança biológica dos pacientes?",
    a: "Seguimos o protocolo hospitalar de autoclave Classe B com testes biológicos semanais. Todo o ar da clínica é filtrado por sistemas HEPA, e utilizamos apenas materiais de uso único ou esterilizados sob rigoroso controle."
  },
  {
    q: "Quais são as marcas de implantes e materiais utilizados?",
    a: "Trabalhamos exclusivamente com as marcas líderes mundiais: Straumann® (Suíça) para implantes, Invisalign® (EUA) para ortodontia e cerâmicas Ivoclar Vivadent® (Liechtenstein) para próteses."
  },
  {
    q: "A clínica possui registro nos órgãos competentes?",
    a: "Sim, somos devidamente registrados no Conselho Regional de Odontologia de São Paulo (CRO/SP) e possuímos todas as licenças sanitárias e operacionais atualizadas."
  },
  {
    q: "Como funciona a garantia dos tratamentos?",
    a: "Todos os nossos procedimentos de reabilitação e estética possuem garantia documentada e um protocolo de acompanhamento preventivo semestral para assegurar a longevidade do trabalho clínico."
  }
];
