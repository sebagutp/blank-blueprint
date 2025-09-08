import Head from "next/head";
import Link from "next/link";
import { Navbar } from "../../components/Navbar";
import { FooterSection } from "../../components/Footer";
import { ImageContentSection } from "../../components/ImageContentSection";
import { ProductSection } from "../../components/ProductSection";
import { 
  IconArrowRight, 
  IconCrystalBall,
  IconChartArrowsVertical,
  IconZoomCode,
  IconFocus,
  IconBrandWhatsapp,
  IconCalendar,
  IconMail,
  IconShield,
  IconBrain,
  IconShoppingBag,
  IconBuildingFactory2,
  IconTruck,
  IconShoppingCart
} from "@tabler/icons-react";
import Marquee from "react-fast-marquee";

export default function HeuristicsPage() {

  const handleDemoClick = () => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: "heuristics_demo_click" });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  const handleWhatsAppClick = () => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: "heuristics_whatsapp_click" });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  const handleContactClick = () => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: "heuristics_contact_click" });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  const handleModuleDemoClick = (moduleName: string) => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: `heuristics_${moduleName}_demo_click` });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  const handleModuleWhatsAppClick = (moduleName: string) => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: `heuristics_${moduleName}_whatsapp_click` });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  // Industries data for ImageContentSection  
  const industriesData = [
    {
      id: "retail",
      titulo: "Retail",
      descripcion: "Predice demanda, optimiza inventarios y maximiza rotación por m². Reduce quiebres de stock, optimiza mix de productos y mejora márgenes con inteligencia predictiva específica para retail.",
      imagen: "/PC-Dashboard.png",
      icono: <IconShoppingBag size={24} />
    },
    {
      id: "manufactura",
      titulo: "Manufactura", 
      descripcion: "Planifica producción, maximiza capacidad y gestiona cadena de suministro. Reduce cuellos de botella, optimiza uso de recursos y mejora entregas con modelos específicos para manufactura.",
      imagen: "/devices/mbpromockup2.png",
      icono: <IconBuildingFactory2 size={24} />
    },
    {
      id: "distribucion",
      titulo: "Distribución",
      descripcion: "Gestiona flujo logístico, reduce costos y optimiza rutas. Optimiza inventarios, reduce costos logísticos y mejora servicio con algoritmos diseñados para distribución.",
      imagen: "/PC-Dashboard2.png",
      icono: <IconTruck size={24} />
    },
    {
      id: "ecommerce",
      titulo: "E-commerce",
      descripcion: "Optimiza precios dinámicos, gestiona promociones y aumenta conversión. Maximiza ingresos, reduce markdown y mejora conversión con IA especializada en comercio electrónico.",
      imagen: "/devices/mbpromockup3.png",
      icono: <IconShoppingCart size={24} />
    }
  ];


  const companies = [
    { name: "Coca Cola", logo: "/companies/coca-cola.png" },
    { name: "Bagó", logo: "/companies/bago.png" },
    { name: "TTM", logo: "/companies/ttm.png" },
    { name: "O'Neill", logo: "/companies/oneill.png" },
    { name: "Labococh", logo: "/companies/labococh.png" },
    { name: "RCM", logo: "/companies/rcm.png" },
  ];

  // Benefits data for ImageContentSection
  const benefitsData = [
    {
      id: "prediction",
      titulo: "Anticipa el Futuro",
      descripcion: "Predice demanda, identifica tendencias y prepárate para lo que viene con modelos de machine learning avanzados. Transforma datos históricos en decisiones estratégicas futuras.",
      imagen: "/Proyeccion.png",
      icono: <IconCrystalBall size={24} />
    },
    {
      id: "optimization", 
      titulo: "Optimiza Recursos",
      descripcion: "Maximiza eficiencia en inventarios, producción y capital de trabajo con algoritmos de optimización matemática. Reduce desperdicios y aumenta productividad.",
      imagen: "/PC-Dashboard.png",
      icono: <IconFocus size={24} />
    },
    {
      id: "profitability",
      titulo: "Maximiza Rentabilidad", 
      descripcion: "Aumenta ingresos y reduce costos mediante pricing inteligente y gestión optimizada de promociones. Cada decisión respaldada por análisis cuantitativo.",
      imagen: "/PC-Dashboard2.png",
      icono: <IconChartArrowsVertical size={24} />
    },
    {
      id: "speed",
      titulo: "Acelera Decisiones",
      descripcion: "Toma decisiones en tiempo real con dashboards integrados y alertas inteligentes automáticas. Reduce tiempos de respuesta y mejora agilidad empresarial.",
      imagen: "/devices/mbpromockup.png",
      icono: <IconZoomCode size={24} />
    },
    {
      id: "risk-reduction",
      titulo: "Reduce Riesgos",
      descripcion: "Anticipa problemas de liquidez, quiebres de stock y cuellos de botella antes de que ocurran. Convierte la incertidumbre en planificación proactiva.",
      imagen: "/Proyeccion.png",
      icono: <IconShield size={24} />
    },
    {
      id: "explainable-ai",
      titulo: "IA Explicable", 
      descripcion: "Comprende el 'por qué' detrás de cada recomendación con explicaciones en lenguaje natural. Transparencia total en cada algoritmo y predicción.",
      imagen: "/PC-Dashboard.png",
      icono: <IconBrain size={24} />
    }
  ];

  return (
    <>
      <Head>
        <title>Heuristics - Inteligencia que Anticipa | Datawalt</title>
        <meta
          name="description"
          content="Transforma datos históricos en decisiones futuras con IA. Predicción de demanda, optimización de inventarios, planificación de producción y más."
        />
        <meta
          name="keywords"
          content="machine learning empresarial, predicción de demanda, optimización de inventarios, inteligencia artificial, planificación de producción, análisis predictivo"
        />
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="es-CL" />
        <link rel="canonical" href="https://datawalt.cl/productos/heuristics" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://datawalt.cl/productos/heuristics" />
        <meta property="og:title" content="Heuristics - Inteligencia que Anticipa | Datawalt" />
        <meta property="og:description" content="Transforma datos históricos en decisiones futuras con IA. Predicción de demanda, optimización de inventarios, planificación de producción y más." />
        <meta property="og:image" content="https://datawalt.cl/datawalt.png" />
        <meta property="og:locale" content="es_CL" />
        <meta property="og:site_name" content="Datawalt" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://datawalt.cl/productos/heuristics" />
        <meta property="twitter:title" content="Heuristics - Inteligencia que Anticipa | Datawalt" />
        <meta property="twitter:description" content="Transforma datos históricos en decisiones futuras con IA." />
        <meta property="twitter:image" content="https://datawalt.cl/datawalt.png" />
      </Head>

      <div className="font-recoleta min-h-screen">
        <Navbar />
        
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[var(--color-primary-offwhite2)] via-[var(--color-primary-offwhite2)] to-[var(--color-primary-salmon)]/20 px-4 py-24 sm:py-32 lg:py-40 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-[58%_42%] lg:gap-20">
              {/* Content */}
              <div className="flex flex-col justify-center">
            
                
                <h1 className="text-4xl font-bold text-[var(--color-primary-purple)] sm:text-5xl lg:text-6xl leading-tight">
                  Inteligencia que{" "}
                  <span className="relative">
                    <span className="bg-gradient-to-r from-[var(--color-primary-red)] to-[var(--color-primary-salmon)] bg-clip-text text-transparent">
                      Anticipa,
                    </span>
                  </span>
                  <br />no Reacciona
                </h1>
                
                <p className="mt-8 text-lg text-[var(--color-primary-purple)]/80 sm:text-xl leading-relaxed">
                  <strong>¿Cansado de tomar decisiones basadas en intuición?</strong> Transforma tus datos históricos en decisiones futuras con modelos matemáticos, machine learning y simulaciones.
                </p>

                <div className="mt-6 rounded-2xl bg-gradient-to-r from-[var(--color-primary-salmon)]/30 to-white/50 backdrop-blur-sm p-6 border border-[var(--color-primary-red)]/20">
                  <p className="text-lg font-bold text-[var(--color-primary-purple)] italic">
                    Deja de reaccionar. Empieza a anticipar.
                  </p>
                </div>
                
                {/* CTAs */}
                <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:gap-6">
                  <Link
                    href="/demo"
                    onClick={handleDemoClick}
                    className="flex items-center justify-center gap-3 border-2 border-[var(--color-primary-purple)] bg-[var(--color-primary-red)] text-white font-bold text-lg py-4 px-6 shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
                  >
                    <IconCalendar size={24} />
                    Agendar demo personalizada
                  </Link>
                  
                  <a
                    href="https://wa.me/56990784008"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleWhatsAppClick}
                    className="flex items-center justify-center gap-3 border-2 border-[var(--color-primary-purple)] bg-white text-[var(--color-primary-purple)] font-bold text-lg py-4 px-6 shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
                  >
                    <IconBrandWhatsapp size={24} />
                    WhatsApp
                  </a>
                </div>
              </div>

              {/* Hero Visual */}
              <div className="relative flex justify-center lg:justify-end">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary-red)]/20 to-[var(--color-primary-salmon)]/20 rounded-3xl blur-3xl"></div>
                  <img
                    src="/Proyeccion.png"
                    alt="Heuristics AI Predictions"
                    className="relative h-auto w-full max-w-lg rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* Core Benefits - Using ImageContentSection */}
        <ImageContentSection
          titulo="🎯 Qué Puedes Lograr con Heuristics"
          subtitulo="Transforma cada área de tu empresa con inteligencia artificial explicable"
          contenido={benefitsData}
          backgroundColor="bg-[var(--color-primary-offwhite2)]"
          imagePosition="right"
        />

        {/* Industries Section - Using ImageContentSection */}
        <ImageContentSection
          titulo="🏭 Soluciones por Industria"
          subtitulo="Heuristics se adapta a las necesidades específicas de tu sector"
          contenido={industriesData}
          backgroundColor="bg-[var(--color-primary-offwhite2)]"
          imagePosition="left"
        />

                {/* Product Modules Header */}
        <section className="px-4 py-24 sm:py-32 sm:px-6 lg:px-8 bg-white">
          <div className="mx-auto max-w-7xl text-center">
              <div className="relative">
              {/* Background decorative elements */}
              <div className="absolute inset-0 flex items-center justify-center opacity-5">
                <div className="w-96 h-96 bg-gradient-to-r from-[var(--color-primary-red)] to-[var(--color-primary-salmon)] rounded-full blur-3xl"></div>
              </div>
              
              <div className="relative z-10">
                <div className="mb-8">
                  <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[var(--color-primary-red)] to-[var(--color-primary-salmon)] px-6 py-3 text-sm font-bold text-white shadow-lg">
                    🔧 Suite de Herramientas
                  </span>
              </div>
                
                <h2 className="text-4xl font-bold text-[var(--color-primary-purple)] sm:text-5xl lg:text-6xl mb-8 leading-tight">
                  Módulos{" "}
                  <span className="relative">
                    <span className="bg-gradient-to-r from-[var(--color-primary-red)] to-[var(--color-primary-salmon)] bg-clip-text text-transparent">
                      Funcionales
                    </span>
                  </span>
                </h2>
                
                <p className="text-xl text-[var(--color-primary-purple)]/80 max-w-4xl mx-auto mb-8 leading-relaxed">
                  Cada herramienta está diseñada para resolver desafíos específicos de tu empresa. 
                  <strong className="text-[var(--color-primary-purple)]"> Desde predicción de demanda hasta optimización de precios</strong>, 
                  descubre cómo cada módulo transforma una área crítica de tu negocio.
                </p>
                
                <div className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[var(--color-primary-salmon)]/20 to-[var(--color-primary-red)]/20 backdrop-blur-sm px-8 py-4 border border-[var(--color-primary-red)]/30">
                  <p className="text-lg font-semibold text-[var(--color-primary-purple)] italic">
                    ⚡ Implementación modular: adopta uno o todos según tus necesidades
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Forecast Module */}
        <ProductSection
          title="Forecast"
          subtitle="Predicción de Demanda Inteligente"
          description="Genera pronósticos precisos utilizando modelos estadísticos y machine learning. Identifica patrones estacionales, tendencias y detecta anomalías para apoyar la planificación empresarial estratégica."
          tags={["Machine Learning", "Estacionalidad", "ABC/XYZ", "Detección Anomalías", "Simulación Shocks"]}
          primaryCTA={{
            text: "Ver Demo Forecast",
            href: "/demo",
            onClick: () => handleModuleDemoClick("forecast")
          }}
          secondaryCTA={{
            text: "Consultar por WhatsApp",
            href: "https://wa.me/56990784008",
            icon: <IconBrandWhatsapp size={20} />,
            external: true,
            onClick: () => handleModuleWhatsAppClick("forecast")
          }}
          image={{
            src: "/Proyeccion.png",
            alt: "Forecast - Predicción de Demanda"
          }}
          backgroundColor="bg-white"
          imagePosition="right"
        />

        {/* Replenishment Module */}
        <ProductSection
          title="Replenishment"
          subtitle="Reabastecimiento Optimizado"
          description="Calcula cuándo y cuánto comprar para cada producto, equilibrando costos, nivel de servicio, lead times variables y restricciones operativas. Optimiza inventarios y libera capital de trabajo."
          tags={["Optimización", "Lead Times", "Nivel Servicio", "Capital Trabajo", "Capacidad"]}
          primaryCTA={{
            text: "Ver Demo Replenishment",
            href: "/demo",
            onClick: () => handleModuleDemoClick("replenishment")
          }}
          secondaryCTA={{
            text: "Consultar por WhatsApp",
            href: "https://wa.me/56990784008",
            icon: <IconBrandWhatsapp size={20} />,
            external: true,
            onClick: () => handleModuleWhatsAppClick("replenishment")
          }}
          image={{
            src: "/PC-Dashboard.png",
            alt: "Replenishment - Reabastecimiento Optimizado"
          }}
          backgroundColor="bg-[var(--color-primary-offwhite2)]"
          imagePosition="left"
        />

        {/* Production Module */}
        <ProductSection
          title="Production"
          subtitle="Planificación de Producción"
          description="Asignación optimizada de recursos, gestión de productos perecibles y balanceo de líneas de producción. Maximiza capacidad, reduce cuellos de botella y asegura entregas puntuales."
          tags={["Asignación Recursos", "Perecibles", "Balanceo Líneas", "Disrupciones", "Entregas"]}
          primaryCTA={{
            text: "Ver Demo Production",
            href: "/demo",
            onClick: () => handleModuleDemoClick("production")
          }}
          secondaryCTA={{
            text: "Consultar por WhatsApp",
            href: "https://wa.me/56990784008",
            icon: <IconBrandWhatsapp size={20} />,
            external: true,
            onClick: () => handleModuleWhatsAppClick("production")
          }}
          image={{
            src: "/devices/mbpromockup2.png",
            alt: "Production - Planificación de Producción"
          }}
          backgroundColor="bg-white"
          imagePosition="right"
        />

        {/* Cash Flow Module */}
        <ProductSection
          title="Cash Flow"
          subtitle="Gestión de Liquidez Inteligente"
          description="Proyecta y optimiza el flujo de caja con integración directa al ERP. Simula escenarios financieros, gestiona umbrales de liquidez y controla riesgos financieros proactivamente."
          tags={["Integración ERP", "Escenarios", "Umbrales", "Alertas", "Liquidez"]}
          primaryCTA={{
            text: "Ver Demo Cash Flow",
            href: "/demo",
            onClick: () => handleModuleDemoClick("cashflow")
          }}
          secondaryCTA={{
            text: "Consultar por WhatsApp",
            href: "https://wa.me/56990784008",
            icon: <IconBrandWhatsapp size={20} />,
            external: true,
            onClick: () => handleModuleWhatsAppClick("cashflow")
          }}
          image={{
            src: "/PC-Dashboard2.png",
            alt: "Cash Flow - Gestión de Liquidez"
          }}
          backgroundColor="bg-[var(--color-primary-offwhite2)]"
          imagePosition="left"
        />

        {/* Revenue Management Module */}
        <ProductSection
          title="Revenue Management"
          subtitle="Gestión de Ingresos"
          description="Optimiza precios y promociones con modelos de elasticidad, predicción de ROI y análisis competitivo. Maximiza ingresos y reduce pérdidas por descuentos ineficientes."
          tags={["Elasticidad", "ROI", "Competitivo", "Promociones", "Precios"]}
          primaryCTA={{
            text: "Ver Demo Revenue",
            href: "/demo",
            onClick: () => handleModuleDemoClick("revenue")
          }}
          secondaryCTA={{
            text: "Consultar por WhatsApp",
            href: "https://wa.me/56990784008",
            icon: <IconBrandWhatsapp size={20} />,
            external: true,
            onClick: () => handleModuleWhatsAppClick("revenue")
          }}
          image={{
            src: "/devices/mbpromockup3.png",
            alt: "Revenue Management - Gestión de Ingresos"
          }}
          backgroundColor="bg-white"
          imagePosition="right"
        />

        {/* Path to Guidance Module */}
        <ProductSection
          title="Path to Guidance"
          subtitle="Inteligencia Artificial Explicable"
          description="Detecta infracciones, propone ajustes mínimos y explica cada decisión en lenguaje natural. Convierte planes infactibles en ejecutables manteniendo coherencia global."
          tags={["IA Explicable", "Ajustes Mínimos", "Lenguaje Natural", "Coherencia", "Ejecutabilidad"]}
          primaryCTA={{
            text: "Ver Demo Guidance",
            href: "/demo",
            onClick: () => handleModuleDemoClick("guidance")
          }}
          secondaryCTA={{
            text: "Consultar por WhatsApp",
            href: "https://wa.me/56990784008",
            icon: <IconBrandWhatsapp size={20} />,
            external: true,
            onClick: () => handleModuleWhatsAppClick("guidance")
          }}
          image={{
            src: "/devices/mbproplataforma.png",
            alt: "Path to Guidance - IA Explicable"
          }}
          backgroundColor="bg-[var(--color-primary-offwhite2)]"
          imagePosition="left"
        />

        {/* Social Proof */}
        <section className="px-4 py-16 sm:px-6 lg:px-8 bg-[var(--color-primary-red)]">
          <div className="mx-auto max-w-7xl text-center">
            <h3 className="text-2xl font-bold text-white mb-8">
              +8 años transformando decisiones empresariales
            </h3>
            <Marquee speed={40} gradient={false}>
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
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="px-4 py-24 sm:py-32 sm:px-6 lg:px-8 bg-gradient-to-br from-[var(--color-primary-salmon)] via-[var(--color-primary-salmon)] to-[var(--color-primary-red)]/30">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold text-[var(--color-primary-purple)] sm:text-4xl mb-6">
              🚀 ¿Estás listo para transformar tus decisiones?
            </h2>
            <p className="text-lg text-[var(--color-primary-purple)]/80 mb-4">
              Con Heuristics, tu equipo puede estar optimizando decisiones en menos de una semana.
            </p>
            <p className="text-base text-[var(--color-primary-purple)]/70 mb-12">
              No más intuición. No más reacción. Solo decisiones basadas en datos, respaldadas por IA.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-6 justify-center mb-12">
              <Link
                href="/demo"
                onClick={handleDemoClick}
                className="flex items-center justify-center gap-3 border-2 border-[var(--color-primary-purple)] bg-[var(--color-primary-red)] text-white font-bold text-lg py-4 px-6 shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
              >
                <IconCalendar size={24} />
                Agendar demo personalizada
              </Link>
              
              <a
                href="https://wa.me/56990784008"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="flex items-center justify-center gap-3 border-2 border-[var(--color-primary-purple)] bg-white text-[var(--color-primary-purple)] font-bold text-lg py-4 px-6 shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
              >
                <IconBrandWhatsapp size={24} />
                WhatsApp
              </a>

              <Link
                href="/contacto"
                onClick={handleContactClick}
                className="flex items-center justify-center gap-3 border-2 border-[var(--color-primary-purple)] bg-[var(--color-primary-purple)] text-white font-bold text-lg py-4 px-6 shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-red)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-red)]"
              >
                <IconMail size={24} />
                Contactanos
              </Link>
            </div>

            <div className="rounded-2xl bg-white/10 backdrop-blur-sm p-8 border border-white/20">
              <p className="text-xl font-bold text-[var(--color-primary-purple)] italic">
                Heuristics: decisiones basadas en datos, no en intuición.
              </p>
            </div>
          </div>
        </section>

        <FooterSection />
      </div>
    </>
  );
}