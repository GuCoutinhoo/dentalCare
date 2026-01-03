
export interface Service {
  id: string;
  title: string;
  description: string;
  details: string;
  icon: string;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface Benefit {
  title: string;
  description: string;
}

export interface Doctor {
  name: string;
  specialty: string;
  crm: string;
  image: string;
}

// Added FAQItem interface
export interface FAQItem {
  q: string;
  a: string;
}

export type Page = 'home' | 'services' | 'about' | 'contact';