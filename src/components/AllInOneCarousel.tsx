import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";

const carouselItems = [
  {
    image: "/images/bi1.png",
    title: "Dashboards Inteligentes",
    description:
      "Reportes a medida que se actualizan automáticamente desde tu ERP. Conexión directa y métricas confiables.",
  },
  {
    image: "/images/platf.png",
    title: "Plataforma Unificada",
    description:
      "Estima y optimiza tu inventario, producción y abastecimiento con modelos de IA.",
  },
  {
    image: "/images/wbot.png",
    title: "Agentes IA Especializados",
    description:
      "Consultas en lenguaje natural y agentes que ejecutan análisis de datos. Comprenden el contexto de tus reportes.",
  },
];

export default function AllInOneCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    skipSnaps: false,
    align: "center",
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi],
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  // Preload all images to prevent layout shift
  useEffect(() => {
    const imagePromises = carouselItems.map((item) => {
      return new Promise((resolve, reject) => {
        const img = new window.Image();
        img.onload = resolve;
        img.onerror = reject;
        img.src = item.image;
      });
    });

    Promise.all(imagePromises)
      .then(() => {
        // Images loaded successfully
      })
      .catch((err) => console.error("Error loading images:", err));
  }, []);

  return (
    <div className="relative mt-2 mb-16 sm:mb-20">
      {/* Decorative elements - hidden on mobile */}
      <div className="absolute -top-10 -left-20 hidden h-40 w-40 rounded-full border-2 border-blue-200 opacity-30 md:block"></div>
      <div className="absolute -right-16 -bottom-16 hidden h-32 w-32 rounded-full bg-red-500 opacity-20 md:block"></div>
      <div className="absolute top-1/2 -right-10 hidden -translate-y-1/2 transform lg:block">
        <div className="grid grid-cols-6 gap-1">
          {Array.from({ length: 36 }).map((_, i) => (
            <div
              key={i}
              className="h-2 w-2 rotate-45 bg-purple-300 opacity-40"
            ></div>
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-4xl">
        {/* Navigation arrows */}
        <button
          className="absolute top-[calc(50%-2.5rem)] left-0 z-10 hidden -translate-x-16 -translate-y-1/2 transform cursor-pointer rounded-full border-2 border-[var(--color-primary-purple)] bg-white p-3 shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)] md:block"
          onClick={scrollPrev}
        >
          <IconChevronLeft
            size={24}
            className="text-[var(--color-primary-purple)]"
          />
        </button>

        <button
          className="absolute top-[calc(50%-2.5rem)] right-0 z-10 hidden translate-x-16 -translate-y-1/2 transform cursor-pointer rounded-full border-2 border-[var(--color-primary-purple)] bg-white p-3 shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)] md:block"
          onClick={scrollNext}
        >
          <IconChevronRight
            size={24}
            className="text-[var(--color-primary-purple)]"
          />
        </button>

        {/* Embla Carousel - following official structure */}
        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {carouselItems.map((item, index) => (
                <div
                  key={index}
                  className="min-w-0 flex-[0_0_100%] px-2 sm:px-0"
                >
                  <div className="flex flex-col items-center py-6">
                    <div className="relative w-full max-w-3xl overflow-hidden rounded-lg border-2 border-[var(--color-primary-purple)]">
                      <div className="relative aspect-[16/9] w-full">
                        <Image
                          src={item.image}
                          alt={item.description}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1000px"
                          className="object-cover"
                          priority={index === 0}
                        />
                      </div>
                    </div>
                    <p className="font-space mt-6 max-w-2xl px-4 text-center text-sm leading-relaxed font-light text-[var(--color-primary-purple)] sm:px-6 sm:text-base md:text-lg">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Dot navigation */}
      <div className="flex justify-center gap-2 pt-4 pb-4 md:gap-3 md:pt-5 md:pb-5">
        {carouselItems.map((_, index) => (
          <button
            key={index}
            className={`rounded-full transition-all duration-200 ${
              index === selectedIndex
                ? "h-2.5 w-2.5 scale-[1.3] bg-[var(--color-primary-red)] md:h-3 md:w-3"
                : "h-2.5 w-2.5 bg-gray-300 hover:bg-gray-400 md:h-3 md:w-3"
            } mx-1`}
            onClick={() => scrollTo(index)}
          />
        ))}
      </div>
    </div>
  );
}
