import Image from "next/image";
import { SocialProofSection } from "./SocialProof";
import { IconClock } from "@tabler/icons-react";

export function HeroSection() {
  return (
    <section className="flex min-h-[calc(100dvh-4rem)] items-center border-b-3 bg-[var(--color-primary-offwhite)] px-4 py-8 sm:px-[clamp(16px,4vw,56px)] sm:pt-[clamp(2px,4vh,32px)] sm:pb-[clamp(10px,6.5vh,80px)] lg:pt-[clamp(12px,6vh,64px)] lg:pb-[clamp(16px,8vh,96px)] xl:pt-[clamp(16px,7vh,80px)] xl:pb-[clamp(24px,9vh,120px)]">
      <div className="mx-auto w-full max-w-[90rem]">
        {/* Mobile Layout */}
        <div className="flex flex-col sm:hidden">
          {/* Title and Subtitle */}
          <div className="mb-6">
            <h1 className="text-[1.75rem] leading-[1.15] font-medium text-balance text-[var(--color-primary-purple)]">
              <span className="inline">
                Reducimos en un{" "}
                <span className="font-bold whitespace-nowrap text-[var(--color-primary-red)]">
                  70% tu
                </span>
              </span>{" "}
              <span className="inline">
                <span className="font-bold text-[var(--color-primary-red)]">
                  tiempo
                </span>{" "}
                de reportería
              </span>{" "}
              <span className="inline">
                con{" "}
                <span className="font-bold text-[var(--color-primary-red)]">
                  dashboards
                </span>{" "}
                que
              </span>{" "}
              <span className="inline">
                se{" "}
                <span className="font-bold whitespace-nowrap text-[var(--color-primary-red)]">
                  actualizan solos
                </span>
              </span>
            </h1>

            <h2 className="mt-4 text-[0.875rem] leading-[1.5] font-normal text-[var(--color-primary-purple)]">
              Dashboards conectados directamente a tu ERP que se actualizan cada hora. De 20 horas semanales en reportes a 6 horas en
              análisis estratégico.
            </h2>
          </div>

          {/* Image and Stats */}
          <div className="mb-8">
            <div className="relative mx-auto mb-8 w-full max-w-[280px]">
              <Image
                src="/devices/mbproplataforma.webp"
                alt="Dashboard automatizado Datawalt en laptop mostrando reportes ERP en tiempo real con gráficos de análisis empresarial"
                width={1920}
                height={1080}
                priority
                className="pointer-events-none relative z-10 mx-auto w-full object-contain drop-shadow-2xl"
              />
              <Image
                src="/devices/iphonefilled2.webp"
                alt="Aplicación móvil Datawalt con dashboards responsivos para Business Intelligence en iPhone"
                width={1080}
                height={2340}
                className="pointer-events-none absolute -right-2 bottom-0 z-20 w-[60px] object-contain drop-shadow-xl"
              />
            </div>

            {/* Quick Stats */}
            <div className="mx-auto w-full max-w-[280px]">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-[var(--color-primary-red)]">
                    +7
                  </div>
                  <div className="mt-1 text-[11px] leading-[1.3] text-[var(--color-primary-purple)] opacity-70">
                    Años especializados
                    <br /> en datos
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[var(--color-primary-red)]">
                    +60
                  </div>
                  <div className="mt-1 text-[11px] leading-[1.3] text-[var(--color-primary-purple)] opacity-70">
                    Empresas
                    <br /> transformadas
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[var(--color-primary-red)]">
                    70%
                  </div>
                  <div className="mt-1 text-[11px] leading-[1.3] text-[var(--color-primary-purple)] opacity-70">
                    Menos tiempo
                    <br /> en reportes
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="mb-8">
            <button
              onClick={() => {
                const elemento = document.getElementById("contacto");
                if (elemento) {
                  const offsetTop = elemento.offsetTop - 80;
                  window.scrollTo({
                    top: offsetTop,
                    behavior: "smooth",
                  });
                }
              }}
              className="flex w-full cursor-pointer items-center justify-center border-2 border-[var(--color-primary-purple)] bg-[var(--color-primary-red)] px-5 py-3.5 text-[16px] font-semibold text-white shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
            >
              <IconClock size={22} className="mr-2.5" />
              Ahorra 14 horas semanales
            </button>

            {/* Objections Handling */}
            <div className="mt-3.5 text-center">
              <div className="text-[13px] text-gray-500">
                ✅ Programa demo sin costo
              </div>
            </div>
          </div>

          {/* Social Proof */}
          <div className="w-full">
            <SocialProofSection />
          </div>
        </div>

        {/* Desktop/Tablet Layout (unchanged) */}
        <div className="hidden grid-cols-1 items-stretch gap-8 sm:grid lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="mt-0 max-w-3xl self-stretch lg:self-auto">
            <h1 className="text-[clamp(2rem,2.2vw,2.5rem)] leading-[1.2] font-medium text-balance text-[var(--color-primary-purple)] md:text-[clamp(2.25rem,2.6vw,3rem)] lg:text-[clamp(2.5rem,3vw,3.5rem)] xl:text-[clamp(2.75rem,3.6vw,5rem)]">
              <span className="inline xl:block xl:whitespace-nowrap">
                Reducimos en un{" "}
                <span className="font-bold whitespace-nowrap text-[var(--color-primary-red)]">
                  70% tu
                </span>
                <span className="hidden sm:inline xl:hidden"> </span>
              </span>{" "}
              <span className="inline xl:block xl:whitespace-nowrap">
                <span className="font-bold text-[var(--color-primary-red)]">
                  tiempo
                </span>{" "}
                de reportería
                <span className="hidden sm:inline xl:hidden"> </span>
              </span>{" "}
              <span className="inline xl:block xl:whitespace-nowrap">
                con{" "}
                <span className="font-bold text-[var(--color-primary-red)]">
                  dashboards
                </span>{" "}
                que
                <span className="hidden sm:inline xl:hidden"> </span>
              </span>{" "}
              <span className="inline xl:block xl:whitespace-nowrap">
                se{" "}
                <span className="font-bold whitespace-nowrap text-[var(--color-primary-red)]">
                  actualizan solos
                </span>
              </span>
            </h1>

            <h2 className="mt-[clamp(12px,2.5vh,48px)] text-[clamp(1rem,1.2vw,1.2rem)] leading-[1.6] font-normal text-[var(--color-primary-purple)] md:text-[clamp(1.125rem,1.35vw,1.35rem)] lg:text-[clamp(1.25rem,1.45vw,1.5rem)] xl:text-[clamp(1.35rem,1.6vw,1.75rem)]">
              Dashboards conectados directamente a tu ERP que se actualizan cada
              hora. De 20 horas semanales en reportes a 6 horas en
              análisis estratégico.
            </h2>

            <div className="mt-[clamp(16px,3vh,64px)]">
              <button
                onClick={() => {
                  const elemento = document.getElementById("contacto");
                  if (elemento) {
                    const offsetTop = elemento.offsetTop - 80;
                    window.scrollTo({
                      top: offsetTop,
                      behavior: "smooth",
                    });
                  }
                }}
                className="flex w-auto cursor-pointer items-center justify-center border-2 border-[var(--color-primary-purple)] bg-[var(--color-primary-red)] px-8 py-4 text-[17px] font-semibold text-white shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
              >
                <IconClock size={25} className="mr-2.5" />
                Ahorra 14 horas semanales
              </button>

              <div className="mt-3.5 text-left">
                <div className="text-sm text-gray-500">
                  ✅ Programa demo sin costo
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex flex-col items-center self-stretch lg:self-auto">
            <div className="relative aspect-[16/10] w-full max-w-none">
              <Image
                src="/devices/mbproplataforma.webp"
                alt="Dashboard automatizado Datawalt en laptop mostrando reportes ERP en tiempo real con gráficos de análisis empresarial"
                width={1920}
                height={1080}
                priority
                className="pointer-events-none relative z-10 mx-auto w-[94%] max-w-full object-contain drop-shadow-2xl md:w-[92%] md:max-w-xl"
              />
              <Image
                src="/devices/iphonefilled2.webp"
                alt="Aplicación móvil Datawalt con dashboards responsivos para Business Intelligence en iPhone"
                width={1080}
                height={2340}
                className="pointer-events-none absolute -right-4 bottom-0 z-20 w-24 object-contain drop-shadow-xl md:-right-6 md:-bottom-2 md:w-28 lg:w-32"
              />
            </div>

            <div className="mt-[clamp(4px,1vh,12px)] w-full max-w-none sm:w-[94%] md:w-[92%] md:max-w-xl xl:mt-10">
              <div className="grid grid-cols-3 gap-6 text-center xl:gap-16">
                <div>
                  <div className="text-xl font-bold text-[var(--color-primary-red)] md:text-3xl xl:text-4xl">
                    +7
                  </div>
                  <div className="text-xs text-[var(--color-primary-purple)] opacity-60 md:text-sm xl:text-base">
                    Años especializados
                    <br className="sm:hidden" /> en datos
                  </div>
                </div>
                <div>
                  <div className="text-xl font-bold text-[var(--color-primary-red)] md:text-3xl xl:text-4xl">
                    +60
                  </div>
                  <div className="text-xs text-[var(--color-primary-purple)] opacity-60 md:text-sm xl:text-base">
                    Empresas
                    <br className="sm:hidden" /> transformadas
                  </div>
                </div>
                <div>
                  <div className="text-xl font-bold text-[var(--color-primary-red)] md:text-3xl xl:text-4xl">
                    70%
                  </div>
                  <div className="text-xs text-[var(--color-primary-purple)] opacity-60 md:text-sm xl:text-base">
                    Menos tiempo
                    <br className="sm:hidden" /> en reportes
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Proof Footer - Desktop only */}
        <div className="mt-[clamp(32px,8vh,80px)] hidden w-full sm:block">
          <SocialProofSection />
        </div>
      </div>
    </section>
  );
}
