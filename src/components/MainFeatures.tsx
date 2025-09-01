import { FeatureCompareSwitch } from './FeatureCompareSwitch';
export function MainFeatures() {
  return (
    <section id="features" className="px-0 py-0 bg-[var(--color-primary-offwhite)] border-b-3 ">
      {/* Bloque superior full-width con fondo púrpura */}
      <div className="w-full bg-[var(--color-primary-purple)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16 md:py-20 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
              Analítica de datos,<br className="sm:hidden" /> <span className="text-[var(--color-primary-red)]">sin fricciones</span>
            </h2>
            <p className="mx-auto max-w-4xl text-base sm:text-lg md:text-xl text-white/90 font-extralight leading-relaxed">
              Automatizamos la extracción, transformación y visualización de tus datos para que tu equipo
              deje de pedir reportes y comience a tomar decisiones
              {/* <br />
              Integramos tus fuentes, normalizamos la información y la llevamos a tableros claros listos para operar. */}
            </p>
          </div>
          {/* Comparador A/B de tarjetas; el bloque "Resolvemos" ahora vive en Opción B */}
          <FeatureCompareSwitch />
        </div>
      
      </div>

    </section>
  );
}
