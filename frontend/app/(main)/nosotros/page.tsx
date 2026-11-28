"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShieldCheck,
  Rocket,
  Handshake,
  TrendingUp,
  Award,
  Users,
  Building,
  Target,
  Compass,
  Briefcase,
  Send,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  DollarSign,
  FileText,
  HelpCircle,
  ChevronDown,
  ArrowRight,
  Globe,
  MessageSquare
} from 'lucide-react';
import { Button } from '@/components/atoms/Button';
import { Input } from '@/components/atoms/Input';
import { Textarea } from '@/components/atoms/Textarea';
import { FormField } from '@/components/molecules/FormField';

export default function SobreNosotrosPage() {
  // Estado para formulario de contacto / soporte
  const [contactForm, setContactForm] = useState({
    nombre: '',
    email: '',
    telefono: '',
    tipo: 'soporte', // 'soporte', 'asesoria', 'inversion', 'prensa'
    mensaje: ''
  });
  const [contactSent, setContactSent] = useState(false);

  // Estado para postulación a ofertas de trabajo
  const [careerForm, setCareerForm] = useState({
    nombre: '',
    email: '',
    telefono: '',
    puesto: 'Asesor Inmobiliario Senior - La Paz',
    linkedin: '',
    mensaje: ''
  });
  const [careerSent, setCareerSent] = useState(false);

  // Estado para el formulario de inversionistas
  const [investorForm, setInvestorForm] = useState({
    nombre: '',
    organizacion: '',
    email: '',
    telefono: '',
    rangoInversion: '$10,000 - $50,000 USD',
    mensaje: ''
  });
  const [investorSent, setInvestorSent] = useState(false);

  // FAQ acordeón activo
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.nombre || !contactForm.email || !contactForm.mensaje) return;
    setContactSent(true);
    setTimeout(() => {
      setContactSent(false);
      setContactForm({ nombre: '', email: '', telefono: '', tipo: 'soporte', mensaje: '' });
    }, 6000);
  };

  const handleCareerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!careerForm.nombre || !careerForm.email || !careerForm.telefono) return;
    setCareerSent(true);
    setTimeout(() => {
      setCareerSent(false);
      setCareerForm({
        nombre: '',
        email: '',
        telefono: '',
        puesto: 'Asesor Inmobiliario Senior - La Paz',
        linkedin: '',
        mensaje: ''
      });
    }, 6000);
  };

  const handleInvestorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!investorForm.nombre || !investorForm.email || !investorForm.telefono) return;
    setInvestorSent(true);
    setTimeout(() => {
      setInvestorSent(false);
      setInvestorForm({
        nombre: '',
        organizacion: '',
        email: '',
        telefono: '',
        rangoInversion: '$10,000 - $50,000 USD',
        mensaje: ''
      });
    }, 6000);
  };

  const faqs = [
    {
      q: '¿Cómo certifica InmoVAX la validez legal de un inmueble?',
      a: 'Verificamos el Folio Real ante el Registro de Derechos Reales, comprobamos la inexistencia de gravámenes, hipotecas no declaradas, anotaciones preventivas y corroboramos que los impuestos municipales se encuentren al día con el gobierno autónomo municipal.'
    },
    {
      q: '¿Qué es y cómo funciona el Cartel Inteligente con Código QR?',
      a: 'Cada propietario o agente que adquiere un plan InmoVAX recibe un cartel físico impermeable de alta durabilidad con un código QR único. Al escanearlo con cualquier teléfono móvil, el transeúnte accede al recorrido 3D, fotos HD, verificación legal y contacto directo del dueño sin intermediarios abusivos.'
    },
    {
      q: '¿InmoVAX cobra comisiones porcentuales sobre el valor de venta?',
      a: 'No. El modelo de InmoVAX rompe con el esquema tradicional del 3% al 5% de comisión. Cobramos planes transparentes y de bajo costo por publicación, asesoría legal notarial y cartelería inteligente. El propietario y el comprador ahorran miles de dólares en cada transacción.'
    },
    {
      q: '¿Cómo puedo agendar una reunión para invertir en el proyecto InmoVAX?',
      a: 'Puedes completar el formulario de Relaciones con Inversionistas en esta misma página o contactar a la gerencia ejecutiva a traves de inversiones@inmovax.com. Te proporcionaremos el Investor Deck, proyecciones financieras auditadas y agenda de reunión presencial o virtual.'
    }
  ];

  const ofertasEmpleo = [
    {
      titulo: 'Asesor Comercial e Inmobiliario',
      sede: 'La Paz (Zona Sur / Centro / El Alto)',
      tipo: 'Tiempo Completo / Híbrido',
      descripcion: 'Encargado del asesoramiento directo a propietarios para la activación de carteles QR, levantamiento fotográfico y coordinación de visitas cualificadas.',
      beneficios: 'Las comisiones más competitivas del mercado, cartera de prospectos cualificados y herramientas tecnológicas exclusivas.'
    },
    {
      titulo: 'Abogado Especialista en Derechos Reales',
      sede: 'La Paz (Oficina Central Calacoto)',
      tipo: 'Tiempo Completo',
      descripcion: 'Auditoría jurídica de folios reales, minutas de anticrético, compraventa, saneamiento de gravámenes y coordinación con notarías de fe pública.',
      beneficios: 'Salario competitivo acorde al mercado, capacitaciones corporativas continuas y crecimiento en el área PropTech legal.'
    },
    {
      titulo: 'Desarrollador Full Stack (Next.js / TypeScript)',
      sede: 'Remoto (Bolivia)',
      tipo: 'Tiempo Completo',
      descripcion: 'Evolución de la plataforma web, integración con mapas georreferenciados, pasarelas de pago QR multi-banco y microservicios en la nube.',
      beneficios: 'Flexibilidad de horario, equipo de innovación ágil y participación en productos de alto impacto nacional.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white pt-24 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-6">
            <Building className="w-4 h-4 text-blue-400" />
            PropTech Líder en Bolivia - Transparencia y Legalidad
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-6 leading-tight">
            Transformando el Futuro Inmobiliario de <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-amber-300">Bolivia</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed mb-10">
            InmoVAX es la plataforma tecnológica desarrollada por un equipo multidisciplinario de ingenieros, abogados y especialistas inmobiliarios paceños. Eliminamos intermediaciones abusivas y garantizamos certeza jurídica en cada anticrético, venta y alquiler.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="#contacto-soporte">
              <Button variant="accent" className="font-bold text-slate-950 px-6 py-3 shadow-lg shadow-amber-400/20">
                Contactar o Soporte
              </Button>
            </a>
            <a href="#inversionistas">
              <Button variant="outline" className="border-blue-400/40 text-blue-200 hover:bg-blue-900/40 font-bold px-6 py-3">
                Oportunidades de Inversión
              </Button>
            </a>
            <a href="#empleo">
              <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-white/10 font-bold px-6 py-3">
                Trabaja con Nosotros
              </Button>
            </a>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-12 border-t border-slate-800 text-left">
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-blue-400">+50</p>
              <p className="text-xs sm:text-sm text-slate-400 font-medium">Inmuebles Verificados en La Paz</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-amber-300">100%</p>
              <p className="text-xs sm:text-sm text-slate-400 font-medium">Auditoría en Derechos Reales</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-emerald-400">0%</p>
              <p className="text-xs sm:text-sm text-slate-400 font-medium">Comisiones Ocultas</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-sky-300">24/7</p>
              <p className="text-xs sm:text-sm text-slate-400 font-medium">Soporte Técnico y Asesoría</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUIÉNES SOMOS & LA EMPRESA CREADORA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-blue-600 font-bold text-sm tracking-wide uppercase mb-3">
              <Award className="w-4 h-4" />
              Nuestra Empresa y Origen
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-6">
              Nacidos en La Paz con visión de escala nacional e internacional
            </h2>
            <p className="text-slate-600 font-normal text-base leading-relaxed mb-4">
              <strong className="text-slate-900 font-bold">InmoVAX Bolivia Tech S.R.L.</strong> fue fundada con el propósito de resolver los tres dolores críticos del mercado inmobiliario boliviano: el fraude en anticréticos, la falta de verificación de folios reales y las comisiones desproporcionadas cobradas por agencias tradicionales.
            </p>
            <p className="text-slate-600 font-normal text-base leading-relaxed mb-6">
              Combinamos software de última generación (geolocalización satelital en alta precisión, recorridos interactivos y sincronización de datos con Supabase Cloud) con un equipo humano especializado en derecho notarial y registral. Nuestro centro de operaciones principal opera en la ciudad de La Paz y brinda cobertura en El Alto, Santa Cruz y Cochabamba.
            </p>

            <div className="space-y-3 border-l-4 border-blue-600 pl-4 py-1">
              <p className="text-slate-900 font-bold text-sm">
                Registro de Comercio de Bolivia (SEPREC): Matricula Vigente
              </p>
              <p className="text-slate-600 text-xs">
                Sede Central: Av. Ballivián, Edificio Torre Sur, Piso 5, Calacoto, La Paz - Bolivia.
              </p>
              <p className="text-slate-600 text-xs">
                Afiliados a la Red de Emprendimiento Tecnológico e Innovación PropTech Bolivia.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
                alt="Equipo directivo y tecnológico InmoVAX"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6">
                <div>
                  <span className="px-3 py-1 bg-amber-400 text-slate-950 font-extrabold text-xs rounded-full">
                    Sede Central La Paz
                  </span>
                  <p className="text-white font-bold text-lg mt-2">
                    Ingeniería de Software y Auditoría Inmobiliaria
                  </p>
                  <p className="text-slate-300 text-xs">
                    Comprometidos con la seguridad patrimonial de las familias bolivianas.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MISIÓN, VISIÓN Y VALORES */}
      <section className="bg-slate-100/80 py-20 px-4 sm:px-6 lg:px-8 border-y border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              Misión, Visión y Principios Fundamentales
            </h2>
            <p className="text-slate-600">
              Guiamos cada paso por pilares inquebrantables de ética, rigurosidad jurídica y excelencia tecnológica.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Misión */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-3">Nuestra Misión</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Empoderar a propietarios y buscadores de vivienda en Bolivia para realizar transacciones inmobiliarias directas, rápidas y 100% blindadas legalmente, mediante tecnología accesible y asesoría profesional sin comisiones distorsionadas.
              </p>
            </div>

            {/* Visión */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-6">
                <Compass className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-3">Nuestra Visión</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Convertirnos para el 2028 en el ecosistema PropTech de referencia en la región andina, liderando la estandarización digital de folios reales, la cartelería interactiva inteligente y los contratos seguros en el mercado inmobiliario.
              </p>
            </div>

            {/* Valores */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-3">Valores Inquebrantables</h3>
              <ul className="text-slate-600 text-sm space-y-2.5">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span><strong>Transparencia:</strong> Información real y sin letras chicas.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span><strong>Seguridad Jurídica:</strong> Cero tolerancia a folios dudosos.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span><strong>Innovación Práctica:</strong> Soluciones útiles para la gente.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. REDES SOCIALES Y CANALES OFICIALES (DAR CONFIANZA) */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-blue-900 via-slate-900 to-slate-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-blue-900/40">
          <div className="max-w-3xl mb-8">
            <span className="text-amber-400 font-extrabold text-xs uppercase tracking-wider">
              Canales Oficiales y Verificados
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-2 mb-3">
              Conéctate con la Comunidad InmoVAX en Redes Sociales
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Publicamos a diario análisis legales de Derechos Reales, tips para anticréticos seguros, nuevos inmuebles en La Paz y videos explicativos en nuestras plataformas oficiales:
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 border border-white/10 rounded-2xl p-4 transition-all text-center group"
            >
              <div className="w-10 h-10 mx-auto rounded-xl bg-blue-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <p className="font-bold text-white text-sm">Facebook</p>
              <p className="text-slate-400 text-xs">@InmoVaxBolivia</p>
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 border border-white/10 rounded-2xl p-4 transition-all text-center group"
            >
              <div className="w-10 h-10 mx-auto rounded-xl bg-pink-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <p className="font-bold text-white text-sm">Instagram</p>
              <p className="text-slate-400 text-xs">@inmovax.bo</p>
            </a>

            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 border border-white/10 rounded-2xl p-4 transition-all text-center group"
            >
              <div className="w-10 h-10 mx-auto rounded-xl bg-slate-800 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <p className="font-bold text-white text-sm">TikTok</p>
              <p className="text-slate-400 text-xs">@inmovax_tips</p>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 border border-white/10 rounded-2xl p-4 transition-all text-center group"
            >
              <div className="w-10 h-10 mx-auto rounded-xl bg-blue-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <p className="font-bold text-white text-sm">LinkedIn</p>
              <p className="text-slate-400 text-xs">InmoVAX Tech</p>
            </a>
          </div>
        </div>
      </section>

      {/* 5. SECCIÓN DE INVERSIONISTAS (POR SI ALGUIEN QUIERE INVERTIR) */}
      <section id="inversionistas" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24">
        <div className="bg-gradient-to-br from-amber-500/10 via-slate-50 to-blue-500/10 rounded-3xl p-8 sm:p-12 border-2 border-amber-400/40 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-400/20 text-amber-900 border border-amber-400/30 font-extrabold text-xs rounded-full uppercase mb-4">
                <TrendingUp className="w-4 h-4 text-amber-700" />
                Ronda Semilla / Alianzas Estratégicas
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
                ¿Deseas Invertir o Ser Socio Estratégico de InmoVAX?
              </h2>

              <p className="text-slate-600 text-base leading-relaxed mb-6 font-normal">
                El mercado inmobiliario en Bolivia moviliza anualmente cientos de millones de dólares en anticréticos y compraventas bajo métodos obsoletos e inseguros. InmoVAX digitaliza y lidera este cambio con un modelo de negocio validado, monetización diversificada (suscripciones de carteles QR, auditorías legales y planes inmobiliarios) y márgenes brutos superiores al 70%.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="p-4 bg-white rounded-2xl border border-slate-200">
                  <p className="font-bold text-slate-900 text-sm mb-1">Modelo de Ingresos B2C y B2B</p>
                  <p className="text-slate-600 text-xs">
                    Planes QR físicos, honorarios notariales automatizados y servicios premium a agentes.
                  </p>
                </div>
                <div className="p-4 bg-white rounded-2xl border border-slate-200">
                  <p className="font-bold text-slate-900 text-sm mb-1">Económicas Unitarias Positivas</p>
                  <p className="text-slate-600 text-xs">
                    Costo de adquisición eficiente gracias a la visibilidad física de los carteles en la calle.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link href="/presentacion">
                  <Button variant="primary" className="font-bold px-6 py-3">
                    Ver Pitch Completo y Diapositivas
                  </Button>
                </Link>
                <a
                  href="mailto:inversiones@inmovax.com?subject=Interes%20en%20Inversion%20InmoVAX"
                  className="text-slate-800 font-bold text-sm hover:text-blue-700 underline underline-offset-4 flex items-center gap-1.5"
                >
                  <Mail className="w-4 h-4" />
                  inversiones@inmovax.com
                </a>
              </div>
            </div>

            {/* Formulario de Inversionistas */}
            <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-lg">
              <h3 className="text-xl font-extrabold text-slate-900 mb-2">Solicitar Kit de Inversionista</h3>
              <p className="text-slate-500 text-xs mb-6">
                Recibe el Investor Deck confidencial, modelo financiero y propuesta de participación.
              </p>

              {investorSent ? (
                <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-6 rounded-2xl text-center animate-in fade-in">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
                  <p className="font-bold text-sm mb-1">¡Solicitud recibida con éxito!</p>
                  <p className="text-xs text-emerald-700">
                    Nuestro equipo de relaciones con inversionistas te contactará en menos de 24 horas con el Investor Deck oficial.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleInvestorSubmit} className="space-y-4">
                  <FormField label="Nombre y Apellidos">
                    <Input
                      type="text"
                      placeholder="Ej. Carlos Gutiérrez"
                      value={investorForm.nombre}
                      onChange={(e) => setInvestorForm({ ...investorForm, nombre: e.target.value })}
                      required
                    />
                  </FormField>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormField label="Teléfono / WhatsApp">
                      <Input
                        type="tel"
                        placeholder="+591 ..."
                        value={investorForm.telefono}
                        onChange={(e) => setInvestorForm({ ...investorForm, telefono: e.target.value })}
                        required
                      />
                    </FormField>
                    <FormField label="Correo Electrónico">
                      <Input
                        type="email"
                        placeholder="inversion@ejemplo.com"
                        value={investorForm.email}
                        onChange={(e) => setInvestorForm({ ...investorForm, email: e.target.value })}
                        required
                      />
                    </FormField>
                  </div>

                  <FormField label="Rango estimado de inversión">
                    <select
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={investorForm.rangoInversion}
                      onChange={(e) => setInvestorForm({ ...investorForm, rangoInversion: e.target.value })}
                    >
                      <option value="$5,000 - $10,000 USD">$5,000 - $10,000 USD (Ángel / Semilla inicial)</option>
                      <option value="$10,000 - $50,000 USD">$10,000 - $50,000 USD (Inversionista Estratégico)</option>
                      <option value="$50,000+ USD">$50,000+ USD (Fondo / Alianza Institucional)</option>
                    </select>
                  </FormField>

                  <FormField label="Mensaje o Interés">
                    <Textarea
                      className="h-20 text-sm"
                      placeholder="Indícanos tu experiencia o dudas clave..."
                      value={investorForm.mensaje}
                      onChange={(e) => setInvestorForm({ ...investorForm, mensaje: e.target.value })}
                    />
                  </FormField>

                  <Button type="submit" variant="accent" fullWidth className="font-bold py-3 text-slate-950">
                    Enviar Solicitud de Inversión
                  </Button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* 6. OFERTAS DE TRABAJO (BOLSA LABORAL) */}
      <section id="empleo" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-blue-600 font-bold text-sm tracking-wide uppercase mb-3">
            <Briefcase className="w-4 h-4" />
            Carrera y Talento
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Únete al Equipo que está Reinventando el Sector
          </h2>
          <p className="text-slate-600">
            Buscamos personas apasionadas, honestas y orientadas a resultados. Ofrecemos el mejor ambiente laboral, compensación por encima del mercado y tecnología de punta.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Lista de vacantes */}
          <div className="lg:col-span-7 space-y-4">
            {ofertasEmpleo.map((oferta, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-3xl border border-slate-200 hover:border-blue-400 transition-colors shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-lg font-extrabold text-slate-900">{oferta.titulo}</h3>
                  <span className="text-xs font-bold px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full">
                    {oferta.tipo}
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium mb-3 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {oferta.sede}
                </p>
                <p className="text-sm text-slate-600 mb-3 leading-relaxed">
                  {oferta.descripcion}
                </p>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-700">
                  <strong className="text-slate-900 font-bold">Beneficios: </strong>
                  {oferta.beneficios}
                </div>
              </div>
            ))}
          </div>

          {/* Formulario de Postulación */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md">
            <h3 className="text-xl font-extrabold text-slate-900 mb-2">Postulación Rápida</h3>
            <p className="text-slate-500 text-xs mb-6">
              Envía tus datos y nuestro departamento de Recursos Humanos se comunicará contigo.
            </p>

            {careerSent ? (
              <div className="bg-blue-50 border border-blue-300 text-blue-900 p-6 rounded-2xl text-center animate-in fade-in">
                <CheckCircle2 className="w-10 h-10 text-blue-600 mx-auto mb-2" />
                <p className="font-bold text-sm mb-1">¡Postulación recibida!</p>
                <p className="text-xs text-blue-700">
                  Hemos registrado tu perfil para el puesto. Revisaremos tu postulación en menos de 48 horas laborales.
                </p>
              </div>
            ) : (
              <form onSubmit={handleCareerSubmit} className="space-y-4">
                <FormField label="Nombre y Apellidos">
                  <Input
                    type="text"
                    placeholder="Ej. Ana Lucía Flores"
                    value={careerForm.nombre}
                    onChange={(e) => setCareerForm({ ...careerForm, nombre: e.target.value })}
                    required
                  />
                </FormField>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormField label="Celular / WhatsApp">
                    <Input
                      type="tel"
                      placeholder="70012345"
                      value={careerForm.telefono}
                      onChange={(e) => setCareerForm({ ...careerForm, telefono: e.target.value })}
                      required
                    />
                  </FormField>
                  <FormField label="Correo Electrónico">
                    <Input
                      type="email"
                      placeholder="ana@ejemplo.com"
                      value={careerForm.email}
                      onChange={(e) => setCareerForm({ ...careerForm, email: e.target.value })}
                      required
                    />
                  </FormField>
                </div>

                <FormField label="Puesto de Interés">
                  <select
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={careerForm.puesto}
                    onChange={(e) => setCareerForm({ ...careerForm, puesto: e.target.value })}
                  >
                    <option value="Asesor Comercial e Inmobiliario">Asesor Comercial e Inmobiliario</option>
                    <option value="Abogado Especialista en Derechos Reales">Abogado Especialista en Derechos Reales</option>
                    <option value="Desarrollador Full Stack (Next.js / TypeScript)">Desarrollador Full Stack (Next.js)</option>
                    <option value="Soporte y Atención al Cliente">Soporte y Atención al Cliente</option>
                  </select>
                </FormField>

                <FormField label="Enlace a CV o LinkedIn (Opcional)">
                  <Input
                    type="url"
                    placeholder="https://linkedin.com/in/..."
                    value={careerForm.linkedin}
                    onChange={(e) => setCareerForm({ ...careerForm, linkedin: e.target.value })}
                  />
                </FormField>

                <FormField label="¿Por qué te gustaría sumarte a InmoVAX?">
                  <Textarea
                    className="h-20 text-sm"
                    placeholder="Cuéntanos brevemente tu motivación y experiencia..."
                    value={careerForm.mensaje}
                    onChange={(e) => setCareerForm({ ...careerForm, mensaje: e.target.value })}
                  />
                </FormField>

                <Button type="submit" variant="primary" fullWidth className="font-bold py-3">
                  Enviar Postulación Laboral
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 7. UNIFICACIÓN: CONTACTO Y SOPORTE AL CLIENTE */}
      <section id="contacto-soporte" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-400/30 text-blue-300 font-bold text-xs rounded-full uppercase mb-3">
              <MessageSquare className="w-4 h-4" />
              Centro Unificado de Contacto y Soporte
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              ¿Cómo Podemos Ayudarte Hoy?
            </h2>
            <p className="text-slate-300">
              Ya sea que requieras soporte técnico con la plataforma, asesoría jurídica para un anticrético o información comercial, nuestro equipo está a tu disposición.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Canales directos de atención */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-slate-800/80 p-6 rounded-3xl border border-slate-700/60 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-white text-base">Sede Operativa Principal</h4>
                  <p className="text-slate-300 text-sm mt-1">
                    Av. Ballivián, Edificio Torre Sur, Piso 5, Calacoto.
                  </p>
                  <p className="text-slate-400 text-xs mt-1">La Paz, Bolivia</p>
                </div>
              </div>

              <div className="bg-slate-800/80 p-6 rounded-3xl border border-slate-700/60 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-white text-base">Atención Telefónica y WhatsApp</h4>
                  <p className="text-slate-300 text-sm mt-1">
                    Central: +591 765-43210
                  </p>
                  <p className="text-slate-400 text-xs mt-1">
                    Lunes a Viernes: 08:30 - 18:30 | Sábados: 09:00 - 13:00
                  </p>
                </div>
              </div>

              <div className="bg-slate-800/80 p-6 rounded-3xl border border-slate-700/60 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-600/20 text-amber-400 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-white text-base">Correos Electrónicos Oficiales</h4>
                  <p className="text-slate-300 text-sm mt-1">
                    Soporte General: <span className="text-amber-300">soporte@inmovax.com</span>
                  </p>
                  <p className="text-slate-300 text-sm">
                    Inversiones: <span className="text-amber-300">inversiones@inmovax.com</span>
                  </p>
                  <p className="text-slate-300 text-sm">
                    Legal y Notaría: <span className="text-amber-300">legal@inmovax.com</span>
                  </p>
                </div>
              </div>

              {/* Botón rápido a WhatsApp */}
              <a
                href="https://wa.me/59176543210?text=Hola%20InmoVAX,%20solicito%20soporte%20o%20informaci%C3%B3n"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold py-3.5 px-6 rounded-2xl transition-all shadow-lg shadow-emerald-500/20"
              >
                <Phone className="w-5 h-5" />
                Chatear Directo por WhatsApp (+591 765-43210)
              </a>

            </div>

            {/* Formulario Unificado de Contacto y Soporte */}
            <div className="lg:col-span-7 bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-2xl">
              <h3 className="text-2xl font-extrabold text-white mb-2">Enviar Mensaje a Soporte</h3>
              <p className="text-slate-300 text-sm mb-6">
                Completa el formulario y un asesor asignado te responderá por correo o WhatsApp.
              </p>

              {contactSent ? (
                <div className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 p-6 rounded-2xl text-center animate-in fade-in">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
                  <p className="font-bold text-base mb-1">¡Mensaje Enviado con Éxito!</p>
                  <p className="text-xs text-emerald-300">
                    Tu ticket de soporte ha sido generado. Nos pondremos en contacto contigo a la brevedad posible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField label="Nombre Completo">
                      <Input
                        type="text"
                        placeholder="Ej. Roberto Arce"
                        className="bg-slate-900 border-slate-700 text-white"
                        value={contactForm.nombre}
                        onChange={(e) => setContactForm({ ...contactForm, nombre: e.target.value })}
                        required
                      />
                    </FormField>

                    <FormField label="Número de Celular / WhatsApp">
                      <Input
                        type="tel"
                        placeholder="Ej. 76543210"
                        className="bg-slate-900 border-slate-700 text-white"
                        value={contactForm.telefono}
                        onChange={(e) => setContactForm({ ...contactForm, telefono: e.target.value })}
                        required
                      />
                    </FormField>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField label="Correo Electrónico">
                      <Input
                        type="email"
                        placeholder="correo@ejemplo.com"
                        className="bg-slate-900 border-slate-700 text-white"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        required
                      />
                    </FormField>

                    <FormField label="Motivo del Mensaje">
                      <select
                        className="w-full px-3 py-2 text-sm border border-slate-700 rounded-xl bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={contactForm.tipo}
                        onChange={(e) => setContactForm({ ...contactForm, tipo: e.target.value })}
                      >
                        <option value="soporte">Soporte Técnico / Problema en Web</option>
                        <option value="asesoria">Asesoría Legal / Folio Real</option>
                        <option value="publicar">Consulta sobre Planes y Cartel QR</option>
                        <option value="inversion">Oportunidad de Negocio / Inversión</option>
                        <option value="otro">Otro Asunto</option>
                      </select>
                    </FormField>
                  </div>

                  <FormField label="Detalle de tu Consulta o Solicitud">
                    <Textarea
                      className="h-28 bg-slate-900 border-slate-700 text-white text-sm"
                      placeholder="Describe aquí tu consulta o requerimiento con el mayor detalle posible..."
                      value={contactForm.mensaje}
                      onChange={(e) => setContactForm({ ...contactForm, mensaje: e.target.value })}
                      required
                    />
                  </FormField>

                  <Button type="submit" variant="accent" fullWidth className="font-bold py-3 text-slate-950">
                    Enviar Mensaje a Soporte e InmoVAX
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 8. PREGUNTAS FRECUENTES (FAQ) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-blue-600 font-bold text-sm tracking-wide uppercase mb-2">
            <HelpCircle className="w-4 h-4" />
            Transparencia Total
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Preguntas Frecuentes sobre InmoVAX
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full px-6 py-4 text-left font-bold text-slate-900 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 transition-transform ${openFaq === idx ? 'rotate-180 text-blue-600' : ''}`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
