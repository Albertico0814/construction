export enum ServiceType {
  PLUMBING = 'Plomería',
  ELECTRICAL = 'Electricidad',
  HVAC = 'HVAC (Aire Acondicionado)',
  HANDYMAN = 'Handyman',
  LANDSCAPING = 'Landscaping'
}

export interface Testimonial {
  id: number;
  name: string;
  text: string;
  rating: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface QuoteFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: ServiceType | '';
}