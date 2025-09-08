import { useState } from "react";
import {
  IconClock,
  IconUsers,
  IconShield,
  IconTools,
  IconRocket,
  IconCpu,
  IconHelp,
  IconMoneybag,
  IconCoin,
} from "@tabler/icons-react";

export function FAQSection() {
  const faqs = [
    {
      icon: <IconClock size={30} strokeWidth={1.8} />,
      q: "¿Cuánto tiempo toma implementar?",
      a: "Arrancas con dashboards listos en días. La integración con tu ERP suele tomar horas y la activación de los tableros iniciales ocurre en la primera semana. Luego existe un periodo de onboarding para ajustar los tableros a tus necesidades.",
    },
    {
      icon: <IconUsers size={30} strokeWidth={1.8} />,
      q: "¿Necesito licencias por usuario?",
      a: "Si, pero entregamos cuentas de cortesía en nuestros planes base. Las cuentas adicionales tienen costos transparentes, para que toda la empresa use BI sin fricciones.",
    },
    {
      icon: <IconCoin size={30} strokeWidth={1.8} />,
      q: "¿Tengo que pagar algún costo extra?",
      a: "Nosotros cubrimos todo lo necesario para que puedas usar la plataforma, sin embargo, Datawalt evalúa cada cliente para determinar si se requiere algún costo adicional marginal."
    },
    {
      icon: <IconShield size={30} strokeWidth={1.8} />,
      q: "¿Cómo protegen mis datos?",
      a: "Encriptación end-to-end, gobierno por áreas y roles (RLS) y monitoreo continuo. Cumplimos buenas prácticas enterprise.",
    },
    {
      icon: <IconTools size={30} strokeWidth={1.8} />,
      q: "¿Se conectan a mis software actuales?",
      a: "Sí. Integramos fuentes como ERP/CRM y nos conectamos con tus flujos en Sheets, Sharepoint, Email y más.",
    },
    {
      icon: <IconHelp size={30} strokeWidth={1.8} />,
      q: "¿Existe soporte técnico?",
      a: "Sí. Nuestro plan base incluye continuidad operativa ilimitada, adicionalmente puedes contratar horas de soporte para modificaciones y cambiones." 
    },
    {
      icon: <IconCpu size={30} strokeWidth={1.8} />,
      q: "¿Qué esfuerzo requiere TI de mi lado?",
      a: "Mínimo. Generalmente necesitamos credenciales de servicio/usuario técnico y acceso de lectura a tus fuentes. Nosotros nos encargamos de conectores, modelado y seguridad (RLS).",
    },
    {
      icon: <IconUsers size={30} strokeWidth={1.8} />,
      q: "¿Necesito un equipo técnico interno?",
      a: "No, lo importante es tener una contraparte que entienda de negocio. Nuestro equipo se encargará de la parte técnica."
    }
  ];

  function FAQItem({
    icon,
    q,
    a,
  }: {
    icon: React.ReactNode;
    q: string;
    a: string;
  }) {
    const [open, setOpen] = useState(false);
    return (
      <div className="border-primary-purple rounded-2xl border bg-[var(--color-primary-offwhite2)] p-0 shadow-[0_0_0_0_var(--color-primary-purple)] ring-1 ring-black/5 transition-all duration-300 ease-in-out hover:translate-x-[2px] hover:translate-y-[-4px] hover:shadow-[-2px_4px_0_0_var(--color-primary-purple)]">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex w-full items-center justify-between px-6 py-5 text-left"
        >
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 text-[var(--color-primary-red)]">
              {icon}
            </div>
            <span className="text-lg font-semibold text-[var(--color-primary-purple)]">
              {q}
            </span>
          </div>
          <span className="ml-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary-offwhite)] text-[var(--color-primary-purple)]">
            {open ? (
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path strokeLinecap="round" d="M5 12h14" />
              </svg>
            ) : (
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path strokeLinecap="round" d="M12 5v14M5 12h14" />
              </svg>
            )}
          </span>
        </button>
        <div
          className={`px-6 ${open ? "pb-6" : "pb-0"} overflow-hidden transition-[max-height,padding] duration-300 ease-in-out`}
          style={{ maxHeight: open ? 300 : 0 }}
        >
          <p className="text-[var(--color-primary-purple)]/90">{a}</p>
        </div>
      </div>
    );
  }

  return (
    <section className="px-4 pt-12 pb-16 sm:pt-20 sm:pb-32 sm:px-6 lg:px-8 border-b-3">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="text-4xl font-bold text-[var(--color-primary-purple)]">
            ❓ Preguntas frecuentes
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {faqs.map((item) => (
            <FAQItem key={item.q} icon={item.icon} q={item.q} a={item.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
