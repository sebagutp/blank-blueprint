import Image from "next/image";
import Link from "next/link";
import {
  IconBrandLinkedin,
  IconBrandInstagram,
  IconBrandX,
  IconBrandFacebook,
} from "@tabler/icons-react";

export function FooterSection() {
  return (
    <footer className="relative bg-[var(--color-primary-purple)] px-4 py-12 text-[var(--color-primary-offwhite)] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <Image
              src="/datawalt-dark.png"
              alt="Datawalt - Plataforma de Dashboards Automatizados y Business Intelligence Chile"
              width={120}
              height={40}
              className="mb-4 h-8 w-auto"
            />
            <p className="text-sm">
              Tu ecosistema de analítica. Transformando datos en decisiones
              desde 2018.
            </p>
            <div className="mt-6 space-y-4">
              <div>
                <h4 className="mb-2 font-semibold text-white">Oficina</h4>
                <p className="text-sm text-gray-400">
                  Nueva Tajamar 481, Torre Sur, Oficina 2101, Las Condes,
                  Santiago
                </p>
              </div>
              <div>
                <h4 className="mb-2 font-semibold text-white">Contacto</h4>
                <p className="text-sm text-gray-400">+56 9 9078 4008</p>
                <p className="text-sm text-gray-400">contacto@datawalt.cl</p>
              </div>
              <div className="flex items-center gap-4">
                <a href="#" aria-label="LinkedIn" className="hover:text-white">
                  <IconBrandLinkedin size={20} className="h-5 w-5" />
                </a>
                <a href="#" aria-label="Instagram" className="hover:text-white">
                  <IconBrandInstagram size={20} className="h-5 w-5" />
                </a>
                <a href="#" aria-label="X" className="hover:text-white">
                  <IconBrandX size={20} className="h-5 w-5" />
                </a>
                <a href="#" aria-label="Facebook" className="hover:text-white">
                  <IconBrandFacebook size={20} className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
          <div>
            <h3 className="mb-4 font-semibold text-white">Producto</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="hover:text-white">
                  Plataforma BI
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  Agentes IA
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  Heuristics
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  Desarrollo a Medida
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-semibold text-white">Recursos</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="hover:text-white">
                  Casos de Éxito
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  Blog
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-semibold text-white">Empresa</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="hover:text-white">
                  Nosotros
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  Carreras
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="hover:text-white">
                  Contacto
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  Privacidad
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-800 pt-8 text-center">
          <p className="text-sm">
            © 2025 Datawalt. Todos los derechos reservados.
          </p>
        </div>
      </div>

      {/* Waltipibe en esquina inferior derecha */}
      <div className="absolute right-4 bottom-4 z-10">
        <Image
          src="/waltipibe.svg"
          alt="Waltipibe - Datawalt"
          width={60}
          height={60}
          className="h-16 w-16"
        />
      </div>
    </footer>
  );
}
