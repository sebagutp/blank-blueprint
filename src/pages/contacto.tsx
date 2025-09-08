import Head from "next/head";
import { Navbar } from "~/components/Navbar";
import { FooterSection } from "~/components/Footer";
import { FormularioVertical } from "~/components/FormularioVertical";
import { IconBrandWhatsapp, IconCalendar } from "@tabler/icons-react";

export default function ContactoPage() {
  const handleWhatsappClick = () => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: "contacto_whatsapp" });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  const handleDemoClick = () => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: "contacto_demo" });
      } catch (error) {
        console.log("GTM tracking error:", error);
      }
    }
  };

  return (
    <>
      <Head>
        <title>Contacto - Datawalt | Business Intelligence Chile</title>
        <meta
          name="description"
          content="Contáctanos para conocer más sobre nuestras soluciones de Business Intelligence y dashboards automatizados. Agenda una demo o habla con nuestros expertos."
        />
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Contacto - Datawalt | Business Intelligence Chile" />
        <meta
          property="og:description"
          content="Contáctanos para conocer más sobre nuestras soluciones de Business Intelligence y dashboards automatizados."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://datawalt.cl/contacto" />
      </Head>

      <main className="min-h-screen bg-[var(--color-primary-offwhite)]">
        <Navbar />
        
        {/* Header Section */}
        <section className="bg-[var(--color-primary-salmon)] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="mb-4 text-4xl font-bold text-[var(--color-primary-purple)] sm:text-5xl">
                Conversemos
              </h1>
              <p className="text-lg text-[var(--color-primary-purple)]/90">
                Déjanos tus datos y te contactaremos a la brevedad
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-16">
              <FormularioVertical />
            </div>

            {/* Two Columns Section */}
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              {/* Column 1: Contact Info */}
              <div className="space-y-8">
                <div>
                  <h3 className="mb-6 text-2xl font-bold text-[var(--color-primary-purple)]">
                    Datos de Contacto
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="mb-2 font-semibold text-[var(--color-primary-purple)]">
                        Teléfono
                      </h4>
                      <p className="text-gray-700">+56 9 9078 4008</p>
                    </div>
                    <div>
                      <h4 className="mb-2 font-semibold text-[var(--color-primary-purple)]">
                        Email
                      </h4>
                      <p className="text-gray-700">contacto@datawalt.cl</p>
                    </div>
                    <div>
                      <h4 className="mb-2 font-semibold text-[var(--color-primary-purple)]">
                        Dirección
                      </h4>
                      <p className="text-gray-700">
                        Nueva Tajamar 481, Torre Sur, Oficina 2101<br />
                        Las Condes, Santiago
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-4">
                  <a
                    href="https://wa.me/56990784008"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleWhatsappClick}
                    className="flex w-full cursor-pointer items-center justify-center rounded-[10em] border-2 border-[var(--color-primary-purple)] bg-[var(--color-primary-red)] px-6 py-3 text-white shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
                  >
                    <IconBrandWhatsapp size={24} className="mr-3 h-6 w-6" />
                    Hablemos por WhatsApp
                  </a>

                  <a
                    href="https://calendar.app.google/bfDJ2MTcZQ8swUpw8"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleDemoClick}
                    className="flex w-full cursor-pointer items-center justify-center rounded-[10em] border-2 border-[var(--color-primary-purple)] bg-white px-6 py-3 text-[var(--color-primary-purple)] shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
                  >
                    <IconCalendar size={24} className="mr-3 h-6 w-6" />
                    Agenda una demo
                  </a>
                </div>
              </div>

              {/* Column 2: Office Location */}
              <div>
                <h3 className="mb-6 text-2xl font-bold text-[var(--color-primary-purple)]">
                  Visítanos en nuestras oficinas
                </h3>
                <div className="overflow-hidden rounded-lg shadow-lg">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d3330.266329634914!2d-70.60806707346264!3d-33.41630019576547!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sTorre%20Sur%20-%20Tajamar%20481%2C%20Oficina%202101%2C%207550099%20Las%20Condes%2C%20Regi%C3%B3n%20Metropolitana!5e0!3m2!1ses-419!2scl!4v1756950894615!5m2!1ses-419!2scl" 
                    width="100%" 
                    height="450" 
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación oficina Datawalt"
                  />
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