function ObjectionCard({
  kind,
  titlePrefix,
  brand,
  items,
}: {
  kind: 'negative' | 'positive';
  titlePrefix: string;
  brand: string;
  items: string[];
}) {
  const tint = kind === 'positive' ? 'bg-green-500' : 'bg-rose-500';
  // Se eliminan outlines/bordes de color como solicitaste

  return (
    <div className="relative z-0 w-full overflow-hidden rounded-[14px]">
      {/* Borde desplazado como "sombra" sin relleno */}
      <div className="pointer-events-none absolute inset-[5px] z-[1] rounded-[10px] border border-[var(--color-primary-offwhite2)] opacity-55 transform -translate-x-1 translate-y-1" />
      <div className="absolute inset-[5px] z-[2] rounded-[10px] bg-[var(--color-primary-offwhite2)]" />

      <div className="relative z-[3] flex flex-col px-6 pt-5 pb-6 text-[var(--color-primary-purple)]">
        <h3 className="mb-3 text-center text-lg font-bold text-[var(--color-primary-purple)]">
          {titlePrefix} <span className="text-[var(--color-primary-red)]">{brand}</span>
        </h3>
        
        <div className="space-y-4">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-start">
              <span className={`mr-3 mt-0.5 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center ${kind === 'positive' ? 'text-green-600' : 'text-rose-600'}`}>
                {kind === 'positive' ? (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </span>
              <span className="leading-relaxed">{item}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export function ComparisonObjections() {
  const negativeItems = [
    'Costos elevados por licencias y consultorías',
    'Procesos ETL lentos que frenan el negocio',
    'Reportes tardíos, decisiones a ciegas',
    'Herramientas fragmentadas y números contradictorios',
    'Falta de procesos claros y supervisión',
    'Presión constante en los equipos técnicos'
  ];

  const positiveItems = [
    'Usuarios ilimitados con costos transparentes',
    'Conectores rápidos, datos listos en días',
    'Dashboards en tiempo real para decidir mejor',
    'Una sola fuente de verdad para todo el equipo',
    'Reportes automatizados con IA',
    'Flujos optimizados que liberan tiempo valioso'
  ];

  return (
    <div className="mx-auto grid w-full grid-cols-1 items-start gap-8 md:grid-cols-2">
      <ObjectionCard kind="negative" titlePrefix="Sin" brand="Datawalt" items={negativeItems} />
      <ObjectionCard kind="positive" titlePrefix="Con" brand="Datawalt" items={positiveItems} />
    </div>
  );
}


