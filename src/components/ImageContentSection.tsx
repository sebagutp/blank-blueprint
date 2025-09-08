import { useState } from "react";
import { IconChevronDown, IconChevronUp } from "@tabler/icons-react";

interface ContentItem {
  id: string;
  titulo: string;
  descripcion: string;
  imagen: string;
  icono?: React.ReactNode;
}

interface ImageContentSectionProps {
  titulo: string;
  subtitulo?: string;
  contenido: ContentItem[];
  backgroundColor?: string;
  imagePosition?: "left" | "right";
  className?: string;
}

export function ImageContentSection({
  titulo,
  subtitulo,
  contenido,
  backgroundColor = "bg-[var(--color-primary-offwhite2)]",
  imagePosition = "left",
  className = "",
}: ImageContentSectionProps) {
  const [activeItem, setActiveItem] = useState<string>(contenido[0]?.id ?? "");

  const activeContent = contenido.find((item) => item.id === activeItem);

  const toggleItem = (id: string) => {
    setActiveItem(activeItem === id ? "" : id);
  };

  const imageSection = (
    <div className="flex justify-center lg:order-1">
      <div className="relative w-full max-w-lg">
        {activeContent && (
          <img
            src={activeContent.imagen}
            alt={activeContent.titulo}
            className="h-auto w-full rounded-2xl transition-all duration-500 ease-in-out"
          />
        )}
      </div>
    </div>
  );

  const contentSection = (
    <div className="lg:order-2">
      <div className="space-y-2">
        {contenido.map((item) => (
          <div
            key={item.id}
            className="rounded-lg bg-white/80 backdrop-blur-sm border border-[var(--color-primary-purple)]/10 shadow-sm hover:shadow-md transition-all duration-300"
          >
            <button
              onClick={() => toggleItem(item.id)}
              className="flex w-full items-center justify-between p-4 text-left"
            >
              <div className="flex items-center">
                {item.icono && (
                  <div className="mr-3 flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-primary-salmon)]">
                    <div className="text-[var(--color-primary-purple)] scale-75">
                      {item.icono}
                    </div>
                  </div>
                )}
                <h4 className="text-sm font-semibold text-[var(--color-primary-purple)]">
                  {item.titulo}
                </h4>
              </div>
              <div className="ml-3 text-[var(--color-primary-purple)]">
                {activeItem === item.id ? (
                  <IconChevronUp size={16} />
                ) : (
                  <IconChevronDown size={16} />
                )}
              </div>
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                activeItem === item.id ? "max-h-64" : "max-h-0"
              }`}
            >
              <div className="px-4 pb-4">
                <p className="text-xs text-[var(--color-primary-purple)]/70 leading-relaxed">
                  {item.descripcion}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section className={`px-4 py-24 sm:py-32 sm:px-6 lg:px-8 ${backgroundColor} ${className}`}>
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-12">
          <p className="text-base text-[var(--color-primary-purple)]/80 mb-2">
            {titulo}
          </p>
          {subtitulo && (
            <h3 className="text-2xl font-bold text-[var(--color-primary-purple)] sm:text-3xl">
              {subtitulo}
            </h3>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {imagePosition === "left" ? (
            <>
              {imageSection}
              {contentSection}
            </>
          ) : (
            <>
              {contentSection}
              {imageSection}
            </>
          )}
        </div>
      </div>
    </section>
  );
}