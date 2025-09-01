"use client";

import Image from "next/image";
import { useState, useRef } from "react";
// @ts-expect-error - Splide types issue with package.json exports
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';

import { testimonios as testimoniosData } from "../helpers/testimonios";

type Testimonio = {
  empresa: string;
  persona: string;
  cargo: string;
  testimonio: string;
  logo: string;
  imagen: string;
  categoria: string;
  kpis: { valor: string; texto: string }[];
};

// Type for Splide instance
interface SplideCore {
  index: number;
  go: (index: number) => void;
  on: (event: string, callback: () => void) => void;
  off: (event: string, callback: () => void) => void;
}

interface SplideInstance {
  splide?: SplideCore;
}

// Custom styles for Splide to match the neobrutal design
const customSplideStyles = `
  .testimonios-splide .splide__track {
    padding: 20px 0;
  }
  
  .testimonios-splide .splide__slide {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .testimonios-splide .splide__arrows {
    display: none;
  }
  
  .testimonios-splide .splide__pagination {
    display: none;
  }
`;

function Testimonios() {
  const testimonios: Testimonio[] = testimoniosData as Testimonio[];
  const splideRef = useRef<SplideInstance | null>(null);
  const [seleccionado, setSeleccionado] = useState(0);
  const isUserInteracting = useRef(false);

  const onSelectLogo = (idx: number) => {
    isUserInteracting.current = true;
    setSeleccionado(idx);
    if (splideRef.current?.splide) {
      splideRef.current.splide.go(idx);
    }
    // Reset flag after animation
    setTimeout(() => {
      isUserInteracting.current = false;
    }, 700);
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: customSplideStyles }} />
      <section
        className="relative bg-[var(--color-primary-offwhite2)] px-4 pt-12 pb-12 sm:py-28 sm:px-6 lg:px-8 border-b-3"
        id="testimonios"
      >
        {/* Decorative background elements */}
        <div className="absolute top-20 right-10 w-48 h-48 rounded-full border-2 border-purple-200 opacity-20"></div>
        <div className="absolute bottom-32 left-20 w-32 h-32 bg-red-400 rounded-full opacity-10"></div>
        <div className="absolute top-1/3 left-1/4 transform -translate-y-1/2">
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className="w-3 h-3 bg-purple-300 opacity-30 rotate-45"></div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-40 right-1/4">
          <div className="grid grid-cols-3 gap-1">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="w-2 h-2 bg-red-300 opacity-20"></div>
            ))}
          </div>
        </div>
        
        {/* Flecha decorativa */}
        <div className="absolute top-0 left-0 -translate-y-1/2 z-20 hidden sm:block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/arrows/red-arrow.svg"
            alt="flecha roja"
            className="mt-1.5 h-40 w-auto "
          />
        </div>
        
        <div className="mx-auto max-w-7xl relative z-10">
          {/* Título de dos líneas con ícono decorativo */}
          <div className="relative mb-6 sm:mb-14">
            <div className="relative z-10">
              <h2 className="text-[clamp(1.75rem,3.8vw,3rem)] leading-tight font-bold text-[var(--color-primary-purple)]">
                Empresas líderes
              </h2>
              <h2 className="text-[clamp(1.75rem,3.8vw,3rem)] leading-tight font-bold text-[var(--color-primary-red)]">
                confían en Datawalt
              </h2>
            </div>
          </div>

          {/* Carrusel de tarjetas con Splide */}
          <div className="relative mx-auto">
            <Splide
              ref={splideRef}
              options={{
                type: 'slide',
                rewind: true,
                perPage: 1,
                perMove: 1,
                pagination: false,
                arrows: false,
                autoplay: false,
                drag: true,
                speed: 600,
                easing: 'ease-out',
                updateOnMove: true,
                trimSpace: false,
              }}
              onMounted={(splide: SplideCore) => {
                // Set initial state
                setSeleccionado(splide.index ?? 0);
                
                // Add event listener for slide changes
                splide.on('moved', () => {
                  // Only update state if user is not interacting
                  if (!isUserInteracting.current) {
                    const currentIndex = splide.index ?? 0;
                    setSeleccionado(currentIndex);
                  }
                });
              }}
              className="testimonios-splide"
            >
              {testimonios.map((card) => (
                <SplideSlide key={card.empresa}>
                  <div className="px-4">
                    {/* Horizontal card with shadow only on bottom and right */}
                    <div className="w-full max-w-6xl mx-auto border-2 border-[var(--color-primary-purple)] bg-white shadow-[6px_6px_0_0_var(--color-primary-purple)]">
                      <div className="flex flex-col md:flex-row h-full">
                        {/* Left side - Content */}
                        <div className="flex-1 p-8 sm:p-10 lg:p-12">
                          {/* Logo y categoría */}
                          <div className="mb-6 flex items-center gap-4">
                            {card.logo && (
                              <Image
                                src={card.logo}
                                alt={`${card.empresa} logo`}
                                width={140}
                                height={70}
                                className="h-10 w-auto object-contain"
                              />
                            )}
                            <div className="text-xs font-bold tracking-wider text-[var(--color-primary-purple)]/60 uppercase">
                              {card.categoria}
                            </div>
                          </div>

                          {/* Testimonio */}
                          <blockquote className="mb-6 text-lg text-[var(--color-primary-purple)] sm:text-xl font-medium leading-relaxed">
                            &ldquo;{card.testimonio}&rdquo;
                          </blockquote>

                          {/* Author info with small circular image */}
                          <div className="flex items-center gap-4">
                            {/* Small circular image */}
                            <div className="flex-shrink-0">
                              <div className="h-14 w-14 overflow-hidden rounded-full border-2 border-[var(--color-primary-purple)]">
                                <Image
                                  src={card.imagen}
                                  alt={`${card.persona}`}
                                  width={56}
                                  height={56}
                                  className="h-full w-full object-cover"
                                />
                              </div>
                            </div>
                            
                            {/* Author details */}
                            <div className="flex-1">
                              <div className="font-bold text-[var(--color-primary-purple)]">{card.persona}</div>
                              <div className="text-sm text-[var(--color-primary-purple)]/70">
                                {card.cargo} — {card.empresa}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Right side - KPIs */}
                        {card.kpis?.length > 0 && (
                          <div className="border-t-2 md:border-t-0 md:border-l-2 border-[var(--color-primary-purple)] bg-[var(--color-primary-offwhite)] p-8 sm:p-10 lg:p-12 md:w-80">
                            <div className="space-y-6">
                              {(card.kpis ?? []).slice(0, 3).map((kpi) => (
                                <div key={kpi.texto} className="text-center md:text-left">
                                  <div className="text-3xl font-bold text-[var(--color-primary-red)]">
                                    {kpi.valor}
                                  </div>
                                  <div className="text-sm text-[var(--color-primary-purple)]/70 mt-1">
                                    {kpi.texto}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </SplideSlide>
              ))}
            </Splide>
          </div>

          {/* Selectores inferiores de compañías - Mejorados con estilo brutalista */}
          <div className="mx-auto mt-12 flex flex-wrap justify-center gap-4">
            {testimonios.map((t, idx) => {
              const isActive = idx === seleccionado;
              return (
                <button
                  key={t.empresa}
                  type="button"
                  onClick={() => onSelectLogo(idx)}
                  className={`
                    relative flex items-center justify-center w-32 sm:w-40 h-14 sm:h-16
                    border-2 bg-white transition-all duration-200
                    ${
                      isActive
                        ? "border-[var(--color-primary-purple)] shadow-[4px_4px_0_0_var(--color-primary-purple)] translate-x-[-2px] translate-y-[-2px] scale-105"
                        : "border-[var(--color-primary-purple)]/30 shadow-[2px_2px_0_0_var(--color-primary-purple)] hover:border-[var(--color-primary-purple)] hover:shadow-[3px_3px_0_0_var(--color-primary-purple)] hover:translate-x-[-1px] hover:translate-y-[-1px]"
                    }
                  `}
                  aria-pressed={isActive}
                >
                  {/* Background pattern for active state */}
                  {isActive && (
                    <div className="absolute inset-0 opacity-5">
                      <div className="h-full w-full" style={{
                        backgroundImage: `repeating-linear-gradient(45deg, var(--color-primary-purple) 0, var(--color-primary-purple) 1px, transparent 1px, transparent 8px)`,
                      }}></div>
                    </div>
                  )}
                  
                  <Image
                    src={t.logo}
                    alt={t.empresa}
                    width={120}
                    height={60}
                    className={`
                      relative z-10 h-8 w-auto object-contain transition-all duration-200
                      ${isActive ? "filter-none scale-110" : "grayscale opacity-70 hover:grayscale-0 hover:opacity-100"}
                    `}
                  />
                  
                  {/* Active indicator dot */}
                  {isActive && (
                    <div className="absolute -top-2 -right-2 h-4 w-4 rounded-full bg-[var(--color-primary-red)] border-2 border-[var(--color-primary-purple)]"></div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default Testimonios;
