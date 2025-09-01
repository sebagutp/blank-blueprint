import Head from "next/head";
import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/Hero";
import { MainFeatures } from "../components/MainFeatures";
import { Features } from "../components/Features";
import { FooterSection } from "../components/Footer";
import { Formulario } from "../components/Formulario";
import { CTASection } from "../components/CTASection";
import { FAQSection } from "../components/FAQSection";
import { FounderNote } from "../components/FounderNote";
import Testimonios from "../components/Testimonios";

export default function Home() {
  return (
    <>
      <Head>
        {/* Meta tags básicos */}
        <title>
          Datawalt | Business Intelligence y Dashboards Automatizados ERP
        </title>
        <meta
          name="description"
          content="Reduce 70% del tiempo en reportes con business intelligence y dashboards automatizados. Conectamos tu ERP con IA para decisiones más inteligentes. +60 empresas en Chile ya optimizan su gestión con Datawalt."
        />
        <meta
          name="keywords"
          content="dashboards automatizados, business intelligence Chile, reportes automatizados ERP, análisis de datos empresarial, plataforma BI, reducir tiempo reportería, inteligencia de negocios Santiago, tableros de control, Datawalt"
        />

        {/* SEO técnico */}
        <meta name="robots" content="index, follow" />
        <meta name="language" content="es-CL" />
        <meta name="author" content="Datawalt" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://datawalt.cl" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://datawalt.cl" />
        <meta
          property="og:title"
          content="Datawalt | Business Intelligence y Dashboards Automatizados ERP Chile"
        />
        <meta
          property="og:description"
          content="Transformamos datos en decisiones inteligentes con análisis de datos, business intelligence y automatización de procesos. Soluciones de IA para empresas que buscan optimizar su inteligencia de negocios."
        />
        <meta property="og:image" content="https://datawalt.cl/datawalt.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="es_CL" />
        <meta property="og:site_name" content="Datawalt" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://datawalt.cl" />
        <meta
          property="twitter:title"
          content="Datawalt | Dashboards Automatizados ERP - Reduce 70% tu Tiempo de Reportería"
        />
        <meta
          property="twitter:description"
          content="Transformamos datos en decisiones inteligentes con análisis de datos, business intelligence y automatización de procesos. Soluciones de IA para empresas que buscan optimizar su inteligencia de negocios."
        />
        <meta
          property="twitter:image"
          content="https://datawalt.cl/datawalt.png"
        />

        {/* Favicons */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/datawalt.png" />

        {/* Datos estructurados JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://datawalt.cl",
              name: "Datawalt",
              alternateName: "Datawalt",
              url: "https://datawalt.cl",
              logo: "https://datawalt.cl/datawalt.png",
              description:
                "Líder en Business Intelligence y automatización de reportes ERP en Chile. Reducimos 70% del tiempo en reportería con IA y dashboards automáticos. +60 empresas transformadas desde 2018.",
              foundingDate: "2018",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Nueva Tajamar 481, Torre Sur, Oficina 2101",
                addressLocality: "Las Condes",
                addressRegion: "Santiago",
                addressCountry: "CL",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+56-9-9078-4008",
                email: "contacto@datawalt.cl",
                contactType: "customer service",
                availableLanguage: "Spanish",
              },
              sameAs: [
                "https://linkedin.com/company/datawalt",
                "https://instagram.com/datawalt",
              ],
              offers: {
                "@type": "Service",
                name: "Dashboards Automatizados ERP",
                description:
                  "Plataforma de Business Intelligence que conecta con ERP para automatizar reportes y reducir tiempo de gestión",
                provider: {
                  "@type": "Organization",
                  name: "Datawalt",
                },
              },
            }),
          }}
        />
      </Head>

      <div className="font-recoleta min-h-screen">
        <Navbar />
        <HeroSection />
        <MainFeatures />
        <Features />
        <Testimonios />
        <CTASection />
        <FAQSection />
        <FounderNote />
        <Formulario />
        <FooterSection />
      </div>
    </>
  );
}
