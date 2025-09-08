import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { IconBrandWhatsapp, IconCalendar } from "@tabler/icons-react";

export function Navbar() {
  // Función para manejar el tracking de WhatsApp
  const handleWhatsappClick = () => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: "inicio_whatsapp" });
      } catch (error) {
        // Silently handle any GTM errors
        console.log("GTM tracking error:", error);
      }
    }
  };

  // Función para manejar el tracking del demo
  const handleDemoClick = () => {
    if (typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
        (window as any).dataLayer?.push({ event: "navbar_demo" });
      } catch (error) {
        // Silently handle any GTM errors
        console.log("GTM tracking error:", error);
      }
    }
  };
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSolutionsOpen, setIsMobileSolutionsOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-50 w-full border-b-2 bg-[var(--color-primary-offwhite)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-1">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <Image
                src="/datawalt.png"
                alt="Datawalt - Dashboards Automatizados ERP y Business Intelligence Chile"
                width={150}
                height={0}
                className="h-10 w-auto"
                priority
              />
            </Link>
          </div>
          <div className="hidden items-center space-x-8 md:flex">
            <div className="group relative">
              <button className="inline-flex items-center text-[var(--color-primary-purple)] hover:opacity-90">
                Soluciones
                <svg
                  className="ml-1 h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              <div className="invisible absolute right-0 mt-2 w-64 rounded-lg border border-gray-200 bg-[var(--color-primary-offwhite)] p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
                <Link
                  href="/productos/BI"
                  className="block rounded-md px-3 py-2 text-sm text-[var(--color-primary-purple)] hover:bg-[var(--color-primary-offwhite)] font-semibold"
                >
                  Datawalt BI
                </Link>
                <Link
                  href="/productos/heuristics"
                  className="block rounded-md px-3 py-2 text-sm text-[var(--color-primary-purple)] hover:bg-[var(--color-primary-offwhite)] font-semibold"
                >
                  Heuristics
                </Link>
                <Link
                  href="#agentes"
                  className="block rounded-md px-3 py-2 text-sm text-[var(--color-primary-purple)] hover:bg-[var(--color-primary-offwhite)] font-semibold"
                >
                  Agents
                </Link>
              </div>
            </div>
            <Link
              href="/contacto"
              className="text-[var(--color-primary-purple)] hover:opacity-90"
            >
              Contacto
            </Link>
            <Link
              href="/demo"
              onClick={handleDemoClick}
              className="flex cursor-pointer items-center border-2 border-[var(--color-primary-purple)] bg-white px-4 py-2 text-[var(--color-primary-purple)] shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
            >
              <IconCalendar size={24} className="mr-2 h-6 w-6" />
              Agendar Demo
            </Link>
            <Link
              href="https://wa.me/56990784008"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsappClick}
              className="flex cursor-pointer items-center border-2 border-[var(--color-primary-purple)] bg-[var(--color-primary-red)] px-4 py-2 text-white shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
            >
              <IconBrandWhatsapp size={24} className="mr-2 h-6 w-6" />
              WhatsApp
            </Link>
          </div>
          <div className="md:hidden">
            <button
              type="button"
              aria-controls="mobile-menu"
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="focus:ring-opacity-50 inline-flex items-center justify-center rounded-md p-2 text-[var(--color-primary-purple)] hover:bg-gray-100 focus:ring-2 focus:ring-[var(--color-primary-purple)] focus:outline-none"
            >
              {isMobileMenuOpen ? (
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="3"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="3"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
        {isMobileMenuOpen && (
          <div id="mobile-menu" className="md:hidden">
            <div className="mt-2 space-y-1 rounded-lg border border-gray-200 bg-[var(--color-primary-offwhite)] p-2 shadow-lg">
              <button
                className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-[var(--color-primary-purple)] hover:opacity-90"
                onClick={() => setIsMobileSolutionsOpen((prev) => !prev)}
                aria-expanded={isMobileSolutionsOpen}
                aria-controls="mobile-solutions"
              >
                <span>Soluciones</span>
                <svg
                  className={`ml-2 h-4 w-4 transition-transform ${isMobileSolutionsOpen ? "rotate-180" : "rotate-0"}`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              {isMobileSolutionsOpen && (
                <div id="mobile-solutions" className="space-y-1 pl-3">
                  <Link
                    href="/productos/BI"
                    className="block rounded-md px-3 py-2 text-sm text-[var(--color-primary-purple)] hover:bg-[var(--color-primary-offwhite)] font-semibold"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Datawalt BI
                  </Link>
                  <Link
                    href="/productos/heuristics"
                    className="block rounded-md px-3 py-2 text-sm text-[var(--color-primary-purple)] hover:bg-[var(--color-primary-offwhite)] font-semibold"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Heuristics
                  </Link>
                  <Link
                    href="#warp"
                    className="block rounded-md px-3 py-2 text-sm text-[var(--color-primary-purple)] hover:bg-[var(--color-primary-offwhite)]"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Warp
                  </Link>
                  <Link
                    href="#agentes"
                    className="block rounded-md px-3 py-2 text-sm text-[var(--color-primary-purple)] hover:bg-[var(--color-primary-offwhite)]"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Agents
                  </Link>
                </div>
              )}
              <Link
                href="/contacto"
                className="block rounded-md px-3 py-2 text-[var(--color-primary-purple)] hover:bg-[var(--color-primary-offwhite)]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contacto
              </Link>
              <Link
                href="/demo"
                onClick={() => {
                  handleDemoClick();
                  setIsMobileMenuOpen(false);
                }}
                className="flex w-full cursor-pointer items-center justify-center rounded-[10em] border-2 border-[var(--color-primary-purple)] bg-white px-4 py-2 text-[var(--color-primary-purple)] shadow-[0_0_0_0_var(--color-primary-purple)] transition-all duration-150 ease-in-out hover:translate-x-[1px] hover:translate-y-[-2px] hover:shadow-[-1px_3px_0_0_var(--color-primary-purple)] active:translate-x-[-1px] active:translate-y-[2px] active:shadow-[0_0_0_0_var(--color-primary-purple)]"
              >
                <IconCalendar size={24} className="mr-2 h-6 w-6" />
                Agendar Demo
              </Link>
              <a
                href="https://wa.me/56990784008"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  handleWhatsappClick();
                  setIsMobileMenuOpen(false);
                }}
                className="flex w-full cursor-pointer items-center justify-center rounded-[10em] border-2 border-[var(--color-primary-purple)] bg-[var(--color-primary-red)] px-4 py-2 text-white shadow-[0_0_0_0_var(--color-primary-purple)] transition-all duration-150 ease-in-out hover:translate-x-[1px] hover:translate-y-[-2px] hover:shadow-[-1px_3px_0_0_var(--color-primary-purple)] active:translate-x-[-1px] active:translate-y-[2px] active:shadow-[0_0_0_0_var(--color-primary-purple)]"
              >
                <IconBrandWhatsapp size={24} className="mr-2 h-6 w-6" />
                Whatsapp
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
