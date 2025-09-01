import Image from "next/image";
import Marquee from "react-fast-marquee";

export function SocialProofSection() {
  return (
    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <Marquee
          gradient={false}
          speed={40}
          pauseOnHover
          autoFill
          aria-label="Empresas que confían en nosotros"
        >
          {[
            { src: "/companies/ttm.png", alt: "TTM" },
            { src: "/companies/rcm.png", alt: "RCM" },
            { src: "/companies/coca-cola.png", alt: "Coca Cola" },
            { src: "/companies/bago.png", alt: "Bagó" },
            // { src: "/companies/koandina.png", alt: "Koandina" }, // ignorado
            { src: "/companies/oneill.png", alt: "O'Neill" },
            { src: "/companies/labococh.png", alt: "Labococh" },
          ].map((logo) => (
            <div
              key={logo.src}
              className="mx-6 sm:mx-8 md:mx-10 flex items-center justify-center"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={200}
                height={100}
                className="h-8 sm:h-10 md:h-12 w-auto object-contain brightness-0"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
