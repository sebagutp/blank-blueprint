import { useState } from "react";
import { IconArrowRight, IconChevronLeft, IconChevronRight, IconCheck, IconTrendingUp, IconUsers, IconShield, IconRocket, IconCpu, IconBolt, IconTarget, IconBrandWhatsapp } from "@tabler/icons-react";
import Marquee from "react-fast-marquee";
import { testimonios } from "../helpers/testimonios";

// Hero Section
export function InicioHero() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-primary-offwhite2)] px-4 py-24 sm:py-32 lg:py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Content */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl font-bold text-[var(--color-primary-purple)] sm:text-5xl lg:text-6xl">
              Convierte tus datos en{" "}
              <span className="relative">
                <span className="bg-[var(--color-primary-red)] px-2 py-1 text-white transform rotate-[-2deg] inline-block">
                  decisiones
                </span>
              </span>
            </h1>
            <p className="mt-8 text-lg text-[var(--color-primary-purple)]/80 sm:text-xl">
              ¿Y si tu empresa pudiera tomar mejores decisiones, más rápido, sin depender de analistas ni esperar semanas por reportes?
            </p>
            
            {/* CTAs */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:gap-6">
              <a
                href="#contacto"
                className="group inline-flex items-center justify-center rounded-2xl border-3 border-[var(--color-primary-purple)] bg-[var(--color-primary-red)] px-8 py-4 text-lg font-bold text-white shadow-[0_0_0_0_var(--color-primary-purple)] transition-all duration-150 ease-in-out hover:translate-x-[3px] hover:translate-y-[-3px] hover:shadow-[-3px_6px_0_0_var(--color-primary-purple)] active:translate-x-[0px] active:translate-y-[0px] active:shadow-[0_0_0_0_var(--color-primary-purple)]"
              >
                Solicita una demo acá
                <IconArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <a
                href="https://wa.me/56990784008"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-2xl border-3 border-[var(--color-primary-purple)] bg-white px-8 py-4 text-lg font-bold text-[var(--color-primary-purple)] shadow-[0_0_0_0_var(--color-primary-purple)] transition-all duration-150 ease-in-out hover:translate-x-[3px] hover:translate-y-[-3px] hover:shadow-[-3px_6px_0_0_var(--color-primary-purple)] active:translate-x-[0px] active:translate-y-[0px] active:shadow-[0_0_0_0_var(--color-primary-purple)]"
              >
                💬 WhatsApp
              </a>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              <img
                src="/hero_DTW.png"
                alt="Datawalt Hero"
                className="h-auto w-full max-w-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Platform Description Section
export function InicioPlatformDescription() {
  return (
    <section className="relative z-30 px-4 py-5 sm:px-6 lg:px-8 -mt-20 bg-[var(--color-primary-offwhite2)]">
      <div className="mx-auto max-w-4xl">
        <div className="bg-white rounded-3xl p-8 sm:p-12 text-center shadow-xl">
          <p className="text-base font-semibold text-[var(--color-primary-purple)] sm:text-lg leading-relaxed">
            Somos una plataforma Saas sin fricción que se conecta a tu ERP y fuentes de datos empresarial, teniendo la capacidad de generar reportes, planificación de tus operaciones y la posibilidad de hablar con tus datos en lenguaje natural.
          </p>
        </div>
      </div>
    </section>
  );
}

// Data Carousel Section
export function InicioDataCarousel() {
  const dataStats = [
    "+2.000 usuarios activos diarios",
    "-85% en tiempos de cierre y reportería", 
    "100% consolidación de datos",
    "6 años de relaciones estratégicas activas",
    "Presencia en 3 países con una sola plataforma"
  ];

  return (
    <section className="relative z-10 bg-[var(--color-primary-offwhite2)] py-6">
      <Marquee speed={50} gradient={false}>
        {dataStats.map((stat, index) => (
          <div key={index} className="mx-8 flex items-center">
            <div className="rounded-full border-3 border-white bg-white px-6 py-3">
              <span className="text-lg font-bold text-[var(--color-primary-purple)]">
                {stat}
              </span>
            </div>
          </div>
        ))}
      </Marquee>
    </section>
  );
}

// Companies Carousel Section
export function InicioCompaniesCarousel() {
  const companies = [
    { name: "Coca Cola", logo: "/companies/coca-cola.png" },
    { name: "Bagó", logo: "/companies/bago.png" },
    { name: "TTM", logo: "/companies/ttm.png" },
    { name: "O'Neill", logo: "/companies/oneill.png" },
    { name: "Labococh", logo: "/companies/labococh.png" },
    { name: "RCM", logo: "/companies/rcm.png" },
  ];

  return (
    <section className="relative z-10 bg-[var(--color-primary-red)] py-8">
      <Marquee speed={40} direction="right" gradient={false}>
        {companies.map((company, index) => (
          <div key={index} className="mx-12 flex items-center">
            <div className="flex h-20 w-32 items-center justify-center rounded-xl bg-white p-4">
              <img
                src={company.logo}
                alt={company.name}
                className="max-h-full max-w-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          </div>
        ))}
      </Marquee>
    </section>
  );
}

// Benefits Section
export function InicioBenefits() {
  const benefits = [
    {
      icon: <IconTarget size={32} />,
      title: "Dashboards y reportes",
      description: "Tableros preconfigurados para cada departamento, listos y accionables."
    },
    {
      icon: <IconCpu size={32} />,
      title: "Forecast, predicciones y recomendaciones",
      description: "Nuestro módulo de heuristics permite optimizar y proyectar operaciones, ventas y costos."
    },
    {
      icon: <IconTrendingUp size={32} />,
      title: "Reducción de costos operativos y analíticos",
      description: "Nuestra solución te entrega una base sólida de data, reportes y vizualización que ejecuta tareas equivalentes a 2 analistas senior."
    },
    {
      icon: <IconRocket size={32} />,
      title: "Implementación en solo 7 días",
      description: "De nos conectamos a tu ERP de manera nativa, sin necesidad de integraciones complejas, ni de tiempo de tu equipo con una pieza que ya tiene más de 8 años de evolución."
    },
    {
      icon: <IconShield size={32} />,
      title: "Instancia dedicada con branding propio",
      description: "Tu plataforma personalizada y segura, con perfilamiento y módulo de facturación para que tengas el detalle de todo en ella."
    },
    {
      icon: <IconUsers size={32} />,
      title: "Especialización en industrias clave",
      description: "Hemos trabajado con Retail, manufactura, minería, farmaceutica, distribución, entre otros. Entendiendo sus desafíos y necesidades específicas."
    }
  ];

  return (
    <section className="px-4 py-24 sm:py-32 sm:px-6 lg:px-8 bg-[var(--color-primary-offwhite2)]">
      <div className="mx-auto max-w-7xl">
        {/* Header with Title, Description and Image */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center mb-20">
          {/* Left: Title and Description (2/3 width on large screens) */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-[var(--color-primary-purple)] sm:text-4xl mb-6">
              ¿Qué hacemos?
            </h2>
            <p className="text-lg text-[var(--color-primary-purple)]/80 sm:text-xl leading-relaxed">
              Somos una plataforma Saas sin fricción que se conecta a tu ERP y fuentes de datos empresarial, teniendo la capacidad de generar reportes, planificación de tus operaciones y la posibilidad de hablar con tus datos en lenguaje natural.
            </p>
          </div>

          {/* Right: Image (1/3 width on large screens) */}
          <div className="lg:col-span-1 order-first lg:order-last">
            <img
              src="/PC-Dashboard2.png"
              alt="Dashboard Datawalt"
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* Benefits Cards */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="rounded-2xl bg-white/60 backdrop-blur-sm p-6 shadow-sm border border-[var(--color-primary-purple)]/10 hover:shadow-md transition-all duration-300"
            >
              <div className="grid grid-cols-[auto_1fr_auto] gap-4 items-start">
                {/* Number Circle */}
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-[var(--color-primary-red)] text-white text-sm font-bold flex items-center justify-center">
                    {index + 1}
                  </div>
                </div>

                {/* Content Column */}
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-[var(--color-primary-purple)] mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-[var(--color-primary-purple)]/80 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>

                {/* Icon Column */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-[var(--color-primary-offwhite)] flex items-center justify-center text-[var(--color-primary-red)]">
                    {benefit.icon}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Product 1: Datawalt BI Section
export function InicioProduct1() {
  const includes = [
    "Dashboards por área",
    "Reportes automatizados", 
    "Integración con ERP",
    "Filtros, exportación, alertas",
    "Acceso multiusuario"
  ];

  const benefits = [
    "Visibilidad total en tiempo real",
    "Menos tareas manuales", 
    "Decisiones más rápidas",
    "Ahorro en recursos TI"
  ];

  const erpLogos = [
    { name: "Odoo", logo: "/Logo_odoo.png" },
    { name: "SAP B1", logo: "/logo_sapb1.png" },
    { name: "Softland", logo: "/logo_softland.png" }
  ];

  return (
    <section className="px-4 py-28 sm:py-36 sm:px-6 lg:px-8 bg-white">
      <div className="mx-auto max-w-7xl">
        {/* Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column: Content */}
          <div className="flex flex-col justify-center text-left h-full">
            {/* Title */}
            <h2 className="text-3xl font-bold text-[var(--color-primary-purple)] sm:text-4xl mb-4">
              Datawalt Business Intelligence
            </h2>

            {/* Subtitle */}
           <h3 className="text-xl font-medium text-[var(--color-primary-gray)] mb-4">
              Reportes automatizados. Decisiones inteligentes.
            </h3>

            {/* Description */}
            <div className="mb-8">
              <p className="text-lg text-[var(--color-primary-purple)]/80 leading-relaxed">
                {benefits.join('. ')}.
              </p>
            </div>

            {/* Bubbles */}
            <div className="flex flex-wrap gap-3 mb-8">
              {includes.map((item, index) => (
                <div
                  key={index}
                  className="rounded-full border-2 border-[var(--color-primary-purple)] bg-[var(--color-primary-offwhite2)] px-4 py-2 shadow-[2px_2px_0_0_var(--color-primary-purple)] transition-all duration-200 hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
                >
                  <span className="text-[var(--color-primary-purple)] font-semibold text-sm">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#contacto"
                className="flex cursor-pointer items-center justify-center border-2 border-[var(--color-primary-purple)] bg-[var(--color-primary-red)] px-6 py-3 text-white font-semibold shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
              >
                Solicita una demostración
              </a>
              
              <a
                href="https://wa.me/56990784008"
                target="_blank"
                rel="noopener noreferrer"
                className="flex cursor-pointer items-center justify-center border-2 border-[var(--color-primary-purple)] bg-white px-6 py-3 text-[var(--color-primary-purple)] font-semibold shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
              >
                <IconBrandWhatsapp size={20} className="mr-2" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Right Column: Image and ERPs */}
          <div>
            {/* Main Image */}
            <div className="mb-8">
              <img
                src="/PC-Dashboard.png"
                alt="Dashboard Datawalt BI"
                className="w-full h-auto"
              />
            </div>

            {/* ERP Integration Text */}
            <div className="text-center mb-6">
              <p className="text-lg font-bold text-[var(--color-primary-purple)]">
                Se conecta con los siguientes ERP
              </p>
            </div>

            {/* ERP Logos Carousel */}
            <div className="flex justify-center">
              <Marquee speed={30} gradient={false} className="max-w-lg">
                {erpLogos.map((erp, index) => (
                  <div key={index} className="mx-8 flex items-center">
                    <img
                      src={erp.logo}
                      alt={erp.name}
                      className="h-12 w-auto object-contain"
                    />
                  </div>
                ))}
              </Marquee>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Product 2: Heuristics Section  
export function InicioProduct2() {
  const includes = [
    "Proyección de demanda",
    "Optimización de inventarios", 
    "Simulación financiera",
    "Alertas de stock",
    "Modelos ajustables"
  ];

  const benefits = [
    "Menos quiebres y sobrecostos",
    "Mejor planificación", 
    "Decisiones basadas en datos",
    "Alineación entre áreas"
  ];

  const capabilities = [
    "Forecast",
    "Replenishment", 
    "Production",
    "Assortment",
    "Cash Flow",
    "Revenue Management",
    "Path to Guidance"
  ];

  return (
    <section className="px-4 py-28 sm:py-36 sm:px-6 lg:px-8 bg-[var(--color-primary-offwhite2)]">
      <div className="mx-auto max-w-7xl">
        {/* Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column: Image and Capabilities */}
          <div>
            {/* Main Image */}
            <div className="mb-8">
              <img
                src="/Proyeccion.png"
                alt="Proyección y optimización inteligente"
                className="w-full h-auto"
              />
            </div>

            {/* Capabilities Text */}
            <div className="text-center mb-6">
              <p className="text-lg font-bold text-[var(--color-primary-purple)]">
                Podrás desbloquear
              </p>
            </div>

            {/* Capabilities Carousel */}
            <div className="flex justify-center">
              <Marquee speed={40} gradient={false} className="max-w-lg">
                {capabilities.map((capability, index) => (
                  <div key={index} className="mx-6 flex items-center">
                    <span className="text-lg font-bold text-[var(--color-primary-red)] whitespace-nowrap">
                      {capability}
                    </span>
                  </div>
                ))}
              </Marquee>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="flex flex-col justify-center text-left h-full">
            {/* Title */}
            <h2 className="text-3xl font-bold text-[var(--color-primary-purple)] sm:text-4xl mb-4">
              Predicción y optimización
            </h2>

            {/* Subtitle */}
            <h3 className="text-xl font-medium text-[var(--color-primary-gray)] mb-4">
              Decisiones inteligentes, basadas en datos.
            </h3>

            {/* Description */}
            <div className="mb-8">
              <p className="text-lg text-[var(--color-primary-purple)]/80 leading-relaxed">
                {benefits.join('. ')}.
              </p>
            </div>

            {/* Bubbles */}
            <div className="flex flex-wrap gap-3 mb-8">
              {includes.map((item, index) => (
                <div
                  key={index}
                  className="rounded-full border-2 border-[var(--color-primary-purple)] bg-[var(--color-primary-offwhite2)] px-4 py-2 shadow-[2px_2px_0_0_var(--color-primary-purple)] transition-all duration-200 hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
                >
                  <span className="text-[var(--color-primary-purple)] font-semibold text-sm">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#contacto"
                className="flex cursor-pointer items-center justify-center border-2 border-[var(--color-primary-purple)] bg-[var(--color-primary-red)] px-6 py-3 text-white font-semibold shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
              >
                Conversemos
              </a>
              
              <a
                href="https://wa.me/56990784008"
                target="_blank"
                rel="noopener noreferrer"
                className="flex cursor-pointer items-center justify-center border-2 border-[var(--color-primary-purple)] bg-white px-6 py-3 text-[var(--color-primary-purple)] font-semibold shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
              >
                <IconBrandWhatsapp size={20} className="mr-2" />
                Escríbenos
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Product 3: Agents Section
export function InicioProduct3() {
  const includes = [
    "Chat empresarial con KPIs",
    "Generación de insights", 
    "Automatización de tareas",
    "Integración con canales",
    "Entrenamiento personalizado"
  ];

  const description = "¿Y si pudieras hablar con tus reportes como lo harías con un analista experto? Agents es el módulo de inteligencia artificial de Datawalt que permite interpretar dashboards, explicar proyecciones y automatizar tareas complejas usando lenguaje natural. Asistentes virtuales que entienden tu negocio, responden con precisión y te ayudan a decidir mejor. Conversa con tus datos. Decide con confianza.";

  const capabilities = [
    "Reportes financieros",
    "Indicadores", 
    "Calibra su creatividad",
    "Resumen y proyecciones"
  ];

  return (
    <section className="px-4 py-28 sm:py-36 sm:px-6 lg:px-8 bg-white">
      <div className="mx-auto max-w-7xl">
        {/* Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column: Content */}
          <div className="flex flex-col justify-center text-left h-full">
            {/* Title */}
            <h2 className="text-3xl font-bold text-[var(--color-primary-purple)] sm:text-4xl mb-4">
              Agents
            </h2>

            {/* Subtitle */}
            <h3 className="text-xl font-medium text-[var(--color-primary-gray)] mb-4">
              IA conversacional entrenada con tus propios datos.
            </h3>

            {/* Description */}
            <div className="mb-8">
              <p className="text-lg text-[var(--color-primary-purple)]/80 leading-relaxed">
                {description}
              </p>
            </div>

            {/* Bubbles */}
            <div className="flex flex-wrap gap-3 mb-8">
              {includes.map((item, index) => (
                <div
                  key={index}
                  className="rounded-full border-2 border-[var(--color-primary-purple)] bg-[var(--color-primary-offwhite2)] px-4 py-2 shadow-[2px_2px_0_0_var(--color-primary-purple)] transition-all duration-200 hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
                >
                  <span className="text-[var(--color-primary-purple)] font-semibold text-sm">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#contacto"
                className="flex cursor-pointer items-center justify-center border-2 border-[var(--color-primary-purple)] bg-[var(--color-primary-red)] px-6 py-3 text-white font-semibold shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
              >
                Te lo mostramos acá
              </a>
              
              <a
                href="https://wa.me/56990784008"
                target="_blank"
                rel="noopener noreferrer"
                className="flex cursor-pointer items-center justify-center border-2 border-[var(--color-primary-purple)] bg-white px-6 py-3 text-[var(--color-primary-purple)] font-semibold shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
              >
                <IconBrandWhatsapp size={20} className="mr-2" />
                Más información
              </a>
            </div>
          </div>

          {/* Right Column: Video and Capabilities */}
          <div>
            {/* Main Video */}
            <div className="mb-8">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-auto"
              >
                <source src="/Agent.mp4" type="video/mp4" />
                Tu navegador no soporta la reproducción de video.
              </video>
            </div>

            {/* Capabilities Text */}
            <div className="text-center mb-6">
              <p className="text-lg font-bold text-[var(--color-primary-purple)]">
                Hablar con tus datos
              </p>
            </div>

            {/* Capabilities Carousel */}
            <div className="flex justify-center">
              <Marquee speed={35} gradient={false} className="max-w-lg">
                {capabilities.map((capability, index) => (
                  <div key={index} className="mx-6 flex items-center">
                    <span className="text-lg font-bold text-[var(--color-primary-red)] whitespace-nowrap">
                      {capability}
                    </span>
                  </div>
                ))}
              </Marquee>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Testimonials Section
export function InicioTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonio = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonios.length);
  };

  const prevTestimonio = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonios.length) % testimonios.length);
  };

  const currentTestimonio = testimonios[currentIndex]!;

  return (
    <section className="px-4 py-28 sm:py-36 sm:px-6 lg:px-8 bg-[var(--color-primary-offwhite2)]">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[var(--color-primary-purple)] sm:text-4xl">
            Lo que dicen nuestros clientes
          </h2>
        </div>

        <div className="relative">
          <div className="rounded-3xl border-4 border-[var(--color-primary-purple)] bg-white p-8 shadow-[8px_8px_0_0_var(--color-primary-purple)]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {/* Testimonio */}
              <div className="flex flex-col justify-center">
                <div className="mb-6">
                  <div className="flex items-center mb-4">
                    <img
                      src={currentTestimonio.logo}
                      alt={currentTestimonio.empresa}
                      className="h-12 w-auto mr-4"
                    />
                    <div>
                      <h4 className="text-lg font-bold text-[var(--color-primary-purple)]">
                        {currentTestimonio.empresa}
                      </h4>
                      <p className="text-sm text-[var(--color-primary-purple)]/70">
                        {currentTestimonio.categoria}
                      </p>
                    </div>
                  </div>
                  
                  <blockquote className="text-xl text-[var(--color-primary-purple)] italic mb-4">
                    &ldquo;{currentTestimonio.testimonio}&rdquo;
                  </blockquote>
                  
                  <div className="flex items-center">
                    <img
                      src={currentTestimonio.imagen}
                      alt={currentTestimonio.persona}
                      className="h-12 w-12 rounded-full mr-4 object-cover"
                    />
                    <div>
                      <p className="font-bold text-[var(--color-primary-purple)]">
                        {currentTestimonio.persona}
                      </p>
                      <p className="text-sm text-[var(--color-primary-purple)]/70">
                        {currentTestimonio.cargo}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* KPIs */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {currentTestimonio.kpis.map((kpi, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border-2 border-[var(--color-primary-purple)]/30 bg-[var(--color-primary-salmon)] p-4 text-center"
                  >
                    <div className="text-2xl font-bold text-[var(--color-primary-purple)]">
                      {kpi.valor}
                    </div>
                    <div className="text-sm text-[var(--color-primary-purple)]/80">
                      {kpi.texto}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-center items-center mt-8 space-x-4">
              <button
                onClick={prevTestimonio}
                className="rounded-full border-2 border-[var(--color-primary-purple)] bg-white p-2 text-[var(--color-primary-purple)] hover:bg-[var(--color-primary-purple)] hover:text-white transition-colors"
              >
                <IconChevronLeft size={24} />
              </button>
              
              <div className="flex space-x-2">
                {testimonios.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-3 w-3 rounded-full transition-colors ${
                      index === currentIndex
                        ? "bg-[var(--color-primary-red)]"
                        : "bg-[var(--color-primary-purple)]/30"
                    }`}
                  />
                ))}
              </div>
              
              <button
                onClick={nextTestimonio}
                className="rounded-full border-2 border-[var(--color-primary-purple)] bg-white p-2 text-[var(--color-primary-purple)] hover:bg-[var(--color-primary-purple)] hover:text-white transition-colors"
              >
                <IconChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Pricing Section
export function InicioPricing() {
  const plans = [
    {
      product: "Datawalt App",
      price: "35 UF",
      includes: "Dashboards, integración ERP, reportes"
    },
    {
      product: "Heuristics",
      price: "25 UF", 
      includes: "Modelos predictivos, optimización"
    },
    {
      product: "Agents",
      price: "25 UF",
      includes: "Agentes conversacionales, automatización"
    }
  ];

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[var(--color-primary-purple)] sm:text-4xl">
            💸 Planes simples, resultados poderosos
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="group rounded-3xl border-4 border-[var(--color-primary-purple)] bg-[var(--color-primary-offwhite2)] p-8 shadow-[0_0_0_0_var(--color-primary-purple)] transition-all duration-300 hover:translate-x-[4px] hover:translate-y-[-4px] hover:shadow-[-4px_8px_0_0_var(--color-primary-purple)]"
            >
              <div className="text-center">
                <h3 className="text-xl font-bold text-[var(--color-primary-purple)] mb-4">
                  {plan.product}
                </h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-[var(--color-primary-red)]">
                    {plan.price}
                  </span>
                  <span className="text-[var(--color-primary-purple)]/70 ml-2">
                    /mes
                  </span>
                </div>
                <p className="text-[var(--color-primary-purple)]/80 mb-8">
                  {plan.includes}
                </p>
                <a
                  href="#contacto"
                  className="inline-flex w-full items-center justify-center rounded-2xl border-3 border-[var(--color-primary-purple)] bg-[var(--color-primary-red)] px-6 py-3 font-bold text-white shadow-[0_0_0_0_var(--color-primary-purple)] transition-all duration-150 ease-in-out hover:translate-x-[2px] hover:translate-y-[-2px] hover:shadow-[-2px_4px_0_0_var(--color-primary-purple)]"
                >
                  👉 Solicitar cotización
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Onboarding Section
export function InicioOnboarding() {
  const erpLogos = [
    { name: "SAP Business One", logo: "/logo_sapb1.png" },
    { name: "Odoo", logo: "/Logo_odoo.png" },
    { name: "Softland", logo: "/logo_softland.png" }
  ];

  const includes = [
    "Integración al ERP",
    "Dashboards automatizados por área",
    "Plataforma dedicada con branding propio", 
    "URL personalizada",
    "Perfilamiento de usuarios"
  ];

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8 bg-[var(--color-primary-offwhite2)]">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-[var(--color-primary-purple)] sm:text-4xl lg:text-5xl mb-6">
            Onboarding Cero. Integración sin costos, sin fricciones.
          </h2>
          
          <p className="text-xl text-[var(--color-primary-purple)]/90 mb-8 max-w-4xl mx-auto leading-relaxed">
            Antes, conectar tu ERP a una plataforma BI costaba entre 250 y 500 UF y podía tomar meses. Hoy, con Datawalt, lo haces en días. Gratis.
          </p>

          {/* Savings Highlight */}
          <div className="relative inline-block mb-12">
            <span className="text-2xl font-bold text-[var(--color-primary-purple)] relative">
              💰 Ahorra hasta 500 UF contratando Datawalt este mes
              <svg
                className="absolute -bottom-2 left-0 w-full h-3 overflow-visible"
                viewBox="0 0 400 12"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="underlineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="var(--color-primary-red)" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="var(--color-primary-red)" stopOpacity="1" />
                    <stop offset="100%" stopColor="var(--color-primary-red)" stopOpacity="0.8" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
                    <feMerge> 
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                <path
                  d="M5 8 Q200 2 395 8 Q200 10 5 8"
                  fill="none"
                  stroke="url(#underlineGradient)"
                  strokeWidth="3"
                  filter="url(#glow)"
                  className="animate-pulse"
                />
              </svg>
            </span>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Left Column: Description */}
          <div>
            <h3 className="text-2xl font-bold text-[var(--color-primary-purple)] mb-6">
              ¿Qué es el onboarding?
            </h3>
            
            <p className="text-lg text-[var(--color-primary-purple)]/80 leading-relaxed mb-6">
              El onboarding es el proceso de conexión entre los ERP y la plataforma BI. Datawalt desarrolló <strong>Warp</strong>, una pieza de ingeniería que extrae, transforma y tabula los datos del ERP en un repositorio seguro y exclusivo para cada empresa.
            </p>
            
            <p className="text-lg text-[var(--color-primary-purple)]/80 leading-relaxed mb-6">
              Este proceso, que antes era un desarrollo a medida, ahora está estandarizado para <strong>SAP Business One, Odoo y Softland</strong>, y se está ampliando a más ERPs.
            </p>
            
            <div className="rounded-xl border-3 border-[var(--color-primary-purple)] bg-white p-6 shadow-[3px_3px_0_0_var(--color-primary-purple)]">
              <p className="text-lg font-semibold text-[var(--color-primary-purple)] mb-2">
                🎉 Desde este mes, el onboarding es <span className="text-[var(--color-primary-red)]">100% gratuito</span>
              </p>
              <p className="text-[var(--color-primary-purple)]/80">
                Solo se paga el fee mensual de BI.
              </p>
            </div>
          </div>

          {/* Right Column: ERPs and Includes */}
          <div>
            <h3 className="text-2xl font-bold text-[var(--color-primary-purple)] mb-6 text-center">
              ERPs compatibles
            </h3>
            
            <div className="grid grid-cols-3 gap-8 mb-10">
              {erpLogos.map((erp, index) => (
                <div key={index} className="flex items-center justify-center p-4 transition-transform duration-200 hover:scale-110">
                  <img
                    src={erp.logo}
                    alt={erp.name}
                    className="h-16 w-auto object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>
              ))}
            </div>

            <h4 className="text-xl font-bold text-[var(--color-primary-purple)] mb-4">
              ✨ Incluye:
            </h4>
            
            <div className="grid grid-cols-1 gap-3">
              {includes.map((item, index) => (
                <div key={index} className="flex items-center">
                  <IconCheck size={20} className="text-[var(--color-primary-red)] mr-3 flex-shrink-0" />
                  <span className="text-[var(--color-primary-purple)]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="#contacto"
            className="inline-flex cursor-pointer items-center justify-center rounded-2xl border-3 border-[var(--color-primary-purple)] bg-[var(--color-primary-red)] px-10 py-4 text-xl font-bold text-white shadow-[6px_6px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[9px_9px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[4px_4px_0_0_var(--color-primary-purple)]"
          >
            🚀 Solicita tu demo sin costo
          </a>
        </div>
      </div>
    </section>
  );
}