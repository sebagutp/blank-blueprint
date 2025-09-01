export function FounderNote() {
  return (
    <section className="relative bg-[var(--color-primary-offwhite)] px-4 pt-16 pb-16 sm:pt-32 sm:pb-28 sm:px-6 lg:px-8">
      {/* Flecha decorativa - de derecha a izquierda */}
      <div className="absolute top-0 right-0 z-10 -translate-y-1/2 hidden sm:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/arrows/red-arrow.svg"
          alt="flecha roja"
          className="mt-1.5 h-40 w-auto scale-x-[-1]"
        />
      </div>
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[8fr_2fr]">
          {/* Contenido de la carta */}
          <div className="border-primary-purple order-2 border-2 lg:order-1">
            <div className="relative border border-gray-200/50 bg-white p-8 shadow-[-8px_8px_0_0_var(--color-primary-purple)]">
              {/* Textura sutil de papel */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[length:20px_20px] opacity-30"></div>

              {/* Líneas sutiles como papel rayado */}
              <div className="absolute inset-0 opacity-10">
                <div className="h-full w-full bg-[repeating-linear-gradient(transparent,transparent_24px,rgba(0,0,0,0.1)_24px,rgba(0,0,0,0.1)_25px)]"></div>
              </div>
              <div className="relative z-10">
                <h2 className="mb-6 text-3xl font-bold text-[var(--color-primary-purple)] sm:text-4xl">
                  Conoce a Lucas - Fundador de{" "}
                  <span className="text-[var(--color-primary-red)]">
                    Datawalt
                  </span>
                </h2>

                <div className="space-y-4 leading-relaxed text-[var(--color-primary-purple)]/90">
                  <p>
                  A mí también me tocó descargar planillas en XLSX para armar reportes con tablas dinámicas. Y, aunque parezca irónico, todos los días veo organizaciones que ni siquiera saben conectarse a su propia data 😟. Lo terrible es que esto genera ineficiencias del 70% de equipos humanos y que además impide evolucionar el uso de los datos…
                  </p>

                  <p>
                    <strong>El problema real es superar 4 fricciones que frenan todo:</strong>
                  </p>

                  <ol className="list-decimal pl-5 space-y-2">
                    <li>Conseguir un equipo que no demore 1 año en hacer un dashboard</li>
                    <li>Elegir las herramientas correctas sin botar dinero</li>
                    <li>Asegurar que la info llegue solo a quien debe</li>
                    <li>Resolver fallas sin detener la operación</li>
                  </ol>

                  <p className="italic">
                    (y sí, todo esto es carísimo)
                  </p>

                  <p>
                    Por eso creamos <strong>Datawalt</strong> – para que empresas como 
                    la tuya usen su propia historia para entender el pasado, controlar 
                    el presente y proyectar el futuro. Sin inversiones millonarias.
                  </p>

                  <p>
                    En 7 años hemos ayudado a más de 60 empresas a convertir la 
                    analítica en fortaleza, no en problema. Hoy, 5000+ ejecutivos 
                    toman decisiones diarias con nuestra plataforma.
                  </p>

                  <p>
                    <strong className="text-[var(--color-primary-purple)]">
                      Si leíste hasta acá, danos una oportunidad :)
                    </strong>
                  </p>
                </div>

                {/* Espacio para la firma */}
                <div className="mt-8 flex items-end justify-between">
                  <div className="h-16 w-48">
                    <img
                      src="/images/firmaNoteLucas.svg"
                      alt="Firma de Lucas Waltemath"
                      width={192}
                      height={64}
                      className="object-contain"
                    />
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-semibold text-[var(--color-primary-purple)]">
                      Lucas Waltemath
                    </p>
                    <p className="text-sm text-[var(--color-primary-purple)]/70">
                      Founder, Datawalt
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Foto del founder */}
          <div className="order-1 lg:order-2">
            <div className="relative mx-auto h-64 w-64 overflow-hidden rounded-full border-4 border-white bg-[var(--color-primary-offwhite2)] shadow-lg sm:h-80 sm:w-80">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/companies/portraits/mailo.jpg"
                alt="Lucas Waltemath - Co-Founder de Datawalt"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
