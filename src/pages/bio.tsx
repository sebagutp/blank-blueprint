import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { 
  IconBrandWhatsapp,
  IconCalendar,
  IconWorldWww,
  IconChartBar,
  IconBrain,
  IconCrystalBall,
  IconShare,
  IconCheck,
  IconExternalLink
} from "@tabler/icons-react";

export default function BioPage() {
  const [copied, setCopied] = useState(false);

  // Tracking functions
  const handleDemoClick = () => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: "bio_demo_click" });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  const handleWhatsAppClick = () => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: "bio_whatsapp_click" });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  const handleWebsiteClick = () => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: "bio_website_click" });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  const handleProductClick = (product: string) => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: `bio_${product}_click` });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  const handleShareClick = async () => {
    const url = window.location.href;
    
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      
      if (typeof window !== "undefined") {
        try {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
          (window as any).dataLayer?.push({ event: "bio_share_click" });
        } catch (error) {
          console.log("GTM tracking error:", error);
        }
      }
    } catch (err) {
      console.error('Failed to copy URL:', err);
    }
  };

  // Estilo primario (rojo) - basado en navbar WhatsApp button
  const primaryButtonClass = "w-full flex items-center justify-center gap-3 border-2 border-[var(--color-primary-purple)] bg-[var(--color-primary-red)] text-white font-bold text-lg py-4 px-6 shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]";

  // Estilo secundario (azul) - usando color azul de la paleta
  const secondaryButtonClass = "w-full flex items-center justify-center gap-3 border-2 border-[var(--color-primary-purple)] bg-[var(--color-primary-purple)] text-white font-bold text-lg py-4 px-6 shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-red)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-red)]";

  // Estilo link (blanco) - basado en navbar demo button
  const linkButtonClass = "w-full flex items-center justify-center gap-3 border-2 border-[var(--color-primary-purple)] bg-white text-[var(--color-primary-purple)] font-bold text-lg py-4 px-6 shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]";

  return (
    <>
      <Head>
        <title>Datawalt - Enlaces Rápidos | Business Intelligence & IA</title>
        <meta
          name="description"
          content="Acceso rápido a todos los productos y servicios de Datawalt. Transforma tus datos en decisiones inteligentes con BI, Heuristics y Agents."
        />
        <meta
          name="keywords"
          content="Datawalt, business intelligence, IA, análisis de datos, dashboards, heuristics, agents, Chile"
        />
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="es-CL" />
        <link rel="canonical" href="https://datawalt.cl/bio" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://datawalt.cl/bio" />
        <meta property="og:title" content="Datawalt - Enlaces Rápidos | Business Intelligence & IA" />
        <meta property="og:description" content="Acceso rápido a todos los productos y servicios de Datawalt. Transforma tus datos en decisiones inteligentes." />
        <meta property="og:image" content="https://datawalt.cl/datawalt.png" />
        <meta property="og:locale" content="es_CL" />
        <meta property="og:site_name" content="Datawalt" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://datawalt.cl/bio" />
        <meta property="twitter:title" content="Datawalt - Enlaces Rápidos | Business Intelligence & IA" />
        <meta property="twitter:description" content="Acceso rápido a todos los productos y servicios de Datawalt." />
        <meta property="twitter:image" content="https://datawalt.cl/datawalt.png" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-[var(--color-primary-offwhite2)] via-[var(--color-primary-offwhite2)] to-[var(--color-primary-salmon)]/20 font-recoleta">
        {/* Container optimizado para mobile */}
        <div className="mx-auto max-w-md px-4 py-8">
          {/* Header con logo y descripción */}
          <div className="mb-8 text-center">
            <div className="mb-6 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary-red)]/20 to-[var(--color-primary-salmon)]/20 rounded-3xl blur-xl"></div>
                <Image
                  src="/datawalt.png"
                  alt="Datawalt"
                  width={180}
                  height={60}
                  className="relative h-16 w-auto"
                  priority
                />
              </div>
            </div>
            
            <h1 className="text-2xl font-bold text-[var(--color-primary-purple)] mb-3">
              Datawalt
            </h1>
            
            <p className="text-base text-[var(--color-primary-purple)]/80 leading-relaxed px-2">
              Transforma tus datos empresariales en decisiones inteligentes con BI, IA y análisis predictivo.
            </p>
          </div>

          {/* Botones principales */}
          <div className="space-y-4 mb-8">
            {/* Demo - CTA Primario */}
            <Link
              href="/demo"
              onClick={handleDemoClick}
              className={primaryButtonClass}
            >
              <IconCalendar size={24} />
              <span>Agendar una Demo</span>
            </Link>

            {/* WhatsApp - CTA Secundario */}
            <a
              href="https://wa.me/56990784008"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className={secondaryButtonClass}
            >
              <IconBrandWhatsapp size={24} />
              <span>WhatsApp</span>
              <IconExternalLink size={18} className="opacity-70" />
            </a>

            {/* Visita web */}
            <Link
              href="/"
              onClick={handleWebsiteClick}
              className={linkButtonClass}
            >
              <IconWorldWww size={24} />
              <span>Visita nuestra web</span>
            </Link>
          </div>

          {/* Separador */}
          <div className="flex items-center mb-6">
            <div className="flex-1 border-t-2 border-[var(--color-primary-purple)]/20"></div>
            <span className="px-4 text-sm font-semibold text-[var(--color-primary-purple)]/60">
              PRODUCTOS
            </span>
            <div className="flex-1 border-t-2 border-[var(--color-primary-purple)]/20"></div>
          </div>

          {/* Productos */}
          <div className="space-y-4 mb-8">
            {/* Business Intelligence */}
            <Link
              href="/productos/BI"
              onClick={() => handleProductClick("bi")}
              className={linkButtonClass}
            >
              <IconChartBar size={24} />
              <span>Business Intelligence</span>
            </Link>

            {/* Heuristics (Planner) */}
            <Link
              href="/productos/heuristics"
              onClick={() => handleProductClick("heuristics")}
              className={linkButtonClass}
            >
              <IconCrystalBall size={24} />
              <span>Planner</span>
            </Link>

            {/* Agents */}
            <Link
              href="/productos/agents"
              onClick={() => handleProductClick("agents")}
              className={linkButtonClass}
            >
              <IconBrain size={24} />
              <span>Agents</span>
            </Link>
          </div>

          {/* Compartir */}
          <div className="border-t-2 border-[var(--color-primary-purple)]/20 pt-6">
            <button
              onClick={handleShareClick}
              className="w-full flex items-center justify-center gap-2 text-[var(--color-primary-purple)]/70 text-sm font-medium py-3 px-4 rounded-xl border border-[var(--color-primary-purple)]/20 hover:bg-white/50 transition-colors"
            >
              {copied ? (
                <>
                  <IconCheck size={18} className="text-green-600" />
                  <span className="text-green-600">¡Enlace copiado!</span>
                </>
              ) : (
                <>
                  <IconShare size={18} />
                  <span>Compartir esta página</span>
                </>
              )}
            </button>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-xs text-[var(--color-primary-purple)]/50">
              © 2024 Datawalt. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
