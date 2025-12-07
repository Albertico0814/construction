import React from 'react';
import { QuoteForm } from './components/QuoteForm';
import { AIChat } from './components/AIChat';
import { Phone, Clock, ShieldCheck, Zap, Hammer, Wrench, Droplets, Thermometer, Shovel, Star, Menu, X } from 'lucide-react';
import { ServiceType } from './types';

// Updated images from Unsplash to be more descriptive and high quality
const HERO_IMG = "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1920"; // Home renovation/construction
const PLUMBING_IMG = "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&q=80&w=600"; // Plumber fixing pipes
const ELECTRIC_IMG = "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600"; // Electrician working on panel
const HVAC_IMG = "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=600"; // HVAC technician
const HANDYMAN_IMG = "https://images.unsplash.com/photo-1581141849291-1125c7b692b5?auto=format&fit=crop&q=80&w=600"; // Handyman drilling
const LANDSCAPING_IMG = "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&q=80&w=600"; // Man mowing lawn

const ServicesList = [
  { 
    type: ServiceType.PLUMBING, 
    img: PLUMBING_IMG, 
    icon: Droplets, 
    desc: "Olvídate de las goteras y desagües lentos. Reparamos fugas críticas e instalamos sistemas modernos para que disfrutes de agua limpia y presión perfecta sin preocupaciones." 
  },
  { 
    type: ServiceType.ELECTRICAL, 
    img: ELECTRIC_IMG, 
    icon: Zap, 
    desc: "Protege a tu familia y equipos. Realizamos desde el cableado completo hasta la instalación de paneles seguros, eliminando riesgos de cortocircuitos y fallos de energía." 
  },
  { 
    type: ServiceType.HVAC, 
    img: HVAC_IMG, 
    icon: Thermometer, 
    desc: "El clima perfecto en tu hogar todo el año. Mantenimiento experto de aire acondicionado y calefacción para que duermas fresco en verano y cálido en invierno." 
  },
  { 
    type: ServiceType.HANDYMAN, 
    img: HANDYMAN_IMG, 
    icon: Hammer, 
    desc: "Resolvemos esa lista de tareas pendientes. Desde montar muebles y repisas hasta reparar grietas en paredes, dejamos tu casa funcionando como nueva." 
  },
  { 
    type: ServiceType.LANDSCAPING, 
    img: LANDSCAPING_IMG, 
    icon: Shovel, 
    desc: "Transforma tu patio en un oasis. Servicio completo de corte de césped, poda y diseño de jardines para que tengas el exterior más envidiable del vecindario." 
  },
];

const TestimonialsList = [
  { id: 1, name: "Carlos M.", text: "Respuesta increíblemente rápida. El plomero llegó en menos de 2 horas.", rating: 5 },
  { id: 2, name: "Ana G.", text: "Excelente trabajo de electricidad. Muy profesionales y limpios.", rating: 5 },
  { id: 3, name: "Roberto L.", text: "Precios justos y transparentes. Recomiendo totalmente sus servicios de HVAC.", rating: 4 },
];

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <div className="font-sans text-gray-800 bg-gray-50 min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-brand-dark text-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Wrench className="text-brand-accent w-8 h-8" />
            <h1 className="text-2xl font-bold tracking-tight">Construct<span className="text-brand-accent">Pro</span></h1>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#services" className="hover:text-brand-accent transition">Servicios</a>
            <a href="#benefits" className="hover:text-brand-accent transition">Beneficios</a>
            <a href="#testimonials" className="hover:text-brand-accent transition">Testimonios</a>
            <div className="flex items-center gap-2 bg-brand-primary px-4 py-2 rounded-full border border-gray-700">
              <Phone size={16} className="text-brand-accent" />
              <span className="font-bold">(555) 012-3456</span>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-brand-primary border-t border-gray-700 p-4 absolute w-full shadow-xl">
            <nav className="flex flex-col gap-4 text-center">
              <a href="#services" className="block py-2 hover:bg-brand-dark rounded" onClick={() => setIsMobileMenuOpen(false)}>Servicios</a>
              <a href="#benefits" className="block py-2 hover:bg-brand-dark rounded" onClick={() => setIsMobileMenuOpen(false)}>Beneficios</a>
              <a href="#testimonials" className="block py-2 hover:bg-brand-dark rounded" onClick={() => setIsMobileMenuOpen(false)}>Testimonios</a>
              <a href="#contact" className="block py-2 bg-brand-accent rounded font-bold" onClick={() => setIsMobileMenuOpen(false)}>Solicitar Cotización</a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative bg-brand-primary text-white">
        <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center z-0" 
          style={{ backgroundImage: `url(${HERO_IMG})` }}
        ></div>
        
        <div className="container mx-auto px-4 py-20 md:py-32 relative z-20 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Soluciones confiables para tu <span className="text-brand-accent">hogar</span> y <span className="text-brand-accent">negocio</span>.
            </h2>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-xl mx-auto md:mx-0">
              Expertos en construcción y mantenimiento. Combinamos años de experiencia, protocolos de seguridad rigurosos y una atención ultrarrápida para resolver tus problemas hoy mismo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a href="#contact" className="bg-brand-accent hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-lg shadow-lg text-center transition transform hover:scale-105">
                Solicitar Cotización Gratis
              </a>
              <a href="#services" className="bg-white bg-opacity-10 hover:bg-opacity-20 border border-white text-white font-semibold py-4 px-8 rounded-lg text-center backdrop-blur-sm transition">
                Ver Servicios
              </a>
            </div>
          </div>
          
          <div className="flex-1 w-full max-w-md md:max-w-lg" id="contact">
            <QuoteForm />
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2 text-brand-primary">Seguridad Garantizada</h3>
              <p className="text-gray-600 text-sm">
                Duerme tranquilo sabiendo que nuestros técnicos certificados realizan trabajos que cumplen con todas las normativas, protegiendo tu propiedad y a tu familia.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2 text-brand-primary">Recupera tu Normalidad</h3>
              <p className="text-gray-600 text-sm">
                Sabemos que una avería interrumpe tu vida. Llegamos el mismo día para solucionar el problema de raíz, permitiéndote seguir con tu rutina sin estrés.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Hammer size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2 text-brand-primary">Inversión Inteligente</h3>
              <p className="text-gray-600 text-sm">
                Evita gastos recurrentes por malas reparaciones. Ofrecemos precios justos y soluciones duraderas que mantienen y aumentan el valor de tu inmueble.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-4">Nuestros Servicios</h2>
            <div className="w-24 h-1 bg-brand-accent mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Cada servicio está diseñado pensando en tu comodidad. No solo reparamos, mejoramos tu calidad de vida.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ServicesList.map((service, idx) => (
              <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group flex flex-col">
                <div className="h-56 overflow-hidden relative">
                  <img 
                    src={service.img} 
                    alt={service.type} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-brand-primary bg-opacity-20 group-hover:bg-opacity-10 transition"></div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-3 mb-3">
                    <service.icon className="text-brand-accent" size={24} />
                    <h3 className="text-xl font-bold text-brand-primary">{service.type}</h3>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">
                    {service.desc}
                  </p>
                  <a href="#contact" className="text-brand-accent font-semibold text-sm hover:text-orange-700 flex items-center gap-1 mt-auto">
                    Solicitar este servicio &rarr;
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16 bg-brand-primary text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Lo que dicen nuestros clientes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TestimonialsList.map((t) => (
              <div key={t.id} className="bg-brand-dark p-6 rounded-lg border border-gray-700 relative">
                <div className="absolute -top-4 left-6 bg-brand-accent p-2 rounded-full">
                  <Star fill="white" size={20} className="text-white" />
                </div>
                <p className="italic text-gray-300 mb-6 pt-4">"{t.text}"</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold">{t.name}</span>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill={i < t.rating ? "currentColor" : "none"} className={i < t.rating ? "" : "text-gray-600"} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Bar */}
      <section className="bg-brand-accent py-8">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left text-white">
          <div>
            <h3 className="text-2xl font-bold">¿Emergencia en casa?</h3>
            <p className="text-orange-100">Estamos listos para ayudarte ahora mismo.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 items-center">
             <div className="flex items-center gap-3">
                <div className="bg-white bg-opacity-20 p-2 rounded-full">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="text-xs uppercase opacity-80">Llámanos 24/7</div>
                  <div className="font-bold text-xl">(555) 012-3456</div>
                </div>
             </div>
             <div className="flex items-center gap-3">
                <div className="bg-white bg-opacity-20 p-2 rounded-full">
                  <Clock size={24} />
                </div>
                <div>
                  <div className="text-xs uppercase opacity-80">Horario</div>
                  <div className="font-bold text-lg">Lun-Sáb: 7am - 8pm</div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-dark text-gray-400 py-10 border-t border-gray-800">
        <div className="container mx-auto px-4 text-center md:text-left">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h4 className="text-white text-xl font-bold mb-2">ConstructPro</h4>
              <p className="text-sm max-w-xs mx-auto md:mx-0">
                Tu socio de confianza para mantenimiento residencial y comercial. Calidad garantizada en cada trabajo.
              </p>
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition">Términos de Servicio</a>
              <a href="#" className="hover:text-white transition">Política de Privacidad</a>
              <a href="#" className="hover:text-white transition">Contacto</a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-xs">
            &copy; {new Date().getFullYear()} ConstructPro Services. Todos los derechos reservados.
          </div>
        </div>
      </footer>

      {/* Floating AI Chat */}
      <AIChat />
    </div>
  );
}

export default App;