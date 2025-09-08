import Head from "next/head";
import Link from "next/link";
import { Navbar } from "../../components/Navbar";
import { FooterSection } from "../../components/Footer";
import { ImageContentSection } from "../../components/ImageContentSection";
import { ProductSection } from "../../components/ProductSection";
import { 
  IconArrowRight, 
  IconTarget, 
  IconTrendingUp, 
  IconRocket, 
  IconUsers, 
  IconCpu,
  IconEye,
  IconBookmark,
  IconBrain,
  IconBell,
  IconPalette,
  IconBrandWhatsapp,
  IconCalendar,
  IconMail,
  IconShield,
  IconUserCheck,
  IconUsersGroup,
  IconChartBar,
  IconCash,
  IconFileInvoice,
  IconHeadset,
  IconClock,
  IconTools,
  IconAlertTriangle
} from "@tabler/icons-react";

export default function BIProductPage() {
  // Benefits data for ImageContentSection
  const benefitsData = [
    {
      id: "decision-making",
      titulo: "Menos tiempo en reportería, más tiempo en decisiones",
      descripcion: "Automatiza la generación de reportes y enfócate en lo que realmente importa: tomar decisiones estratégicas basadas en datos confiables y actualizados.",
      imagen: "/PC-Dashboard2.png",
      icono: <IconTarget size={24} />
    },
    {
      id: "real-time-visibility", 
      titulo: "Visibilidad total del negocio, en tiempo real",
      descripcion: "Ve el estado completo de tu empresa con datos actualizados automáticamente desde tu ERP. Monitorea KPIs críticos y identifica oportunidades de mejora al instante.",
      imagen: "/PC-Dashboard.png",
      icono: <IconEye size={24} />
    },
    {
      id: "cost-savings",
      titulo: "Ahorro en recursos analíticos y técnicos",
      descripcion: "Nuestra solución equivale al trabajo de 2 analistas senior, pero sin los costos asociados. Reduce gastos operativos mientras aumentas la calidad de tus reportes.",
      imagen: "/Proyeccion.png",
      icono: <IconTrendingUp size={24} />
    },
    {
      id: "autonomy",
      titulo: "Mayor autonomía para cada área",
      descripcion: "Cada departamento accede a sus datos sin depender de TI o analistas externos. Democratiza el acceso a la información y acelera la toma de decisiones.",
      imagen: "/PC-Dashboard2.png",
      icono: <IconUsers size={24} />
    },
    {
      id: "quick-implementation",
      titulo: "Implementación en solo 7 días",
      descripcion: "Conexión nativa con tu ERP sin integraciones complejas ni tiempo de tu equipo técnico. Desde la configuración hasta los primeros reportes en una semana.",
      imagen: "/PC-Dashboard.png", 
      icono: <IconRocket size={24} />
    }
  ];

  // Additional Services data for ImageContentSection
  const additionalServicesData = [
    
    {
      id: "user-management",
      titulo: "Gestión de Usuarios & Permisos",
      descripcion: "Control granular de accesos con permisos por área y jerarquía. Autenticación MFA y SSO para máxima seguridad empresarial. Crea grupos y roles personalizados adaptados a los flujos de trabajo de tu empresa.",
      imagen: "/PC-Dashboard.png",
      icono: <IconUsersGroup size={24} />
    },
    {
      id: "pricing-finance",
      titulo: "Finanzas & Precios Transparentes", 
      descripcion: "Modelo de precios claro y predecible basado en usuarios activos. ROI visible desde el día 1 con métricas claras de ahorro. Reportes de consumo detallados que muestran el valor generado por cada área. Ahorro promedio del 70% comparado con analistas dedicados.",
      imagen: "/Proyeccion.png",
      icono: <IconCash size={24} />
    },
    {
      id: "support-maintenance", 
      titulo: "Soporte & Mantenimiento 9x5",
      descripcion: "Help Desk especializado con SLA garantizado y respuesta en menos de 2 horas. Mantenimiento predictivo y proactivo. Monitoreo 24/7 con alertas automáticas y 99.9% uptime garantizado para operación continua.",
      imagen: "/PC-Dashboard2.png",
      icono: <IconHeadset size={24} />
    }
  ];

  const handleDemoClick = () => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: "bi_page_demo_click" });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  const handleWhatsAppClick = () => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: "bi_page_whatsapp_click" });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  const handleContactClick = () => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: "bi_page_contact_click" });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  const handleFeatureDemoClick = (feature: string) => () => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: "bi_feature_demo_click", feature });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  const handleFeatureWhatsAppClick = (feature: string) => () => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: "bi_feature_whatsapp_click", feature });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  return (
    <>
      <Head>
        <title>Datawalt BI - Business Intelligence | Reportes Automatizados Chile</title>
        <meta
          name="description"
          content="Plataforma SaaS de Business Intelligence que automatiza reportes financieros, comerciales y operativos. Conecta con tu ERP, reportes listos en 7 días."
        />
        <meta
          name="keywords"
          content="business intelligence, reportes automatizados, dashboards, Power BI, ERP, Odoo, SAP Business One, Softland, reportería automática Chile"
        />
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="es-CL" />
        <link rel="canonical" href="https://datawalt.cl/productos/BI" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://datawalt.cl/productos/BI" />
        <meta property="og:title" content="Datawalt BI - Business Intelligence | Reportes Automatizados Chile" />
        <meta property="og:description" content="Plataforma SaaS de Business Intelligence que automatiza reportes financieros, comerciales y operativos. Conecta con tu ERP, reportes listos en 7 días." />
        <meta property="og:image" content="https://datawalt.cl/datawalt.png" />
        <meta property="og:locale" content="es_CL" />
        <meta property="og:site_name" content="Datawalt" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://datawalt.cl/productos/BI" />
        <meta property="twitter:title" content="Datawalt BI - Business Intelligence | Reportes Automatizados Chile" />
        <meta property="twitter:description" content="Plataforma SaaS de Business Intelligence que automatiza reportes financieros, comerciales y operativos." />
        <meta property="twitter:image" content="https://datawalt.cl/datawalt.png" />
      </Head>

      <div className="font-recoleta min-h-screen">
        <Navbar />
        
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[var(--color-primary-offwhite2)] px-4 py-24 sm:py-32 lg:py-40 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-[60%_40%] lg:gap-20">
              {/* Content */}
              <div className="flex flex-col justify-center">
                
                <h1 className="text-4xl font-bold text-[var(--color-primary-purple)] sm:text-5xl lg:text-6xl">
                  Business Intelligence |{" "}
                  <span className="relative">
                    <span className="bg-[var(--color-primary-red)] px-2 py-1 text-white transform rotate-[-2deg] inline-block">
                      Reportes
                    </span>
                  </span>
                  Automatizados
                </h1>
                
                <p className="mt-8 text-lg text-[var(--color-primary-purple)]/80 sm:text-xl">
                  <strong>¿Y si tus reportes financieros, comerciales y operativos se generaran solos, siempre actualizados, listos para tomar decisiones?</strong>
                </p>

                <p className="mt-6 text-base text-[var(--color-primary-purple)]/70 leading-relaxed">
                  Datawalt BI automatiza la generación y distribución de reportes para todas las áreas de tu compañía. 
                </p>
                
                

                <div className="mt-8 rounded-2xl bg-[var(--color-primary-salmon)]/30 p-6 border-[var(--color-primary-red)]">
                  <p className="text-lg font-semibold text-[var(--color-primary-purple)] italic">
                    BI que realmente funciona. Sin planillas. Sin fricciones. Sin esperas.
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

              {/* Hero Image */}
              <div className="relative flex justify-center lg:justify-end">
                <div className="relative">
                  <img
                    src="/PC-Dashboard2.png"
                    alt="Datawalt BI Dashboard"
                    className="h-auto w-full max-w-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <ImageContentSection
          titulo="Beneficios"
          subtitulo="Transforma la forma en que tu empresa maneja los datos y reportes"
          contenido={benefitsData}
          backgroundColor="bg-[var(--color-primary-offwhite2)]"
          imagePosition="left"
        />

        {/* Features Sections */}
        <ProductSection
          title="Dashboards Inteligentes"
          subtitle="Visualizaciones siempre actualizadas con Power BI Embedded"
          description="Accede a dashboards profesionales que se actualizan automáticamente con los datos más recientes de tu ERP. Sin configuraciones complejas ni mantenimiento técnico."
          tags={["Power BI Embedded", "Auto-actualización", "Sin mantenimiento", "Datos en tiempo real"]}
          primaryCTA={{
            text: "Ver demo de dashboards",
            href: "/demo",
            onClick: handleFeatureDemoClick("dashboards")
          }}
          secondaryCTA={{
            text: "Consultar por WhatsApp",
            href: "https://wa.me/56990784008",
            icon: <IconBrandWhatsapp size={20} />,
            external: true,
            onClick: handleFeatureWhatsAppClick("dashboards")
          }}
          image={{
            src: "/PC-Dashboard2.png",
            alt: "Dashboard de Business Intelligence"
          }}
          backgroundColor="bg-white"
          imagePosition="right"
        />

        <ProductSection
          title="Waltibot AI"
          subtitle="Inteligencia Artificial integrada en tus reportes"
          description="Pregunta en lenguaje natural y obtén explicaciones automáticas (Smart Narrative) directamente sobre los dashboards. Tu asistente personal para análisis de datos."
          tags={["Lenguaje natural", "Smart Narrative", "IA integrada", "Análisis automático"]}
          primaryCTA={{
            text: "Probar Waltibot AI",
            href: "/demo",
            onClick: handleFeatureDemoClick("waltibot")
          }}
          secondaryCTA={{
            text: "Más información",
            href: "https://wa.me/56990784008",
            icon: <IconBrandWhatsapp size={20} />,
            external: true,
            onClick: handleFeatureWhatsAppClick("waltibot")
          }}
          image={{
            src: "/PC-Dashboard.png",
            alt: "Waltibot AI - Asistente inteligente"
          }}
          backgroundColor="bg-[var(--color-primary-offwhite2)]"
          imagePosition="left"
        />

        <ProductSection
          title="Personalización Total"
          subtitle="Adaptado completamente a tu identidad corporativa"
          description="URL personalizada, logos, colores y layout que reflejan tu marca. Cada usuario puede guardar marcadores y filtros personales para una experiencia única."
          tags={["URL personalizada", "Branding corporativo", "Filtros personales", "Marcadores"]}
          primaryCTA={{
            text: "Ver personalización",
            href: "/demo",
            onClick: handleFeatureDemoClick("personalization")
          }}
          secondaryCTA={{
            text: "Contactar equipo",
            href: "https://wa.me/56990784008",
            icon: <IconBrandWhatsapp size={20} />,
            external: true,
            onClick: handleFeatureWhatsAppClick("personalization")
          }}
          image={{
            src: "/Proyeccion.png",
            alt: "Personalización de dashboards"
          }}
          backgroundColor="bg-white"
          imagePosition="right"
        />

        {/* Warp Data Engineering Section */}
        <section className="px-4 py-24 sm:py-32 sm:px-6 lg:px-8 bg-[var(--color-primary-offwhite2)]">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div>
                <div className="mb-6">
                  <span className="inline-flex items-center rounded-full bg-[var(--color-primary-red)] px-4 py-2 text-sm font-bold text-white">
                    🔧 Warp - Base de Ingeniería de Datos
                  </span>
                </div>
                
                <h2 className="text-3xl font-bold text-[var(--color-primary-purple)] sm:text-4xl mb-6">
                  La Columna Vertebral de Datawalt
                </h2>
                <p className="text-lg text-[var(--color-primary-purple)]/80 mb-8">
                  Warp extrae datos desde las fuentes locales de tu empresa y los lleva de forma segura a la nube de Datawalt, habilitando el funcionamiento de Business Intelligence, Heuristics y Agentes.
                </p>

                <p className="text-base text-[var(--color-primary-purple)]/70 mb-8">
                  Actualmente soporta de forma nativa los ERP SAP Business One, Softland y Odoo, gestionando la extracción de datos de manera incremental para minimizar el impacto en los servidores del cliente.
                </p>

                {/* ERPs */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-[var(--color-primary-purple)] mb-4">
                    ERPs compatibles:
                  </h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex items-center justify-center bg-white rounded-lg p-4 border border-[var(--color-primary-purple)]/10">
                      <img src="/Logo_odoo.png" alt="Odoo" className="h-8 object-contain" />
                    </div>
                    <div className="flex items-center justify-center bg-white rounded-lg p-4 border border-[var(--color-primary-purple)]/10">
                      <img src="/Logo_sapb1.png" alt="SAP Business One" className="h-8 object-contain" />
                    </div>
                    <div className="flex items-center justify-center bg-white rounded-lg p-4 border border-[var(--color-primary-purple)]/10">
                      <img src="/Logo_softland.png" alt="Softland" className="h-8 object-contain" />
                    </div>
                  </div>
                  <p className="text-sm text-[var(--color-primary-purple)]/60 mt-2 italic">
                    *(Más en camino)*
                  </p>
                </div>

                {/* How we do it */}
                <div>
                  <h3 className="text-xl font-bold text-[var(--color-primary-purple)] mb-4">
                    ¿Cómo lo hacemos?
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "Extracción incremental: solo datos nuevos o modificados, sin sobrecargar tus servidores",
                      "Modos de despliegue flexibles: servidor on-premises, nube con whitelist o VPN segura",
                      "Requisitos mínimos: Linux, 4 vCPU, 16 GB RAM",
                      "Destino seguro: BigQuery o bases de replicación opcionales"
                    ].map((item, index) => (
                      <li key={index} className="flex items-start">
                        <div className="flex-shrink-0 w-2 h-2 bg-[var(--color-primary-red)] rounded-full mt-3 mr-3"></div>
                        <span className="text-[var(--color-primary-purple)]/80">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 rounded-2xl bg-[var(--color-primary-salmon)]/30 p-6 border-l-4 border-[var(--color-primary-red)]">
                  <p className="text-base font-semibold text-[var(--color-primary-purple)] italic">
                    Warp garantiza operación continua, seguridad y transparencia en costos. Tú solo ves los resultados.
                  </p>
                </div>
              </div>

              {/* Video */}
              <div className="flex justify-center">
                <div className="relative">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-auto w-full max-w-md rounded-2xl"
                  >
                    <source src="/bi-alpha.webm" type="video/webm" />
                    Tu navegador no soporta el video.
                  </video>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Services Section */}
        <ImageContentSection
          titulo="Servicios Adicionales"
          subtitulo="Solución completa para todas las necesidades de tu empresa"
          contenido={additionalServicesData}
          backgroundColor="bg-white"
          imagePosition="right"
        />

        {/* Final CTA Section */}
        <section className="px-4 py-24 sm:py-32 sm:px-6 lg:px-8 bg-[var(--color-primary-salmon)]">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold text-[var(--color-primary-purple)] sm:text-4xl mb-6">
              🚀 ¿Listo para transformar tu forma de reportar?
            </h2>
            <p className="text-lg text-[var(--color-primary-purple)]/80 mb-4">
              Agenda una demo, solicita una reunión o escríbenos directamente.
            </p>
            <p className="text-base text-[var(--color-primary-purple)]/70 mb-12">
              Tu plataforma puede estar operativa en menos de una semana.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-6 justify-center">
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

            <div className="mt-12 rounded-2xl bg-white/20 backdrop-blur-sm p-6 border border-[var(--color-primary-purple)]/20">
              <p className="text-lg font-bold text-[var(--color-primary-purple)] italic">
                Datawalt BI: la forma más rápida y confiable de convertir tus datos en decisiones.
              </p>
            </div>
          </div>
        </section>

        <FooterSection />
      </div>
    </>
  );
}