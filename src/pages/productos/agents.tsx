import Head from "next/head";
import Link from "next/link";
import { Navbar } from "../../components/Navbar";
import { FooterSection } from "../../components/Footer";
import { ImageContentSection } from "../../components/ImageContentSection";
import { ProductSection } from "../../components/ProductSection";
import { 
  IconArrowRight, 
  IconBrain,
  IconTarget,
  IconUsers,
  IconShield,
  IconClock,
  IconBrandWhatsapp,
  IconCalendar,
  IconMail,
  IconSearch,
  IconChartDots,
  IconPhoto,
  IconFileText,
  IconUserCheck,
  IconDatabase,
  IconCpu,
  IconBolt,
  IconSettings,
  IconMessageChatbot,
  IconBulb,
  IconTrendingUp
} from "@tabler/icons-react";

export default function AgentsPage() {
  
  // Benefits data for ImageContentSection
  const benefitsData = [
    {
      id: "time-saving",
      titulo: "Ahorro de tiempo radical",
      descripcion: "Transforma tareas analíticas que tomaban semanas en conversaciones de minutos. Genera reportes ejecutivos automáticamente, explica anomalías al instante y detecta patrones sin esfuerzo manual.",
      imagen: "/PC-Dashboard.png",
      icono: <IconClock size={24} />
    },
    {
      id: "democratization", 
      titulo: "Democratiza el análisis avanzado",
      descripcion: "Cualquier miembro del equipo puede acceder a insights complejos sin conocimiento técnico. Convierte cada empleado en un analista experto con acceso inmediato a la inteligencia empresarial.",
      imagen: "/PC-Dashboard2.png",
      icono: <IconUsers size={24} />
    },
    {
      id: "security",
      titulo: "Seguridad empresarial garantizada", 
      descripcion: "Toda la información se transmite y almacena de forma encriptada. Tus datos nunca se usan para entrenar modelos externos, manteniendo la confidencialidad total de tu negocio.",
      imagen: "/Proyeccion.png",
      icono: <IconShield size={24} />
    },
    {
      id: "intelligent-decisions",
      titulo: "Decisiones inteligentes en tiempo real",
      descripcion: "Toma decisiones basadas en análisis completos y actualizados al instante. Reduce la incertidumbre y acelera la respuesta ante oportunidades y riesgos empresariales.",
      imagen: "/PC-Dashboard.png",
      icono: <IconTarget size={24} />
    }
  ];

  // Agent types data for ImageContentSection
  const agentTypesData = [
    {
      id: "waltibot-basic",
      titulo: "🟢 Waltibot Básico",
      descripcion: "Chat integrado con BI que responde preguntas sobre dashboards usando GPT-4o. Ideal para usuarios que necesitan autonomía y explicaciones rápidas de sus datos empresariales.",
      imagen: "/PC-Dashboard.png",
      icono: <IconMessageChatbot size={24} />
    },
    {
      id: "waltibot-premium",
      titulo: "🔵 Waltibot Premium", 
      descripcion: "Agente avanzado que ejecuta búsquedas web, analiza archivos, escribe código y automatiza tareas complejas. Perfecto para equipos técnicos, analistas y usuarios avanzados.",
      imagen: "/PC-Dashboard2.png",
      icono: <IconCpu size={24} />
    },
    {
      id: "custom-agents",
      titulo: "🟣 Agentes Personalizados",
      descripcion: "Diseñados con memorias y herramientas específicas para cada caso de uso: analista de licitaciones, limpiador de direcciones, coordinador de abastecimiento, asistente financiero.",
      imagen: "/Proyeccion.png",
      icono: <IconSettings size={24} />
    },
    {
      id: "specialized-agents",
      titulo: "🧠 Agentes Especializados",
      descripcion: "Agente Forecasting para análisis de demanda, Agente Inventory para optimización de stock, Agente Financial para rentabilidad, Agente Risk para identificación de riesgos.",
      imagen: "/PC-Dashboard.png",
      icono: <IconBrain size={24} />
    }
  ];

  // Tracking functions
  const handleDemoClick = () => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: "agents_page_demo_click" });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  const handleWhatsAppClick = () => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: "agents_page_whatsapp_click" });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  const handleContactClick = () => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: "agents_page_contact_click" });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  const handleFeatureDemoClick = (feature: string) => () => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: "agents_feature_demo_click", feature });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  const handleFeatureWhatsAppClick = (feature: string) => () => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: "agents_feature_whatsapp_click", feature });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  return (
    <>
      <Head>
        <title>Agents - Superanalistas Conversacionales | Datawalt</title>
        <meta
          name="description"
          content="Inteligencia conversacional que convierte cada dato en una conversación útil. Agents interpreta dashboards, responde preguntas y automatiza análisis empresarial."
        />
        <meta
          name="keywords"
          content="inteligencia artificial conversacional, chatbot empresarial, asistente virtual, análisis de datos, GPT-4, automatización analítica, agents IA Chile"
        />
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="es-CL" />
        <link rel="canonical" href="https://datawalt.cl/productos/agents" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://datawalt.cl/productos/agents" />
        <meta property="og:title" content="Agents - Superanalistas Conversacionales | Datawalt" />
        <meta property="og:description" content="Inteligencia conversacional que convierte cada dato en una conversación útil. Agents interpreta dashboards, responde preguntas y automatiza análisis empresarial." />
        <meta property="og:image" content="https://datawalt.cl/datawalt.png" />
        <meta property="og:locale" content="es_CL" />
        <meta property="og:site_name" content="Datawalt" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://datawalt.cl/productos/agents" />
        <meta property="twitter:title" content="Agents - Superanalistas Conversacionales | Datawalt" />
        <meta property="twitter:description" content="Inteligencia conversacional que convierte cada dato en una conversación útil." />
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
                  Superanalistas{" "}
                  <span className="relative">
                    <span className="bg-gradient-to-r from-[var(--color-primary-red)] to-[var(--color-primary-salmon)] bg-clip-text text-transparent">
                      Conversacionales
                    </span>
                  </span>
                  <br />para tu Negocio
                </h1>
                
                <p className="mt-8 text-lg text-[var(--color-primary-purple)]/80 sm:text-xl leading-relaxed">
                  <strong>¿Y si pudieras conversar con tus datos como lo harías con un analista experto?</strong> Agents convierte cada tablero, métrica y reporte en una conversación útil y accionable.
                </p>

               

                <div className="mt-8 rounded-2xl bg-gradient-to-r from-[var(--color-primary-salmon)]/30 to-white/50 backdrop-blur-sm p-6 border border-[var(--color-primary-red)]/20">
                  <p className="text-lg font-bold text-[var(--color-primary-purple)] italic">
                    Democratiza el acceso a insights complejos. Sin fricciones. Sin dependencia técnica.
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
                    src="/PC-Dashboard2.png"
                    alt="Agents - Superanalistas Conversacionales"
                    className="relative h-auto w-full max-w-lg rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <ImageContentSection
          titulo="💪 Impacto Real en tu Empresa"
          subtitulo="Transforma la forma en que tu equipo interactúa con los datos"
          contenido={benefitsData}
          backgroundColor="bg-[var(--color-primary-offwhite2)]"
          imagePosition="right"
        />

        {/* Agent Types Section */}
        <ImageContentSection
          titulo="🤖 Tipos de Agents"
          subtitulo="Desde asistentes básicos hasta superanalistas especializados"
          contenido={agentTypesData}
          backgroundColor="bg-white"
          imagePosition="left"
        />

        {/* Tools Section */}
        <ProductSection
          title="Herramientas Avanzadas"
          subtitle="Capacidades que van más allá de un chatbot tradicional"
          description="Agents no solo responde preguntas, ejecuta tareas complejas que antes requerían equipos especializados. Desde búsquedas web hasta generación de documentos, cada agente es un asistente completo."
          tags={["Búsqueda Web", "Generación de Diagramas", "Creación de Imágenes", "Archivos PDF/Excel/Word/PowerPoint"]}
          primaryCTA={{
            text: "Ver herramientas en acción",
            href: "/demo",
            onClick: handleFeatureDemoClick("tools")
          }}
          secondaryCTA={{
            text: "Consultar por WhatsApp",
            href: "https://wa.me/56990784008",
            icon: <IconBrandWhatsapp size={20} />,
            external: true,
            onClick: handleFeatureWhatsAppClick("tools")
          }}
          image={{
            src: "/PC-Dashboard.png",
            alt: "Herramientas avanzadas de Agents"
          }}
          backgroundColor="bg-[var(--color-primary-offwhite2)]"
          imagePosition="right"
        />

        {/* Capabilities Section */}
        <ProductSection
          title="Capacidades Conversacionales"
          subtitle="Inteligencia que entiende tu negocio como un experto"
          description="Agents interpreta dashboards y resultados de BI y Heuristics, responde preguntas en lenguaje natural, detecta patrones y anomalías, compara escenarios y recomienda acciones específicas para tu empresa."
          tags={["Lenguaje Natural", "Interpretación de BI", "Detección de Anomalías", "Comparación de Escenarios", "Recomendaciones Automáticas"]}
          primaryCTA={{
            text: "Probar conversación",
            href: "/demo",
            onClick: handleFeatureDemoClick("conversation")
          }}
          secondaryCTA={{
            text: "Hablar con especialista",
            href: "https://wa.me/56990784008",
            icon: <IconBrandWhatsapp size={20} />,
            external: true,
            onClick: handleFeatureWhatsAppClick("conversation")
          }}
          image={{
            src: "/PC-Dashboard2.png",
            alt: "Capacidades conversacionales de Agents"
          }}
          backgroundColor="bg-white"
          imagePosition="left"
        />

        {/* Configuration Section */}
        <ProductSection
          title="Configuración Empresarial"
          subtitle="Agentes personalizados para cada necesidad"
          description="Crea y configura agentes con disponibilidad específica, instrucciones personalizadas, colores corporativos, base de conocimiento propia y acceso controlado a reportes específicos según roles y permisos."
          tags={["Personalización Total", "Control de Permisos", "Base de Conocimiento", "Branding Corporativo", "Acceso por Roles"]}
          primaryCTA={{
            text: "Ver configuración",
            href: "/demo",
            onClick: handleFeatureDemoClick("configuration")
          }}
          secondaryCTA={{
            text: "Asesoría personalizada",
            href: "https://wa.me/56990784008",
            icon: <IconBrandWhatsapp size={20} />,
            external: true,
            onClick: handleFeatureWhatsAppClick("configuration")
          }}
          image={{
            src: "/Proyeccion.png",
            alt: "Configuración empresarial de Agents"
          }}
          backgroundColor="bg-[var(--color-primary-offwhite2)]"
          imagePosition="right"
        />

        {/* Security Section */}
        <section className="px-4 py-24 sm:py-32 sm:px-6 lg:px-8 bg-white">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div>
                <div className="mb-6">
                  <span className="inline-flex items-center rounded-full bg-[var(--color-primary-red)] px-4 py-2 text-sm font-bold text-white">
                    🔒 Seguridad Corporativa
                  </span>
                </div>
                
                <h2 className="text-3xl font-bold text-[var(--color-primary-purple)] sm:text-4xl mb-6">
                  Protección Total de tu Información
                </h2>
                <p className="text-lg text-[var(--color-primary-purple)]/80 mb-8">
                  Toda la información generada por Agents se transmite y almacena de forma encriptada y segura. No se utiliza para entrenar modelos externos, protegiendo la confidencialidad de tu negocio.
                </p>

                {/* Security Features */}
                <div className="space-y-6 mb-8">
                  {[
                    {
                      icon: <IconShield size={24} />,
                      title: "Registros de uso completos",
                      description: "Auditoría total de todas las interacciones y consultas realizadas"
                    },
                    {
                      icon: <IconUserCheck size={24} />,
                      title: "Control de permisos por rol",
                      description: "Acceso granular según jerarquía y área empresarial"
                    },
                    {
                      icon: <IconDatabase size={24} />,
                      title: "Licenciamiento empresarial",
                      description: "Modelo de licencias adaptado a las necesidades corporativas"
                    },
                    {
                      icon: <IconCpu size={24} />,
                      title: "Auditoría de interacciones",
                      description: "Trazabilidad completa para cumplimiento y governance"
                    }
                  ].map((feature, index) => (
                    <div key={index} className="flex items-start">
                      <div className="flex-shrink-0 w-12 h-12 bg-[var(--color-primary-salmon)]/20 rounded-lg flex items-center justify-center mr-4">
                        <div className="text-[var(--color-primary-red)]">
                          {feature.icon}
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-[var(--color-primary-purple)] mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-[var(--color-primary-purple)]/70">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-[var(--color-primary-salmon)]/20 p-6 border border-[var(--color-primary-red)]/30">
                  <p className="text-base font-semibold text-[var(--color-primary-purple)] italic">
                    🔐 Seguridad empresarial sin comprometer la usabilidad. Tus datos permanecen seguros y privados.
                  </p>
                </div>
              </div>

              {/* Illustration */}
              <div className="flex justify-center">
                <div className="relative">
                  <img
                    src="/PC-Dashboard.png"
                    alt="Seguridad corporativa Agents"
                    className="h-auto w-full max-w-md rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="px-4 py-24 sm:py-32 sm:px-6 lg:px-8 bg-gradient-to-br from-[var(--color-primary-salmon)] via-[var(--color-primary-salmon)] to-[var(--color-primary-red)]/30">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold text-[var(--color-primary-purple)] sm:text-4xl mb-6">
              🚀 ¿Listo para conversar con tu negocio?
            </h2>
            <p className="text-lg text-[var(--color-primary-purple)]/80 mb-4">
              Tu equipo puede estar tomando decisiones inteligentes en menos de una semana.
            </p>
            <p className="text-base text-[var(--color-primary-purple)]/70 mb-12">
              Cada miembro del equipo tendrá acceso a un analista experto que nunca se cansa, nunca se equivoca y siempre está disponible.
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
                Agents: la forma más intuitiva y poderosa de entender tu negocio.
              </p>
            </div>
          </div>
        </section>

        <FooterSection />
      </div>
    </>
  );
}
