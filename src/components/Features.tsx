import React from "react";
import {
  IconLockOpen,
  IconChartBar,
  IconBulb,
  IconBrain,
  IconArrowNarrowRight,
} from "@tabler/icons-react";
import AllInOneCarousel from "./AllInOneCarousel";

export function Features() {
  return (
    <>
      <section
        id="all-in-one"
        className="border-b-3 bg-[var(--color-primary-offwhite)]"
      >
        <div className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:pt-16 sm:pb-32">
          <div className="text-center">
            <p className="font-refinder mb-2 text-xs font-semibold tracking-wider text-[var(--color-secondary-purple)] uppercase sm:text-sm">
              PLATAFORMA SAAS
            </p>
            <h2 className="mb-3 text-3xl font-bold text-[var(--color-primary-purple)] sm:text-4xl md:text-5xl">
              Todo en uno
            </h2>
            <p className="mx-auto max-w-4xl px-2 text-base text-[var(--color-primary-purple)] sm:px-4 sm:text-lg md:text-xl">
              La plataforma integral que transforma tus datos en una ventaja
              competitiva real:
              <br />
              <span className="mt-1 block">
                Desde la conexión hasta la acción, todo en un solo lugar
              </span>
            </p>
          </div>

          {/* Carousel Section - SplideJS */}
          <AllInOneCarousel />

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-1 gap-6 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: <IconLockOpen size={24} strokeWidth={1.8} />,
                title: "Desbloquea tus datos",
                points: [
                  "Extracción desde tu ERP en pocas horas",
                  "Unifica métricas confiables en un solo modelo",
                  "Datos listos para análisis, IA y automatizaciones",
                ],
                cta: "Descubre Warp",
              },
              {
                icon: <IconChartBar size={24} strokeWidth={1.8} />,
                title: "Reportes en 48 horas",
                points: [
                  "Dashboards a medida para tu negocio",
                  "Conexión directa a tu ERP y modelo listo para BI",
                  "Actualizaciones automáticas diariamente",
                ],
                cta: "Descubre BI",
              },
              {
                icon: <IconBulb size={24} strokeWidth={1.8} />,
                title: "Decide con certeza",
                points: [
                  "Pronósticos y simulaciones con métricas de precisión",
                  "Recomendaciones para reposición, producción y capacidad",
                  "Optimización para scheduling y abastecimiento",
                ],
                cta: "Descubre Heuristics",
              },
              {
                icon: <IconBrain size={24} strokeWidth={1.8} />,
                title: "Complementa tu análisis",
                points: [
                  "Consultas en lenguaje natural sobre tus datos",
                  "Entiende el contexto de múltiples reportes a la vez",
                  "Agentes con PC: ejecutan tareas e integraciones",
                ],
                cta: "Descubre Agents",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="group flex h-full flex-col border border-[var(--color-primary-purple)] bg-white p-5 shadow-[4px_4px_0_0_var(--color-primary-purple)] ring-1 ring-black/5 transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)] sm:p-6"
              >
                <div className="mb-3 flex items-center gap-3 sm:mb-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary-offwhite2)] text-[var(--color-primary-red)] sm:h-12 sm:w-12">
                    <div className="sm:hidden">
                      {React.cloneElement(card.icon, { size: 20 })}
                    </div>
                    <div className="hidden sm:block">{card.icon}</div>
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--color-primary-purple)] sm:text-xl">
                    {card.title}
                  </h3>
                </div>
                <ul className="mb-5 space-y-2 sm:mb-6">
                  {card.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-start text-sm text-[var(--color-primary-purple)] sm:text-base"
                    >
                      <svg
                        className="mt-0.5 mr-2 h-4 w-4 flex-shrink-0 text-[var(--color-primary-red)] sm:h-5 sm:w-5"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <path
                          d="M7.5 12.5l3 3 6-6"
                          stroke="white"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />
                      </svg>
                      <span className="leading-relaxed">{p}</span>
                    </li>
                  ))}
                </ul>
                <button className="mt-auto inline-flex w-full items-center justify-between rounded-md border border-[var(--color-primary-purple)] px-3 py-2 text-xs font-semibold text-[var(--color-primary-purple)] transition hover:bg-[var(--color-primary-purple)] hover:text-white sm:px-4 sm:text-sm">
                  <span>{card.cta}</span>
                  <IconArrowNarrowRight
                    size={16}
                    strokeWidth={2}
                    className="sm:h-[18px] sm:w-[18px]"
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function FeaturesSection() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      {/* Feature 2: BI Potenciado con IA */}
      <div
        id="inteligencia-de-negocios"
        className="mb-16 grid scroll-mt-16 grid-cols-1 items-center gap-8 sm:mb-20 sm:gap-12 lg:grid-cols-2"
      >
        <div className="order-2 lg:order-1">
          <div className="flex aspect-video items-center justify-center rounded-lg bg-[var(--color-primary-offwhite)] p-4">
            <span className="text-sm text-[var(--color-primary-purple)] sm:text-base">
              Dashboard interactivo
            </span>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <h3 className="mb-4 text-xl font-bold text-[var(--color-primary-purple)] sm:text-2xl">
            Dashboards que hablan tu idioma y responden preguntas
          </h3>
          <p className="mb-5 text-base text-[var(--color-primary-purple)] sm:mb-6 sm:text-lg">
            No más reportes estáticos. Nuestros dashboards incluyen agentes de
            IA entrenados específicamente con los datos de tu empresa. Pregunta
            en lenguaje natural y obtén respuestas instantáneas con
            visualizaciones automáticas.
          </p>
          <ul className="space-y-3">
            {[
              "Agente IA personalizado que conoce tu negocio",
              "Preguntas en español, respuestas con gráficos automáticos",
              "Alertas proactivas cuando algo requiere tu atención",
            ].map((item) => (
              <li key={item} className="flex items-start">
                <svg
                  className="mt-0.5 mr-2 h-5 w-5 flex-shrink-0 text-green-500 sm:h-6 sm:w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="text-sm text-[var(--color-primary-purple)] sm:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Feature: Agentes */}
      <div
        id="agentes"
        className="mb-16 grid scroll-mt-16 grid-cols-1 items-center gap-8 sm:mb-20 sm:gap-12 lg:grid-cols-2"
      >
        <div>
          <h3 className="mb-4 text-xl font-bold text-[var(--color-primary-purple)] sm:text-2xl">
            Agentes: tu analista de datos 24/7
          </h3>
          <p className="mb-5 text-base text-[var(--color-primary-purple)] sm:mb-6 sm:text-lg">
            Agentes de IA especializados que entienden tu contexto, conectados a
            tus datos para responder en segundos y ejecutar tareas.
          </p>
          <ul className="space-y-3">
            {[
              "Entrenados con tu semántica, KPIs y diccionario de negocio",
              "Respuestas accionables y trazables",
              "Automatización: alertas, tareas y workflows",
            ].map((item) => (
              <li key={item} className="flex items-start">
                <svg
                  className="mt-0.5 mr-2 h-5 w-5 flex-shrink-0 text-green-500 sm:h-6 sm:w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="text-sm text-[var(--color-primary-purple)] sm:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="order-2 flex aspect-video items-center justify-center rounded-lg bg-[var(--color-primary-offwhite)] p-4 lg:order-2">
          <span className="text-sm text-[var(--color-primary-purple)] sm:text-base">
            Agentes Placeholder
          </span>
        </div>
      </div>

      {/* Feature 3: Heuristics */}
      <div
        id="heuristics"
        className="mb-16 grid scroll-mt-16 grid-cols-1 items-center gap-8 sm:mb-20 sm:gap-12 lg:grid-cols-2"
      >
        <div className="order-2 lg:order-1">
          <div className="flex aspect-video items-center justify-center rounded-lg bg-[var(--color-primary-offwhite)] p-4">
            <span className="text-sm text-[var(--color-primary-purple)] sm:text-base">
              Heuristics Placeholder
            </span>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <h3 className="mb-4 text-xl font-bold text-[var(--color-primary-purple)] sm:text-2xl">
            Heuristics: predice y optimiza lo difícil
          </h3>
          <p className="mb-5 text-base text-[var(--color-primary-purple)] sm:mb-6 sm:text-lg">
            Modelos que estiman lo no trivial: reposición de inventario,
            forecast financieros, horarios de operación, scheduling,
            abastecimiento y más. Conecta tus datos y recibe recomendaciones
            accionables.
          </p>
          <ul className="space-y-3">
            {[
              "Forecast y simulaciones con métricas de precisión auditables",
              "Recomendaciones de reposición, precios y horarios",
              "Optimización operativa: producción, rutas y capacidad",
            ].map((item) => (
              <li key={item} className="flex items-start">
                <svg
                  className="mt-0.5 mr-2 h-5 w-5 flex-shrink-0 text-green-500 sm:h-6 sm:w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="text-sm text-[var(--color-primary-purple)] sm:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Feature 4: Desarrollo a Medida */}
      <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-2">
        <div className="order-2 lg:order-2">
          <div className="flex aspect-video items-center justify-center rounded-lg bg-[var(--color-primary-offwhite)] p-4">
            <span className="text-sm text-[var(--color-primary-purple)] sm:text-base">
              Arquitectura personalizada
            </span>
          </div>
        </div>
        <div className="order-1 lg:order-1">
          <h3 className="mb-4 text-xl font-bold text-[var(--color-primary-purple)] sm:text-2xl">
            Software a medida que se integra perfectamente
          </h3>
          <p className="mb-5 text-base text-[var(--color-primary-purple)] sm:mb-6 sm:text-lg">
            ¿Necesitas algo específico? Nuestro equipo de desarrollo construye
            exactamente lo que necesitas, pre-integrado con toda nuestra
            plataforma. APIs, automatizaciones, interfaces personalizadas—todo
            listo en semanas, no meses.
          </p>
          <ul className="space-y-3">
            {[
              "Desarrollo ágil con entregas cada 2 semanas",
              "Stack moderno: React, Node.js, Python, cloud-native",
              "Mantenimiento y soporte incluido por tu equipo dedicado",
            ].map((item) => (
              <li key={item} className="flex items-start">
                <svg
                  className="mt-0.5 mr-2 h-5 w-5 flex-shrink-0 text-green-500 sm:h-6 sm:w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="text-sm text-[var(--color-primary-purple)] sm:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
