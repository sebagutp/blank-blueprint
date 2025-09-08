import Head from "next/head";
import { Navbar } from "../components/Navbar";
import { FooterSection } from "../components/Footer";
import { FAQSection } from "../components/FAQSection";
import { InicioFormulario } from "../components/InicioFormulario"; 
import { HeroSection } from "../components/Hero";
import { 
  InicioHero, 
  InicioPlatformDescription,
  InicioDataCarousel, 
  InicioCompaniesCarousel, 
  InicioBenefits, 
  InicioProduct1,
  InicioProduct2,
  InicioProduct3,
  InicioTestimonials, 
  InicioPricing, 
  InicioOnboarding 
} from "../components/InicioSections";

export default function Inicio() {
  return (
    <>
      <Head>
        {/* Meta tags básicos */}
        <title>
          Datawalt | Convierte tus datos en decisiones - BI Chile
        </title>
        <meta
          name="description"
          content="¿Y si tu empresa pudiera tomar mejores decisiones, más rápido, sin depender de analistas ni esperar semanas por reportes? Descubre cómo +2.000 usuarios activos transforman datos en decisiones."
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
        <link rel="canonical" href="https://datawalt.cl/inicio" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://datawalt.cl/inicio" />
        <meta
          property="og:title"
          content="Datawalt | Convierte tus datos en decisiones - BI Chile"
        />
        <meta
          property="og:description"
          content="¿Y si tu empresa pudiera tomar mejores decisiones, más rápido, sin depender de analistas ni esperar semanas por reportes? Descubre cómo +2.000 usuarios activos transforman datos en decisiones."
        />
        <meta property="og:image" content="https://datawalt.cl/datawalt.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="es_CL" />
        <meta property="og:site_name" content="Datawalt" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://datawalt.cl/inicio" />
        <meta
          property="twitter:title"
          content="Datawalt | Convierte tus datos en decisiones - BI Chile"
        />
        <meta
          property="twitter:description"
          content="¿Y si tu empresa pudiera tomar mejores decisiones, más rápido, sin depender de analistas ni esperar semanas por reportes? Descubre cómo +2.000 usuarios activos transforman datos en decisiones."
        />
        <meta
          property="twitter:image"
          content="https://datawalt.cl/datawalt.png"
        />

        {/* Favicons */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/datawalt.png" />
      </Head>

      <div className="font-recoleta min-h-screen">
        <Navbar />
        <HeroSection />
  
        
        <InicioBenefits />
        <InicioProduct1 />
        <InicioProduct2 />
        <InicioProduct3 />
        <InicioTestimonials />
        
        <InicioOnboarding />
        <FAQSection />
        <InicioFormulario />
        <FooterSection />
      </div>
    </>
  );
}