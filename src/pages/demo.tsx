import Head from "next/head";
import { Navbar } from "~/components/Navbar";
import { FooterSection } from "~/components/Footer";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function DemoPage() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    // Check on mount
    checkIfMobile();

    // Check on resize
    window.addEventListener('resize', checkIfMobile);
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  const handleDemoTracking = () => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: "demo_page_visit" });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  useEffect(() => {
    handleDemoTracking();
  }, []);

  return (
    <>
      <Head>
        <title>Agendar Demo - Datawalt | Business Intelligence Chile</title>
        <meta
          name="description"
          content="Agenda una demo personalizada de nuestras soluciones de Business Intelligence. Descubre cómo Datawalt puede transformar los datos de tu empresa."
        />
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Agendar Demo - Datawalt | Business Intelligence Chile" />
        <meta
          property="og:description"
          content="Agenda una demo personalizada de nuestras soluciones de Business Intelligence."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://datawalt.cl/demo" />
      </Head>

      <main className="min-h-screen bg-[var(--color-primary-offwhite)]">
        <Navbar />
        
        {/* Header Section */}
        <section className="bg-[var(--color-primary-salmon)] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="mb-4 text-4xl font-bold text-[var(--color-primary-purple)] sm:text-5xl">
                Agenda tu Demo
              </h1>
              <p className="text-lg text-[var(--color-primary-purple)]/90">
                Descubre cómo Datawalt puede transformar los datos de tu empresa
              </p>
            </div>
          </div>
        </section>

        {/* Calendar Section */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl">
              <div className="mb-8 text-center">
                <h2 className="mb-4 text-2xl font-bold text-[var(--color-primary-purple)]">
                  Selecciona el horario que mejor te acomode
                </h2>
                <p className="text-gray-700">
                  Nuestros expertos te mostrarán cómo implementar Business Intelligence 
                  en tu empresa y responderán todas tus preguntas.
                </p>
              </div>

              {/* Responsive Calendar Container */}
              <div className="relative overflow-hidden rounded-lg border-2 border-[var(--color-primary-purple)] shadow-[8px_8px_0_0_var(--color-primary-purple)]">
                <div className="aspect-w-16 aspect-h-9 relative w-full" style={{ paddingBottom: isMobile ? '150%' : '75%' }}>
                  <iframe
                    src="https://calendar.app.google/bfDJ2MTcZQ8swUpw8"
                    className="absolute inset-0 h-full w-full"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    title="Agendar Demo - Datawalt"
                  />
                </div>
              </div>

              {/* Additional Info */}
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="rounded-lg bg-white p-6 shadow-lg border-2 border-[var(--color-primary-purple)]/20">
                  <h3 className="mb-3 font-semibold text-[var(--color-primary-purple)]">
                    📅 Duración
                  </h3>
                  <p className="text-gray-700">
                    45 minutos de demo personalizada
                  </p>
                </div>

                <div className="rounded-lg bg-white p-6 shadow-lg border-2 border-[var(--color-primary-purple)]/20">
                  <h3 className="mb-3 font-semibold text-[var(--color-primary-purple)]">
                    💻 Modalidad
                  </h3>
                  <p className="text-gray-700">
                    Videollamada online vía Google Meet
                  </p>
                </div>

                <div className="rounded-lg bg-white p-6 shadow-lg border-2 border-[var(--color-primary-purple)]/20">
                  <h3 className="mb-3 font-semibold text-[var(--color-primary-purple)]">
                    🎯 Contenido
                  </h3>
                  <p className="text-gray-700">
                    Demo en vivo adaptada a tu industria
                  </p>
                </div>
              </div>

              {/* Contact Alternative */}
              <div className="mt-12 rounded-lg bg-[var(--color-primary-salmon)] p-8 text-center">
                <h3 className="mb-4 text-xl font-bold text-[var(--color-primary-purple)]">
                  ¿Prefieres coordinar por teléfono?
                </h3>
                <p className="mb-6 text-[var(--color-primary-purple)]/90">
                  Llámanos directamente y coordinamos la demo que mejor se adapte a tus necesidades
                </p>
                <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                  <a
                    href="tel:+56990784008"
                    className="inline-flex cursor-pointer items-center rounded-[10em] border-2 border-[var(--color-primary-purple)] bg-white px-6 py-3 text-[var(--color-primary-purple)] shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
                  >
                    📞 +56 9 9078 4008
                  </a>
                  <Link
                    href="/contacto"
                    className="inline-flex cursor-pointer items-center rounded-[10em] border-2 border-[var(--color-primary-purple)] bg-[var(--color-primary-purple)] px-6 py-3 text-white shadow-[4px_4px_0_0_rgba(0,0,0,0.2)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_rgba(0,0,0,0.2)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_rgba(0,0,0,0.2)]"
                  >
                    ✉️ Formulario de contacto
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FooterSection />
      </main>
    </>
  );
}