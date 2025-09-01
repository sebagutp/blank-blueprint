import { ComparisonCard } from "./ComparisonCard";

export function FeatureCompareSwitch() {
  const negativeItems = [
    "Equipos sin capacidades técnicas o visión para crear soluciones de impacto real.",
    "Costos ocultos en licencias y servidores para procesar datos de múltiples fuentes.",
    "Vulnerabilidades por accesos no controlados y reportes mal dirigidos.",
    "Dependencia 24/7 de equipos técnicos para resolver fallas del flujo de datos.",
  ];

  const positiveItems = [
    "Tecnología con visión de negocio: Nuestra plataforma transforma datos en decisiones.",
    "Modelo transparente todo incluido: sin costos ocultos ni servidores, solo resultados.",
    "Control total de accesos: cada usuario ve lo correcto, con trazabilidad completa.",
    "Plataforma autónoma: funciona sin interrupciones y libera recursos.",
  ];

  return (
    <div className="flex flex-col items-center">

      <div className="mx-auto grid grid-cols-1 items-start gap-10 md:grid-cols-2">
        <ComparisonCard
          titlePrefix="Sin"
          brand="Datawalt"
          variant="negative"
          items={negativeItems}
        />
        <ComparisonCard
          titlePrefix="Con"
          brand="Datawalt"
          variant="positive"
          items={positiveItems}
        />
      </div>
    </div>
  );
}
